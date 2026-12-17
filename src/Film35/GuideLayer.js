// 35mm contributors · GPL-2.0
const React = require('react');
const { useLayoutEffect, useRef, useState } = React;
const { createPortal } = require('react-dom');
const placement = require('./guidePlacement');
const tr = require('./tr');

const paths = {
    next: 'M5 12h14m-6-6 6 6-6 6',
    back: 'M19 12H5m6-6-6 6 6 6',
    check: 'm4 12 5 5L20 6',
    pause: 'M8 5v14m8-14v14',
    ticket: 'M3 4h18v5a3 3 0 0 0 0 6v5H3v-5a3 3 0 0 0 0-6ZM15 4v3m0 4v2m0 4v3',
    play: 'M6 4v16l13-8Z',
    text: 'M2 18 7 5l5 13M4 14h6m5-5h7m-3.5-3.5v7',
    small: 'M2 18 7 5l5 13M4 14h6m5-5h7'
};
const Icon = ({ name }) => <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24"
    fill={name === 'play' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.9"
    strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;

const targets = {
    search: ['nav [class*="search-bar-container"]', 'nav a[href="#/search"]'],
    library: ['nav a[href="#/library"]', 'nav a[href^="#/library/"]'],
    settings: ['nav .hz-open'],
    watch: ['.hz-hero [role="tabpanel"][aria-hidden="false"] [class*="watch-"]']
};

function locate(root, step) {
    const bounds = root.getBoundingClientRect();
    const sx = root.offsetWidth / bounds.width, sy = root.offsetHeight / bounds.height;
    for (const selector of targets[step]) {
        for (const el of document.querySelectorAll(selector)) {
            const rect = el.getBoundingClientRect();
            if (rect.width < 10 || rect.height < 10 || getComputedStyle(el).visibility === 'hidden') continue;
            // Ignore controls scrolled out of their rail or hidden by a collapsed menu.
            const middle = rect.left + rect.width / 2;
            const parent = el.parentElement.getBoundingClientRect();
            if (middle < parent.left || middle > parent.right) continue;
            return { x: (rect.left - bounds.left) * sx, y: (rect.top - bounds.top) * sy,
                right: (rect.right - bounds.left) * sx, bottom: (rect.bottom - bounds.top) * sy };
        }
    }
    return null;
}

function useSpotlight(root, card, step, large, lang) {
    const [spot, set] = useState(null);
    useLayoutEffect(() => {
        if (!targets[step]) { set(null); return; }
        let frame, last;
        const measure = () => {
            const dialog = root.current, box = card.current;
            if (!dialog || !box) return;
            const anchor = locate(dialog, step);
            const next = anchor && placement(dialog.clientWidth, dialog.clientHeight,
                { width: box.offsetWidth, height: box.offsetHeight }, anchor);
            const key = JSON.stringify(next);
            if (last !== key) { last = key; set(next); }
        };
        const refresh = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(measure);
        };
        const observer = new ResizeObserver(refresh);
        observer.observe(root.current);
        observer.observe(card.current);
        // The catalog and navigation may arrive after the guide.
        const changes = new MutationObserver(refresh);
        const app = document.getElementById('app');
        if (app) changes.observe(app, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-hidden','open'] });
        window.addEventListener('resize', refresh);
        window.addEventListener('scroll', refresh, true);
        document.addEventListener('transitionend', refresh);
        measure();
        return () => {
            changes.disconnect();
            observer.disconnect();
            cancelAnimationFrame(frame);
            window.removeEventListener('resize', refresh);
            window.removeEventListener('scroll', refresh, true);
            document.removeEventListener('transitionend', refresh);
        };
    }, [step, large, lang]);
    return spot;
}

function Pointer({ points }) {
    const [x, y, cx, cy, endX, endY] = points;
    const angle = Math.atan2(endY - cy, endX - cx) * 180 / Math.PI;
    return <svg className="guide-pointer" aria-hidden="true">
        <path d={`M${x} ${y} Q${cx} ${cy} ${endX} ${endY}`} />
        <path transform={`translate(${endX} ${endY}) rotate(${angle})`} d="M-10 -8 0 0l-10 8" />
    </svg>;
}

function GuideLayer({ step, lang, title, description, progress, position, total, next, later, skip, children, actions, targetLabel }) {
    const root = useRef(), card = useRef(), heading = useRef();
    const [large, enlarge] = useState(() => localStorage.getItem('hz.guide.large') === '1');
    useLayoutEffect(() => {
        const dialog = root.current;
        dialog.showModal();
        return () => dialog.close();
    }, []);
    useLayoutEffect(() => {
        card.current.scrollTop = 0;
        heading.current.focus({ preventScroll: true });
    }, [step]);
    const spot = useSpotlight(root, card, step, large, lang);
    const intro = step === 'welcome' || step === 'finish';
    const fontButton = <button className="guide-font" type="button" aria-pressed={large}
        title={tr('guideText')} aria-label={tr('guideText')} onClick={() => {
            localStorage.setItem('hz.guide.large', large ? '0' : '1');
            enlarge(!large);
        }}><Icon name={large ? 'small' : 'text'} /></button>;
    return createPortal(<dialog ref={root} className="ft-guide" lang={lang} aria-modal="true"
        data-large={large} data-spot={!!spot} data-guide={step}
        aria-labelledby="guide-title" aria-describedby="guide-body"
        onCancel={e => { e.preventDefault(); later(); }}
        onKeyDown={e => {
            e.stopPropagation();
            if (e.key === 'Escape') { e.preventDefault(); later(); }
            if (e.key === 'Tab') {
                // Keep focus in the guide even in shells with browser chrome.
                const items = root.current.querySelectorAll('button:enabled, select:enabled, input:enabled');
                const first = items[0], last = items[items.length - 1];
                const wrap = e.shiftKey ? e.target === first : e.target === last;
                if (wrap) {
                    e.preventDefault();
                    (e.shiftKey ? last : first).focus();
                }
            }
        }}>
        <div className="guide-shade" aria-hidden="true" />
        <section ref={card} className={'guide-sheet' + (intro ? ' guide-cover' : '')}
            style={spot ? { left: spot.left, top: spot.top } : undefined}>
            <div className="guide-content" key={step}>
                {intro && <div className="guide-art" aria-hidden="true"><img src="35mm.svg" alt="" /></div>}
                <div className="guide-heading">
                    <div className="guide-label">
                        {intro ? <Icon name={step === 'finish' ? 'check' : 'ticket'}/> : null}
                        <span>{tr('guideName')}</span>
                        {progress && <strong aria-hidden="true">{progress}</strong>}
                    </div>
                    {fontButton}
                </div>
                {position > 0 && <div className="guide-track" aria-hidden="true">
                    {Array.from({ length: total }, (_, i) => <i data-lit={i < position} key={i} />)}
                </div>}
                <h1 tabIndex={-1} ref={heading} id="guide-title" aria-describedby="guide-body">
                    {progress && <span className="guide-reader">{progress} </span>}{title}
                </h1>
                <p id="guide-body">{description}</p>
                {children}
                <div className="guide-actions">{actions}</div>
                {step !== 'finish' && <div className="guide-exit">
                    <button type="button" onClick={later}><Icon name="pause" />{tr('Continuar depois')}</button>
                    <button type="button" onClick={skip}>{tr('Pular tour')}</button>
                </div>}
            </div>
        </section>
        {spot && <>
            {targetLabel ? <button className="guide-spot" type="button" style={spot.target} aria-label={targetLabel} onClick={next} /> :
                <div className="guide-spot" style={spot.target} aria-hidden="true" />}
            <Pointer points={spot.arrow} />
        </>}
    </dialog>, document.body);
}

module.exports = { GuideLayer, Icon };
