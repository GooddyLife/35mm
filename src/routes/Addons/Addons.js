// Copyright (C) 2017-2023 Smart code 203358507

const React = require('react');
const { withCoreSuspender, useProfile } = require('stremio/common');
const { MainNavBars } = require('stremio/components');
const { useProfiles } = require('stremio/common/useProfiles');
const AccessDeniedPlaceholder = require('./AccessDeniedPlaceholder/AccessDeniedPlaceholder').default;
const tr = require('../../Film35/tr');
const styles = require('./styles');

const Addons = () => {
    const { currentProfile } = useProfiles();
    const { addons = [] } = useProfile();
    return (
        <MainNavBars className={styles['addons-container']} route={'addons'}>
            {currentProfile?.canManageAddons === false ?
                <div className={styles['access-denied-message']}><AccessDeniedPlaceholder /></div> :
                <main className="film35-installed" tabIndex={0}>
                    <header><img src="35mm.svg" alt="35mm" /><h1>{tr('installedTitle')}</h1>
                        <p>{tr('installedNote')}</p>
                    </header>
                    {addons.length === 0 ? <p role="status">{tr('noSources')}</p> :
                        <ol>{addons.map(({ manifest, transportUrl }) => (
                            <li key={transportUrl}>
                                <strong>{manifest.name}</strong><small>{manifest.version}</small>
                            </li>
                        ))}</ol>}
                </main>}
        </MainNavBars>
    );
};

module.exports = withCoreSuspender(Addons, () => <MainNavBars route={'addons'} />);
// Modified by 35mm contributors on 2026-12-17 for installed add-ons only.
