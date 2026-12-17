// Horizonte contributors, 2026-12-17. GPL-2.0.
const fs = require('node:fs');
const path = require('node:path');
const dir = process.argv[2];
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js'));
if (!files.includes('video.js') || !files.includes('main.js')) throw Error('Missing player or interface');
const sources = files.flatMap(file => {
    const map = JSON.parse(fs.readFileSync(path.join(dir, file + '.map'), 'utf8'));
    if (!map.sources.length) throw Error('Empty source map for ' + file);
    return map.sources.map(s => s.replace(/\\/g, '/'));
});
const blocked = sources.filter(s => /\/(?:hls\.js|vtt\.js|@stremio\/libass-wasm|typescript|@stremio\/themes|react-aria|filter-invalid-dom-props)(?:\/|@)/i.test(s));
if (blocked.length) throw Error('Unexpected dependencies: ' + blocked.join(', '));
for (const file of ['native-hls.js','native-vtt.js','canvas.js','ShellVideo/ShellVideo.js']) {
    if (!sources.some(s => s.endsWith('/' + file))) throw Error('Missing module: ' + file);
}
console.log('Verified player dependencies across', files.length, 'bundles.');
