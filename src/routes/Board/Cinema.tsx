import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import Icon from '@stremio/stremio-icons/react';
import { useCore } from 'stremio/core';
import Button from 'stremio/components/Button';
import useMetaLinks from 'stremio/common/useMetaLinks';
import getMetaDetailsHref from 'stremio/common/getMetaDetailsHref';
import getReleaseYear from 'stremio/common/getReleaseYear';
import CONSTANTS from 'stremio/common/CONSTANTS';

const tr = require('stremio/Film35/tr');
type Item = MetaItemPreviewCatalogsWithExtra;
type Props = { item: Item, rank?: number };

const Art = ({ item }: Props) => {
    const [unavailable, setUnavailable] = useState<string[]>([]);
    const source = [item.background, item.poster]
        .find((url) => url && !unavailable.includes(url));
    const mark = item.logo && !unavailable.includes(item.logo) ? item.logo : null;
    const failed = (url: string) => setUnavailable((previous) => [...previous, url]);
    return (
        <>
            {source && <img className="cx-still" loading="lazy" src={source} alt="" onError={() => failed(source)} />}
            {mark && <img className="cx-mark" loading="lazy" src={mark} alt="" onError={() => failed(mark)} />}
            {!mark && <strong>{item.name}</strong>}
        </>
    );
};

export const formatRuntime = (value?: string | null) =>
    value?.replace(/^(\d+)\s*min$/i, (text, minutes) => Number(minutes) < 60 ? text :
        Math.floor(minutes / 60) + 'h ' + String(minutes % 60).padStart(2, '0') + 'm');

