const tr = require('stremio/Film35/tr');
const React=require('react');
function TV({addons,close}){
    const channels=addons.flatMap(a=>(a.manifest.catalogs||[]).filter(c=>['tv','live'].includes(c.type)||a.manifest.behaviorHints?.epgProvider).map(c=>({a,c})));
    return <><h1>{tr("TV ao vivo")}</h1><p>{tr("Programação e canais dos seus addons. A grade aparece quando o provedor oferece guia eletrônico.")}</p>
        {channels.map(({a,c},i)=><article key={i}>
            <div><b>{c.name||c.id}</b><p>{a.manifest.name}</p></div>
            <button onClick={()=>{close();location.hash='/discover/'+[a.transportUrl,c.type,c.id].map(encodeURIComponent).join('/');}}>{tr("Abrir grade")}</button></article>)}
        {!channels.length&&<p>{tr('noSources')}</p>}
    </>;
}
module.exports=TV;
/* Modified by 35mm contributors, 2026-12-17. GPL-2.0 */
