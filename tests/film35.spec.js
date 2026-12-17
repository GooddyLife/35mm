// 35mm contributors, 2026-12-17 · GPL-2.0
const fs = require('fs');
const vm = require('vm');
const { clean, installedSources } = require('../src/Film35/model');
const addon = (id, url = id) => ({manifest:{id}, transportUrl:'https://example.invalid/'+url+'/manifest.json'});
const first = addon('z');
const second = addon('a');

test('only profile endpoints with the matching manifest ID are eligible', () => {
    const rows = [first,addon('a','other'),addon('fake','z'),{},second].map(addon=>({addon}));
    expect(installedSources(rows,[first,second])).toEqual([rows[0],rows[4]]);
    expect(installedSources(rows,[])).toEqual([]);
    expect(installedSources(rows,null)).toEqual([]);
});

test('retain provider order, duplicates, external links and unranked results', () => {
    const sources = [{name:'A',description:'1 seed'}, {externalUrl:'https://example.invalid'}, {name:'A',description:'900 seeds'}, {name:'A'}];
    const rows = [first,second].map(addon=>({addon,content:{type:'Ready',content:sources}}));
    const result = installedSources(rows,[first,second]);
    expect(result[0]).toBe(rows[0]);
    expect(result[1]).toBe(rows[1]);
    expect(result[0].content.content).toBe(sources);
    expect(sources.map(x=>x.name)).toEqual(['A',undefined,'A','A']);
});

test('waiting for an earlier provider never promotes a later provider permanently', () => {
    const one = {addon:first,content:{type:'Loading'}};
    const two = {addon:second,content:{type:'Ready',content:[]}};
    expect(installedSources([one,two],[first,second])).toEqual([one,two]);
    expect(installedSources([one,two],[second])).toEqual([two]);
});

test('legacy settings cannot reactivate source selection or add-ons through backup', () => {
    const prefs = clean({country:'PT',audio:'por',catalog:'series',smart:true,paused:['z'],order:['a'],addons:['fake'],quality:'2160',p2p:true});
    expect(prefs).toEqual({country:'PT',audio:'por',catalog:'series',subs:'pob',secondary:'auto'});
    expect(clean({country:'invalid',audio:'unknown'})).toEqual(clean(null));
});

test.each(['pt-BR','pt-PT','en-US','es-ES','fr-FR','de-DE','it-IT'])('guide in %s explains existing sources and playback', code=>{
    const context={window:{},localStorage:{getItem:()=>code},navigator:{language:code}};
    vm.runInNewContext(fs.readFileSync(require.resolve('../35mm/web/hz-lang.js'),'utf8'), context);
    const tr=context.window.HzText;
    expect(tr.language).toBe(code);
    for(const key of ['installedTitle','installedNote','noSources','tourWelcome','tourSearch','tourLibrary','tourSettings','tourPrefs','tourPlay','tourSource','tourFinish','guidePlay','guideText','backupInfo','restorePrefs','prefsSaved']){
        expect(tr(key)).not.toBe(key);
    }
    expect(tr('guideProgress')).toContain('{total}');
    expect(tr('guideShop')).toBe('guideShop');
});