const Panel = ({ item, rank, close, expand }: Props & { close: () => void, expand?: () => void }) => {
    const { t } = useTranslation();
    const core = useCore();
    const { groups, imdb } = useMetaLinks(item.links);
    const href = item.deepLinks.player || getMetaDetailsHref(item.deepLinks);
    const trailer = item.trailerStreams?.[0]?.deepLinks.player;
    const genres = groups.find((g) => g.category === CONSTANTS.GENRES_LINK_CATEGORY);
    const runtime = formatRuntime(item.runtime);
    const label = t(item.inLibrary ? 'REMOVE_FROM_LIB' : 'ADD_TO_LIB');
    const watch = t('BOARD_SPOTLIGHT_WATCH');
    const details = t('LIBRARY_DETAILS');
    const actions = (
        <div className="cx-actions">
            {href && <Button className="cx-play" href={href} aria-label={watch} title={watch} onClick={close}>
                <Icon name="play" />{!expand && watch}
            </Button>}
            <button title={label} aria-label={label} aria-pressed={item.inLibrary} onClick={() => core.transport.dispatch({
                action: 'Ctx',
                args: item.inLibrary ? { action: 'RemoveFromLibrary', args: item.id } : { action: 'AddToLibrary', args: item }
            })}><Icon name={item.inLibrary ? 'checkmark' : 'add'} /></button>
            {trailer && <Button href={trailer} aria-label={t('WATCH_TRAILER')} title={t('WATCH_TRAILER')} onClick={close}>
                <Icon name="trailer" />
            </Button>}
            {expand && <button className="cx-more" aria-haspopup="dialog" aria-label={details} title={details} onClick={expand}>
                <Icon name="chevron-down" />
            </button>}
        </div>
    );
    return (
        <>
            <div className="cx-scene">
                {expand ?
                    <button className="cx-art" aria-label={item.name} aria-haspopup="dialog" onClick={expand}><Art item={item} /></button> :
                    <div className="cx-art"><Art item={item} /></div>}
                {!expand && actions}
            </div>
            <div className="cx-copy">
                <div>
                    {expand && <h3>{item.name}</h3>}
                    {expand && actions}
                    <div className="cx-facts">
                        {item.releaseInfo || getReleaseYear(item.released)}
                        {runtime && <time>{runtime}</time>}
                        {imdb && <span><Icon name="imdb" aria-label={t('IMDb')} />{imdb.label}</span>}
                        {item.watched && <small><Icon name="checkmark" />{t('CTX_WATCHED')}</small>}
                    </div>
                    {expand ? <p className="cx-genres">{genres?.links.map((l) => t(l.label)).join('  •  ')}</p> :
                        <>
                            <h2>{rank && <b>#{rank}</b>}{item.name}</h2>
                            <p>{item.description}</p>
                        </>}
                </div>
                {!expand && !!groups.length && <aside>{groups.map((g) => <p key={g.category}>
                    <span>{t('LINKS_' + g.category.toUpperCase(), { defaultValue: g.category })} · </span>
                    {g.links.slice(0, 6).map(({ label, href }, index) => <React.Fragment key={index}>
                        {index > 0 && ', '}
                        {href?.startsWith('#/') ? <Button href={href} onClick={close}>{t(label)}</Button> : t(label)}
                    </React.Fragment>)}
                </p>)}</aside>}
            </div>
        </>
    );
};

export const CinemaCard = ({ item, rank, hero = false }: Props & { hero?: boolean }) => {
    const { t } = useTranslation();
    const [open, setOpen] = useState(false);
    const [rect, setRect] = useState<DOMRect | null>(null);
    const dialog = useRef<HTMLDialogElement>(null);
    const trigger = useRef<HTMLButtonElement>(null);
    const timer = useRef<number | undefined>(undefined);
    const hide = () => {
        window.clearTimeout(timer.current);
        setRect(null);
    };
    const expand = () => {
        hide();
        trigger.current?.focus({ preventScroll: true });
        setOpen(true);
    };
    useEffect(() => {
        if (open) dialog.current?.showModal();
    }, [open]);
    useEffect(() => () => window.clearTimeout(timer.current), []);
    useEffect(() => {
        if (!rect) return;
        const dismiss = (e: KeyboardEvent) => {
            if (e.key === 'Escape' || e.key === 'Tab' || e.key.startsWith('Arrow')) hide();
        };
        window.addEventListener('keydown', dismiss);
        window.addEventListener('scroll', hide, true);
        window.addEventListener('resize', hide);
        window.addEventListener('blur', hide);
        return () => {
            window.clearTimeout(timer.current);
            window.removeEventListener('keydown', dismiss);
            window.removeEventListener('scroll', hide, true);
            window.removeEventListener('resize', hide);
            window.removeEventListener('blur', hide);
        };
    }, [rect]);
    const width = Math.min(window.innerWidth - 24, Math.max(320, Math.min(410, window.innerWidth * .265)));
    const height = width * .5625 + 172;
    return (
        <div className={hero ? 'cx-info' : 'cx-tile'} onPointerLeave={hide} onPointerEnter={(e) => {
            if (hero || open || e.pointerType !== 'mouse' || window.innerHeight < 360) return;
            const target = e.currentTarget;
            window.clearTimeout(timer.current);
            timer.current = window.setTimeout(() => {
                if (target.matches(':hover')) setRect(target.getBoundingClientRect());
            }, 320);
        }}>
            <button className="cx-art" ref={trigger}
                onPointerMove={hero ? undefined : e => {
                    if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
                    const rect = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.setProperty('--light', (e.clientX - rect.left) + 'px ' + (e.clientY - rect.top) + 'px');
                }} onClick={expand} aria-haspopup="dialog"
                aria-label={hero ? t('LIBRARY_DETAILS') + ' · ' + item.name : item.name}>
                {hero ? <>
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" /><path d="M12 10v7M12 6.5v2" />
                    </svg>
                    {t('LIBRARY_DETAILS')}
                </> : <>
                    {rank && <em aria-hidden="true">{String(rank).padStart(2, "0")}</em>}
                    <Art item={item} />
                    <span className="hz-card-play" aria-hidden="true"><Icon name="play" /></span>
                    {item.watched && <span className="cx-watched" title={t('CTX_WATCHED')}><Icon name="checkmark" /></span>}
                </>}
            </button>
            {rect && createPortal(<div className="cx-preview" style={{
                width,
                left: Math.max(8, Math.min(window.innerWidth - width - 8, rect.left + rect.width * .5 - width / 2)),
                top: Math.max(8, Math.min(window.innerHeight - height - 8, rect.top + rect.height * .5 - height * .36))
            }}>
                <Panel item={item} expand={expand} close={hide} />
            </div>, document.body)}
            {open && createPortal(<dialog ref={dialog} className="cx-dialog" aria-label={item.name}
                onClick={(e) => { if (e.target === dialog.current) dialog.current?.close(); }}
                onClose={() => setOpen(false)}>
                <button className="cx-close" aria-label={t('BUTTON_CLOSE')} title={t('BUTTON_CLOSE')} onClick={() => dialog.current?.close()}>
                    <Icon name="close" />
                </button>
                <Panel item={item} rank={rank} close={() => dialog.current?.close()} />
            </dialog>, document.body)}
        </div>
    );
};

// Pick from this shelf only. Never auto-play a title or fetch another catalog.
const ShuffleIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 6h2c5 0 8 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 3-1 5-4m4-5c1-2 2-3 4-3h3m-3-3 3 3-3 3" />
    </svg>
);

const durationFits = (item: Item, max: number) => {
    if (!max) return true;
    const match = /^(\d+)\s*min$/i.exec(item.runtime?.trim() || '');
    return !!match && Number(match[1]) > 0 && Number(match[1]) <= max;
};

