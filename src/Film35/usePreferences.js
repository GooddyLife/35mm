const React=require('react');
const useProfile=require('../common/useProfile');
const {useProfiles}=require('../common/useProfiles');
const {read}=require('./model');
module.exports=function usePreferences(){
    const profile=useProfile();
    const {currentProfile}=useProfiles();
    const key='hz.1.'+(profile.auth?.user._id||'guest')+'.'+(currentProfile?._id||'main');
    const [rev,bump]=React.useReducer(x=>x+1,0);
    React.useEffect(()=>{window.addEventListener('hz-change',bump);return ()=>window.removeEventListener('hz-change',bump);},[]);
    return React.useMemo(()=>read(key),[key,rev]);
};
/* Modified by Horizonte contributors, 2026-12-17. See NOTICES.md. */
