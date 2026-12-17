// Copyright (C) 2017-2025 Smart code 203358507

import React from 'react';
import styles from './Addons.less';

type Props = {
    profileId: string;
    addons: Addon[];
};

const Addons = ({ addons }: Props) => (
    <div className={styles['addons']}>
        <div className={styles['list']}>
            {addons?.map(({ manifest, transportUrl }) => (
                <div key={transportUrl} className="film35-profile-addon">{manifest.name}</div>
            ))}
        </div>
    </div>
);

export default Addons;
// Modified by 35mm contributors on 2026-12-17 for installed add-ons only.
