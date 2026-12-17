// Copyright (C) 2017-2023 Smart code 203358507

const React = require('react');
const classnames = require('classnames');
const useTranslate = require('stremio/common/useTranslate');
const { default: useVisibleCatalogs } = require('stremio/common/useVisibleCatalogs');
const { useStreamingServer, useNotifications, withCoreSuspender, useProfile } = require('stremio/common');
const { ContinueWatchingItem, EventModal, LiveTvContinueWatchingItem, MainNavBars, MetaItem, MetaRow } = require('stremio/components');
const useBoard = require('./useBoard');
const useContinueWatchingPreview = require('./useContinueWatchingPreview');
const { default: useLiveTvContinueWatching } = require('./useLiveTvContinueWatching');
const { default: Spotlight, Placeholder: SpotlightPlaceholder } = require('./Spotlight');
const { default: useScrolledPast } = require('./Spotlight/useScrolledPast');
const styles = require('./styles');
const { default: StreamingServerWarning } = require('./StreamingServerWarning');
const { default: WelcomeSupportersModal } = require('stremio/components/WelcomeSupportersModal');
const { default: RemoteNotification } = require('stremio/components/RemoteNotification');

const THRESHOLD = 5;
const SPOTLIGHT_SIZE = 5;

const getDefaultSpotlight = (catalogs) => {
    const featured = new Map();
    for (const catalog of catalogs ?? []) {
        if (!['movie', 'series'].includes(catalog.type) || catalog.content?.type !== 'Ready') continue;
        for (const item of catalog.content.content) {
            if (item.background && item.description && !featured.has(item.id)) {
                featured.set(item.id, item);
            }
            if (featured.size === SPOTLIGHT_SIZE) return Array.from(featured.values());
        }
    }
    return Array.from(featured.values());
};

const { CinemaRow } = require('./Cinema');

