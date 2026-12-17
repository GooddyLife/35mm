const regions = {
    BR:['Brasil','pob'],
    PT:['Portugal','por'],
    ES:['Espanha','spa'],
    XX:['Outro','eng']
};
const languages={pob:'Português BR',por:'Português PT',spa:'Espanhol',eng:'Inglês',fre:'Français',ita:'Italiano',deu:'Deutsch',auto:'Sem preferência'};
const defaults={country:'BR',audio:'pob',subs:'pob',secondary:'auto',catalog:'default'};
function clean(raw){
    const out={...defaults};
    for(const [key,allowed] of Object.entries({catalog:['default','movie','series'],country:Object.keys(regions),audio:Object.keys(languages),
        subs:[...Object.keys(languages),'off'],secondary:[...Object.keys(languages),'off']})){
        if(allowed.includes(raw?.[key])) out[key]=raw[key];
    }
    return out;
}
function read(key){
    try{return clean(JSON.parse(localStorage.getItem(key)));}catch{return clean({});}
}

// An ID can be shared by several configurations. Trust only the active profile's exact pair.
function installedSources(streams,addons){
    const endpoints = new Map();
    for (const a of addons || []) {
        if (!a?.transportUrl || !a.manifest?.id) continue;
        endpoints.set(a.transportUrl, a.manifest.id);
    }
    return streams.filter(({addon}) => addon?.manifest?.id && endpoints.get(addon.transportUrl) === addon.manifest.id);
}
module.exports={regions,languages,clean,read,installedSources};
/* Modified by 35mm contributors, 2026-12-17. GPL-2.0 */
