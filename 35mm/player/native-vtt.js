// Horizonte contributors, 2026-12-17. GPL-2.0.
// The desktop WebView parses WebVTT, including timestamps, entities and cue markup.
class Parser {
    parse(text) {
        const video = document.createElement('video');
        const track = document.createElement('track');
        const url = URL.createObjectURL(new Blob([text], { type: 'text/vtt' }));
        const finish = (ok) => {
            clearTimeout(timer);
            track.onload = track.onerror = null;
            try {
                if (!ok) {
                    this.onparsingerror({ code: 0, message: 'Invalid WebVTT track' });
                    return;
                }
                for (const cue of Array.from(track.track.cues || [])) this.oncue(cue);
                this.onflush();
            } finally {
                track.remove();
                URL.revokeObjectURL(url);
            }
        };
        const timer = setTimeout(() => finish(false), 15000);
        track.onload = () => finish(true);
        track.onerror = () => finish(false);
        track.kind = 'subtitles';
        track.src = url;
        video.appendChild(track);
        track.track.mode = 'hidden';
    }
}

function convertCueToDOMTree(view, text) {
    const node = view.document.createElement('span');
    node.appendChild(new view.VTTCue(0, 1, text).getCueAsHTML());
    return node;
}

module.exports = { WebVTT: { Parser, StringDecoder: () => undefined, convertCueToDOMTree } };
