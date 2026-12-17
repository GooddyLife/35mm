// 35mm contributors, 2026-12-17 · GPL-2.0
const React = require('react');
const { useEffect, useRef, useState } = React;
const { GuideLayer, Icon } = require('./GuideLayer');
const tr = require('./tr');
const { languages } = require('./model');

const names = { 'pt-BR':'Português (Brasil)', 'pt-PT':'Português (Portugal)', 'en-US':'English', 'es-ES':'Español', 'fr-FR':'Français', 'de-DE':'Deutsch', 'it-IT':'Italiano' };
const steps = ['search','library','settings','prefs','watch','source'];
const titles = {
    search:'guideSearch', library:'guideSave', settings:'guidePanel', prefs:'guideLanguages',
    watch:'guideWatch', source:'guideVideo',
    welcome:'Boas-vindas ao 35mm', finish:'Tudo pronto'
};
const copy = {
    search:'tourSearch', library:'tourLibrary', settings:'tourSettings', prefs:'tourPrefs',
    watch:'tourPlay', source:'tourSource',
    welcome:'tourWelcome', finish:'tourFinish'
};
const demo = { name:'35mm', description:'35mm · 1080p', url:'http://[::1]:11470/35mm.mp4' };

function savedStep(value) {
    // Preserve pauses made by 1.1 and 1.2.0, including a pause during playback.
    const prior = {1:'search',2:'prefs',3:'watch',store:'watch',practice:'watch',4:'watch',5:'source',6:'source',7:'finish'};
    if (steps.includes(value) || value === 'finish') return value;
    return Object.hasOwn(prior, value) ? prior[value] : null;
}

