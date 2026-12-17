const React=require('react');
const {useTranslation}=require('react-i18next');
const {useState,useEffect,useRef}=React;
const {useCore}=require('stremio/core');
const useProfile=require('stremio/common/useProfile');
const {useProfiles}=require('stremio/common/useProfiles');
const useServer=require('stremio/common/useStreamingServer');
const {regions,languages,clean,read}=require('./model');
const TV=require('./TV');
const useTour=require('./Tour');
const tr=require('./tr');
const pages=['Começar','Diagnóstico','TV','Backup'];
const select=(label,values,value,onChange)=><label>{tr(label)}<select value={value} onChange={e=>onChange(e.target.value)}>
    {Object.entries(values).map(([id,v])=><option key={id} value={id}>{tr(Array.isArray(v)?v[0]:v)}</option>)}</select></label>;
function Hub(){
    const {t}=useTranslation();
    const {transport}=useCore();
    const profile=useProfile();
    const {currentProfile}=useProfiles();
    const server=useServer();
    const key='hz.1.'+(profile.auth?.user._id||'guest')+'.'+(currentProfile?._id||'main');
    const ref=useRef(),latest=useRef();
    const [page,tab]=useState(0),[p,set]=useState(()=>read(key));
    const [msg,say]=useState(''),[restore,load]=useState(null),[visible,display]=useState(false);
    latest.current=key;
    const addons=profile.addons||[];
    const dispatch=(action,args)=>transport.dispatch({action:'Ctx',args:{action,args}});
    const save=patch=>{
        const next=clean({...p,...patch});
        localStorage.setItem(key,JSON.stringify(next));set(next);
        window.dispatchEvent(new Event('hz-change'));
    };
    const apply=()=>{
        const settings={...profile.settings};
        if(p.audio!=='auto')settings.audioLanguage=p.audio;
        if(p.subs!=='auto')settings.subtitlesLanguage=p.subs==='off'?null:p.subs;
        if(p.secondary!=='auto')settings.secondarySubtitlesLanguage=p.secondary==='off'?null:p.secondary;
        dispatch('UpdateSettings',settings);say('Preferências enviadas ao reprodutor.');
    };
    const tour=useTour({id:key,profile,dispatch,transport,display,tab,say,prefs:p,save,apply});
    useEffect(()=>{
        set(read(key));load(null);say('');display(false);
        const open=e=>{tab(pages.includes(e.detail)?pages.indexOf(e.detail):0);display(true);};
        window.addEventListener('hz-open',open);
        return ()=>window.removeEventListener('hz-open',open);
    },[key]);
    React.useLayoutEffect(()=>{
        const dialog=ref.current;
        dialog.inert=tour.panel;
        if(tour.panel){
            // show() would take focus from the guide, even when the panel is inert.
            if(dialog.matches(':modal'))dialog.close();
            dialog.open=true;
        } else if(visible){
            if(!dialog.open)dialog.showModal();
            localStorage.setItem(key+'.seen','1');
        } else dialog.close();
    },[visible,tour.panel,key]);
    function backup(){
        const data={version:2,scale:profile.settings.interfaceScale,preferences:clean(p)};
        const link=document.createElement('a');
        link.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
        link.download='35mm.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000);
    }
    async function preview(e){
        const file=e.target.files[0];load(null);if(!file)return;
        try{
            if(file.size>64000)throw Error();
            const data=JSON.parse(await file.text());
            if(![1,2].includes(data.version)||!Object.hasOwn(regions,data.preferences?.country))throw Error();
            if(latest.current===key)load({scale:[75,100,125,150,175].includes(data.scale)?data.scale:null,p:clean(data.preferences)});
        }catch{if(latest.current===key)say('Arquivo inválido ou incompatível.');}
    }
    return <>{tour.floating}<dialog className={tour.panel?"hz guide-underlay":"hz"} ref={ref} aria-label="35mm" onCancel={e=>{e.preventDefault();tour.close();}}>
        {(visible||tour.panel)&&<React.Fragment>
            <header><strong>{tr("35mm")}</strong><small>{currentProfile?.name||tr('Neste dispositivo')}</small><button aria-label={tr("Fechar")} onClick={tour.close}>×</button></header>
            <div className="hz-tabs">{pages.map((label,i)=><button key={label} aria-pressed={page===i} onClick={()=>{tab(i);say('');}}>{tr(label)}</button>)}</div>
            <main key={page}>
            {page===0&&<>{!tour.panel&&tour.options}
                <h1>{tr("Como você quer assistir?")}</h1>
                <div className="hz-line">{select('País',regions,p.country,c=>save({country:c,audio:regions[c][1],subs:regions[c][1]}))}
                {select('Áudio',languages,p.audio,audio=>save({audio}))}
                {select('Legendas',{...languages,off:'Desligadas'},p.subs,subs=>save({subs}))}
                {select('Legenda alternativa',{...languages,off:'Desligadas'},p.secondary,secondary=>save({secondary}))}
                {select('Prioridade na home',{default:'Padrão',movie:'Filmes',series:'Séries'},p.catalog,catalog=>save({catalog}))}
                </div>
                <button onClick={apply}>{tr("Aplicar idiomas ao player")}</button>
            </>}
            {page===1&&<><h1>{tr('Diagnóstico')}</h1>
                <article>{tr("Rede ")}<b>{navigator.onLine?tr('Conectada ao dispositivo'):'Offline'}</b></article>
                <article>{tr("Servidor de streaming ")}<b>{server.settings?.type==='Ready'?tr('Pronto'):tr('Verifique a conexão')}</b></article>
                <button onClick={()=>{display(false);location.hash='/settings/streaming';}}>{tr("Configurar servidor")}</button>
                <h2>{tr('installedTitle')}</h2><p>{tr('installedNote')}</p>
                {addons.map(a=><article key={a.transportUrl}><b>{a.manifest.name}</b><small>{a.manifest.version}</small></article>)}
                {!addons.length&&<p>{tr('noSources')}</p>}</>}
            {page===2&&<TV addons={addons} close={()=>display(false)}/>}
            {page===3&&<><h1>{tr('Backup local')}</h1><p>{tr('backupInfo')}</p>
                <button onClick={backup}>{tr('Exportar JSON')}</button>
                <input type="file" accept=".json" aria-label={tr('Backup local')} onChange={preview}/>
                {restore&&<><h2>{restore.scale?restore.scale+'% · ':''}{tr(regions[restore.p.country][0])} · {tr(languages[restore.p.audio])}</h2>
                    <button onClick={()=>{
                        save(restore.p);
                        if(restore.scale)dispatch('UpdateSettings',{...profile.settings,interfaceScale:restore.scale});
                        load(null);say('prefsSaved');
                    }}>{tr('restorePrefs')}</button></>}</>}
            </main>
            <footer role="status">{tr(msg)||(!tour.panel?tr('35mm · Preferências locais'):null)}</footer>
        </React.Fragment>}
    </dialog></>;
}
module.exports=Hub;
/* Modified by 35mm contributors, 2026-12-17. GPL-2.0 */
