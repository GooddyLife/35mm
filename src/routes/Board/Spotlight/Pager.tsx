// Copyright (C) 2017-2026 Smart code 203358507
// Modified by 35mm contributors on 2026-12-17 to navigate featured titles by thumbnail.

import React from 'react';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import Icon from '@stremio/stremio-icons/react';
import Button from 'stremio/components/Button';
import styles from './Pager.less';

type Props = {
    className?: string,
    id: string,
    items: MetaItemPreviewCatalogsWithExtra[],
    index: number,
    stopped: boolean,
    onSelect: (slide: number) => void,
    onPrevious: () => void,
    onNext: () => void,
    onTogglePause: () => void,
    onCycle: () => void,
};

const Pager = ({ className, id, items, index, stopped, onSelect, onPrevious, onNext, onTogglePause, onCycle }: Props) => {
    const { t } = useTranslation();

    return (
        <div className={classNames(className, 'hz-filmstrip', styles['pager'], { [styles['stopped']]: stopped })}>
            <Button className={styles['control']} aria-label={t('BOARD_SPOTLIGHT_PREVIOUS')} onClick={onPrevious}>
                <Icon className={styles['icon']} name={'chevron-back'} />
            </Button>
            <div className={styles['segments']} role={'tablist'} aria-label={t('BOARD_SPOTLIGHT')}>
                {
                    items.map(({ id: itemId, name: label, background, poster }, slide) => (
                        <Button
                            key={itemId}
                            className={classNames(styles['segment'], { [styles['on']]: slide === index })}
                            role={'tab'}
                            aria-selected={slide === index}
                            aria-controls={`${id}-${slide}`}
                            aria-label={label} title={label}
                            onClick={() => onSelect(slide)}
                        >
                            <span aria-hidden="true" className="hz-frame-number">{String(slide + 1).padStart(2, '0')}</span>
                            {(background || poster) && <img className="hz-frame" alt="" src={background || poster || undefined}
                                loading="lazy" onError={(e) => { e.currentTarget.hidden = true; }} />}
                            <div className={styles['bar']}>
                                <div className={styles['fill']} onAnimationEnd={slide === index ? onCycle : undefined} />
                            </div>
                        </Button>
                    ))
                }
            </div>
            <Button className={styles['control']} aria-label={t('BOARD_SPOTLIGHT_NEXT')} onClick={onNext}>
                <Icon className={styles['icon']} name={'chevron-forward'} />
            </Button>
            <Button className={styles['control']} aria-label={stopped ? t('BOARD_SPOTLIGHT_RESUME') : t('BOARD_SPOTLIGHT_PAUSE')} onClick={onTogglePause}>
                <Icon className={styles['icon']} name={stopped ? 'play' : 'pause'} />
            </Button>
        </div>
    );
};

export default Pager;