function useTour({ id, profile, dispatch, transport, display, tab, say, prefs, save, apply }) {
    const storage = id + '.tour110';
    const [step, setStep] = useState(null);
    const [lang, setLang] = useState(window.HzText?.language || 'en-US');
    const [intro, setIntro] = useState(localStorage.getItem('hz.intro') !== 'off');
    const [failure, fail] = useState(false);
    const [loading, load] = useState(false);
    const [played, ready] = useState(false);
    const [applied, setApplied] = useState(false);
    const active = useRef(0);
    const previous = useRef('');
    const initialOffer = useRef();
    const saved = localStorage.getItem(storage);
    const resume = savedStep(saved);
    const position = steps.indexOf(step) + 1;
    const panel = step === 'prefs';
    const progress = n => tr('guideProgress').replace('{n}', n).replace('{total}', steps.length);
    const resumeAt = resume && resume !== 'finish' ? progress(steps.indexOf(resume) + 1) : '';
    const change = code => {
        setLang(code);
        window.HzText?.set(code);
        dispatch('UpdateSettings',{...profile.settings,interfaceLanguage:code});
    };
    const go = (to, error = false) => {
        active.current++;
        clearInterval(initialOffer.current);
        if (step === 'playing' && location.hash.startsWith('#/player/')) location.hash = previous.current || '/';
        if (to && to !== 'welcome') localStorage.setItem(storage, to === 'playing' ? 'source' : to);
        setStep(to);
        load(false); ready(false); fail(error); setApplied(false);
        display(false); say(''); tab(0);
    };
    const exit = (value) => {
        localStorage.setItem(storage, value);
        go(null);
        requestAnimationFrame(() => document.querySelector('nav .hz-open')?.focus({ preventScroll:true }));
    };
    const later = () => exit(step === 'welcome' ? resume || 'welcome' : step === 'playing' ? 'source' : step);
    const next = () => {
        if (step === 'welcome') {
            if (!localStorage.getItem('hz.lang') && !localStorage.getItem(id+'.seen')) change(lang);
            go(resume || steps[0]);
        } else if (step === 'finish') exit('done');
        else go(steps[position] || 'finish');
    };

    useEffect(() => {
        active.current++;
        setStep(null);
        const token = active.current;
        const interval = setInterval(() => {
            if (active.current !== token) { clearInterval(interval); return; }
            const state = localStorage.getItem(storage);
            if (['done','skip'].includes(state)) { clearInterval(interval); return; }
            if (!['','#/','#'].includes(location.hash) || !document.querySelector('nav .hz-open') ||
                document.querySelector('dialog[open],#film35-startup,#cinema-opening,.modals-container > *')) return;
            clearInterval(interval);
            setStep('welcome');
        }, 850);
        initialOffer.current = interval;
        return () => { clearInterval(interval); active.current++; };
    }, [id]);

    useEffect(() => {
        const code = profile.settings.interfaceLanguage;
        if (names[code] && localStorage.getItem('hz.lang') !== code &&
            (localStorage.getItem('hz.lang') || localStorage.getItem(id+'.seen'))) {
            window.HzText?.set(code); setLang(code);
        }
    }, [profile.settings.interfaceLanguage]);

    useEffect(() => {
        if (step !== 'playing') return;
        let started = false;
        const timer = setTimeout(() => go('source', true), 10000);
        const onPlay = () => { clearTimeout(timer); started = true; ready(true); };
        const leave = () => { if (!location.hash.startsWith('#/player/')) go(started ? 'finish' : 'source', !started); };
        const escape = e => {
            if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); later(); }
        };
        window.addEventListener('hz-demo-progress',onPlay);
        window.addEventListener('hashchange',leave);
        window.addEventListener('keydown',escape,true);
        return () => {
            clearTimeout(timer);
            window.removeEventListener('hz-demo-progress',onPlay);
            window.removeEventListener('hashchange',leave);
            window.removeEventListener('keydown',escape,true);
        };
    }, [step]);

    async function play() {
        if (loading) return;
        const token = ++active.current;
        load(true);
        try {
            const encoded = await transport.encodeStream(demo);
            if (active.current !== token) return;
            if (!encoded) throw Error();
            previous.current = location.hash;
            location.hash = '/player/' + encodeURIComponent(encoded);
            go('playing');
        } catch {
            if (token === active.current) { load(false); fail(true); }
        }
    }
    const language = <label className="guide-language">{tr('Idioma da interface')}
        <select value={lang} onChange={e => change(e.target.value)}>
            {Object.entries(names).map(([k,v]) => <option key={k} lang={k} value={k}>{v}</option>)}
        </select>
    </label>;
    const opening = <label className="guide-opening"><input type="checkbox" checked={intro} onChange={e => {
        setIntro(e.target.checked);
        localStorage.setItem('hz.intro',e.target.checked ? 'on' : 'off');
    }} />{tr('Exibir abertura')}</label>;
    const start = resume ? 'Continuar tour' : saved === 'done' ? 'Refazer tour' : 'Começar tour';
    const restart = () => { localStorage.removeItem(storage); go('welcome'); };
    const options = <>
        <div className="hz-line hz-options">{language}{opening}</div>
        <div className="guide-entry">
            <Icon name="ticket" />
            <div><strong>{tr('guideName')}</strong>
                <p>{resumeAt && resumeAt + ' · '}{resume ? tr(titles[resume]) : tr('guideIntro')}</p>
            </div>
            {resume && <button onClick={restart}>{tr('Refazer tour')}</button>}
            <button className="hz-red" onClick={() => resume ? go(resume) : restart()}>
                {tr(start)}<Icon name="next" />
            </button>
        </div>
    </>;
    const preference = (label, field, choices) => <label>{tr(label)}
        <select value={prefs[field]} onChange={e => { save({[field]:e.target.value}); setApplied(false); }}>
            {Object.entries(choices).map(([code,title]) => <option key={code} value={code}>{tr(title)}</option>)}
        </select>
    </label>;
    const back = () => {
        if (position === 1) localStorage.removeItem(storage);
        go(steps[position - 2] || 'welcome');
    };
    const skip = () => exit('skip');
    const forward = step === 'welcome' ? (resume ? 'Continuar tour' : 'Começar tour')
        : step === 'finish' ? 'Explorar 35mm' : step === 'source' ? 'Pular vídeo'
        : step === 'settings' ? 'guideOpen' : 'Avançar';
    const actions = <>
        {position > 0 && <button onClick={back}><Icon name="back" />{tr('Voltar')}</button>}
        {step === 'welcome' && resume && <button onClick={restart}>{tr('Refazer tour')}</button>}
        <button className={step === 'source' ? 'guide-skip-video' : 'guide-primary'} onClick={next}>
            {tr(forward)}<Icon name="next" />
        </button>
    </>;
    let floating = null;
    if (step === 'playing') {
        floating = <aside className="guide-playing" data-large={localStorage.getItem("hz.guide.large") === "1"} aria-label={tr('guideName')} lang={lang}>
            <strong role="status">{tr(played ? 'Reproduzindo' : 'Reprodução')}</strong>
            <p>{tr('tourControls')}</p>
            <button onClick={() => go('source')}>{tr('Voltar')}</button>
            <button onClick={later}>{tr('Continuar depois')}</button>
            <button className="guide-primary" onClick={() => go('finish')}>{tr(played ? 'Avançar' : 'Pular vídeo')}</button>
        </aside>;
    } else if (step) {
        floating = <GuideLayer step={step} lang={lang} title={tr(step === 'welcome' && resume ? 'guideResume' : titles[step])}
            description={step === 'welcome' && resume ? (resumeAt || tr('guideReturn')) : tr(copy[step])}
            position={position} total={steps.length} progress={position ? progress(position) : null}
            later={later} skip={skip} next={next} actions={actions}
            targetLabel={step === 'settings' ? tr('guideOpen')
                : step === 'watch' ? tr('guideWatch') + ' · ' + tr(forward) : null}>
            {step === 'welcome' && (resume ?
                <div className="guide-return"><Icon name="next" />{tr(titles[resume])}</div> :
                <div className="guide-options">{language}{opening}</div>)}
            {step === 'prefs' && <div className="guide-settings">
                {preference('Áudio','audio',languages)}
                {preference('Legendas','subs',{...languages,off:'Desligadas'})}
                <button onClick={() => { apply(); setApplied(true); }}>{tr('Aplicar idiomas ao player')}</button>
                {applied && <span role="status">{tr('Preferências enviadas ao reprodutor.')}</span>}
            </div>}
            {step === 'source' && <>
                <button className="guide-demo" onClick={play} disabled={loading}>
                    <img src="cinema.png" alt="" />
                    <span>{demo.name}<small>{tr('guideClip')}</small></span>
                    <strong><Icon name="play" />{tr(loading ? 'Reprodução' : 'guidePlay')}</strong>
                </button>
                {failure && <p className="guide-error" role="alert">{tr('tourError')}</p>}
            </>}
        </GuideLayer>;
    }
    return { floating, options, panel, step, close: () => display(false) };
}
module.exports = useTour;