const useHzPreferences = require('../../Film35/usePreferences');
const Board = () => {
    const hz=useHzPreferences();
    const t = useTranslate();
    const streamingServer = useStreamingServer();
    const continueWatchingPreview = useContinueWatchingPreview();
    const liveTvContinueWatching = useLiveTvContinueWatching();
    const [board, loadBoardRows] = useBoard();
    const notifications = useNotifications();
    const profile = useProfile();
    const liveTvCatalog = React.useMemo(() => ({
        items: (Array.isArray(liveTvContinueWatching.items) ? liveTvContinueWatching.items : [])
            .map((item) => ({ ...item, posterShape: 'landscape' })),
    }), [liveTvContinueWatching.items]);
    const useDefaultSpotlight = !profile.settings.boardSpotlight?.catalogs?.length;
    const defaultSpotlight = React.useMemo(() => useDefaultSpotlight ? getDefaultSpotlight(board.catalogs) : [], [board.catalogs, useDefaultSpotlight]);
    const spotlightItems = board.spotlight?.type === 'Ready' && board.spotlight.content.length > 0 ? board.spotlight.content : defaultSpotlight;
    const spotlightVisible = spotlightItems.length > 0 || board.spotlight?.type === 'Loading';
    const boardCatalogsOffset =
        (spotlightVisible ? 1 : 0) +
        (continueWatchingPreview.items.length > 0 ? 1 : 0) +
        (liveTvCatalog.items.length > 0 ? 1 : 0);
    const showStreamingServerWarning = React.useMemo(() => {
        return streamingServer.settings !== null && streamingServer.settings.type === 'Err' && (
            isNaN(profile.settings.streamingServerWarningDismissed.getTime()) ||
            profile.settings.streamingServerWarningDismissed.getTime() < Date.now());
    }, [profile.settings, streamingServer.settings]);
    const ordered=React.useMemo(()=>{
        const rows=board.catalogs.map((catalog,index)=>({catalog,index}));
        if(hz.catalog!=='default')rows.sort((a,b)=>Number(b.catalog.type===hz.catalog)-Number(a.catalog.type===hz.catalog));
        return rows;
    },[board.catalogs,hz.catalog]);
    const visible=React.useMemo(()=>ordered.map(row=>row.catalog),[ordered]);
    const request=React.useCallback(({start,end})=>{
        const indices=ordered.slice(start,end+1).map(row=>row.index);
        if(indices.length)loadBoardRows({start:Math.min(...indices),end:Math.max(...indices)});
    },[ordered,loadBoardRows]);
    const { catalogRows, scrollContainerRef, onScroll } = useVisibleCatalogs({
        catalogs: visible,
        loadRange: request,
        leadingRows: boardCatalogsOffset,
        preloadRows: THRESHOLD,
    });
    const spotlightSentinelRef = React.useRef(null);
    const scrolledPastSpotlight = useScrolledPast(spotlightSentinelRef, scrollContainerRef, spotlightItems.length > 0);
    return (
        <div className={classnames(styles['board-container'], 'hz-board')}>
            <EventModal />
            <RemoteNotification catalogs={board.catalogs} watching={continueWatchingPreview.items} />
            <MainNavBars className={classnames(styles['board-content-container'], { [styles['with-spotlight']]: spotlightVisible, [styles['scrolled']]: scrolledPastSpotlight })} route={'board'}>
                <div ref={scrollContainerRef} className={classnames(styles['board-content'], 'hz-feed')} onScroll={onScroll}>
                    {
                        spotlightItems.length > 0 ?
                            <Spotlight
                                key={spotlightItems[0].id}
                                className={styles['board-spotlight']}
                                items={spotlightItems}
                                sentinelRef={spotlightSentinelRef}
                            />
                            :
                            spotlightVisible ?
                                <SpotlightPlaceholder className={styles['board-spotlight']} />
                                :
                                null
                    }
                    {
                        continueWatchingPreview.items.length > 0 ?
                            <MetaRow
                                className={classnames(styles['board-row'], styles['continue-watching-row'], 'animation-fade-in')}
                                title={t.string('BOARD_CONTINUE_WATCHING')}
                                catalog={continueWatchingPreview}
                                itemComponent={ContinueWatchingItem}
                                notifications={notifications}
                            />
                            :
                            null
                    }
                    {
                        liveTvCatalog.items.length > 0 ?
                            <MetaRow
                                className={classnames(styles['board-row'], styles['board-row-landscape'], 'animation-fade-in')}
                                title={t.string('BOARD_CONTINUE_WATCHING_LIVE')}
                                catalog={liveTvCatalog}
                                itemComponent={LiveTvContinueWatchingItem}
                                notifications={notifications}
                            />
                            :
                            null
                    }
                    {catalogRows.map(({ catalog, index }) => {
                        switch (catalog.content?.type) {
                            case 'Ready': {
                                if (['movie', 'series'].includes(catalog.type)) {
                                    return <CinemaRow key={index} catalog={catalog} title={t.catalogTitle(catalog)} ranked={index === 0} />;
                                }
                                return (
                                    <MetaRow
                                        key={index}
                                        className={classnames(styles['board-row'], 'animation-fade-in')}
                                        catalog={catalog}
                                        itemComponent={MetaItem}
                                    />
                                );
                            }
                            case 'Err': {
                                if (catalog.content.content !== 'EmptyContent') {
                                    return (
                                        <MetaRow
                                            key={index}
                                            className={classnames(styles['board-row'], 'animation-fade-in')}
                                            catalog={catalog}
                                            message={catalog.content.content}
                                        />
                                    );
                                }
                                return null;
                            }
                            default: {
                                return (
                                    <MetaRow.Placeholder
                                        key={index}
                                        className={classnames(styles['board-row'], styles['board-row-poster'], 'animation-fade-in')}
                                        catalog={catalog}
                                        title={t.catalogTitle(catalog)}
                                    />
                                );
                            }
                        }
                    })}
                </div>
            </MainNavBars>
            {
                showStreamingServerWarning ?
                    <StreamingServerWarning className={styles['board-warning-container']} />
                    :
                    null
            }
            <WelcomeSupportersModal />
        </div>
    );
};

const BoardFallback = () => (
    <div className={classnames(styles['board-container'], 'hz-board')}>
        <MainNavBars className={styles['board-content-container']} route={'board'} />
    </div>
);

module.exports = withCoreSuspender(Board, BoardFallback);
/* Modified by Horizonte contributors, 2026-12-17. See NOTICES.md. */