const Pick = ({ items }: {items: Item[]}) => {
    const { t } = useTranslation();
    const dialog = useRef<HTMLDialogElement>(null);
    const [id, setId] = useState<string | null>(null);
    const [minutes, setMinutes] = useState(0);
    const [history, setHistory] = useState<string[]>([]);
    const unseen = items.filter(item => !item.watched);
    const pool = unseen.filter(item => durationFits(item, minutes));
    const current = pool.find(item => item.id === id) ?? pool[0];
    const next = (available = pool) => {
        const left = available.filter(item => !history.includes(item.id));
        const cycle = left.length ? left : available.filter(item => item.id !== id);
        if (!cycle.length) return;
        const chosen = cycle[Math.floor(Math.random() * cycle.length)];
        setHistory([...(left.length ? history : []), chosen.id]);
        setId(chosen.id);
    };
    const close = () => dialog.current?.close();
    const changeDuration = (limit: number) => {
        setMinutes(limit);
        if (!current || !durationFits(current, limit)) {
            next(unseen.filter(item => durationFits(item, limit)));
        }
    };
    if (!unseen.length) return null;
    return <>
        <button className="hz-shuffle" aria-haspopup="dialog" onClick={() => { next(); dialog.current?.showModal(); }}>
            <ShuffleIcon />{tr('Surpreenda-me')}
        </button>
        {createPortal(<dialog ref={dialog} className="cx-dialog hz-pick" aria-label={tr('Surpreenda-me')}
            onClick={(e) => { if (e.target === dialog.current) close(); }}
            onClose={() => { setMinutes(0); setId(null); setHistory([]); }}>
            <header>
                <strong><ShuffleIcon />{tr('Surpreenda-me')}</strong>
                <button className="cx-close" aria-label={t('BUTTON_CLOSE')} onClick={close}><Icon name="close" /></button>
            </header>
            <div className="hz-duration">
                {[0, 90, 120].map(n => <button key={n} aria-pressed={minutes === n}
                    disabled={!unseen.some(item => durationFits(item, n))}
                    onClick={() => changeDuration(n)}>{n ? tr('Até ') + n + ' min' : tr('Qualquer duração')}</button>)}
                <button className="hz-again" onClick={() => next()} disabled={!pool.some(item => item.id !== id)}>
                    <ShuffleIcon />{tr('Sortear outro')}
                </button>
            </div>
            <span className="hz-announce" role="status">{id && current?.name}</span>
            {id && current && <Panel key={current.id} item={current} close={close} />}
        </dialog>, document.body)}
    </>;
};

export const CinemaRow = ({ catalog, title, ranked }: { catalog: CatalogWithExtra, title: string, ranked: boolean }) => {
    const rail = useRef<HTMLDivElement>(null);
    const { t } = useTranslation();
    const [canScroll, setCanScroll] = useState(false);
    const ready = catalog.content?.type === 'Ready';
    useEffect(() => {
        const el = rail.current;
        if (!el) return;
        const update = () => setCanScroll(el.scrollWidth > el.clientWidth + 1);
        const observer = new ResizeObserver(update);
        observer.observe(el);
        return () => observer.disconnect();
    }, [ready, catalog.content]);
    const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        const el = rail.current;
        if (!el || event.altKey || event.ctrlKey || event.metaKey || !el.contains(event.target as Node)) return;
        const cards = Array.from(el.querySelectorAll<HTMLButtonElement>('.cx-tile > button'));
        const index = cards.indexOf(event.target as HTMLButtonElement);
        if (index < 0) return;
        let next;
        switch (event.key) {
            case 'ArrowRight': next = (index + 1) % cards.length; break;
            case 'ArrowLeft': next = (index + cards.length - 1) % cards.length; break;
            case 'Home': next = 0; break;
            case 'End': next = cards.length - 1; break;
            default: return;
        }
        event.preventDefault();
        event.stopPropagation();
        cards[next].focus({ preventScroll: true });
        cards[next].scrollIntoView({ inline: 'nearest', block: 'nearest' });
    };
    const move = (direction: number) => {
        const el = rail.current;
        if (!el) return;
        const edge = el.scrollWidth - el.clientWidth;
        const left = direction < 0 && el.scrollLeft < 2 ? edge :
            direction > 0 && el.scrollLeft >= edge - 2 ? 0 : el.scrollLeft + direction * el.clientWidth;
        el.scrollTo({ left, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    };
    if (catalog.content?.type !== 'Ready') return null;
    return (
        <section className="cx-row" aria-label={title}>
            <header>
                <h2>{title}</h2>
                {ranked && <Pick items={catalog.content.content} />}
                {catalog.deepLinks.discover && <Button href={catalog.deepLinks.discover} aria-label={t('BUTTON_SEE_ALL') + ' · ' + title}>
                    {t('BUTTON_SEE_ALL')}<Icon name="chevron-forward" />
                </Button>}
            </header>
            <div ref={rail} onKeyDown={onKeyDown} className={ranked ? 'cx-rail cx-ranked' : 'cx-rail'}>
                {catalog.content.content.slice(0, CONSTANTS.CATALOG_PREVIEW_SIZE).map((item, index) =>
                    <CinemaCard key={item.id} item={item} rank={ranked ? index + 1 : undefined} />)}
            </div>
            {canScroll && <>
                <button className="cx-prev" aria-label={t('BOARD_SPOTLIGHT_PREVIOUS')} onClick={() => move(-1)}><Icon name="chevron-back" /></button>
                <button className="cx-next" aria-label={t('BOARD_SPOTLIGHT_NEXT')} onClick={() => move(1)}><Icon name="chevron-forward" /></button>
            </>}
        </section>
    );
};
/* Modified by Horizonte contributors, 2026-12-17. See NOTICES.md. */
