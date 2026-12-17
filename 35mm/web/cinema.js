(() => {
    'use strict';
    const home = () => ['', '#', '#/'].includes(location.hash);
    const atPlayer = () => location.hash.startsWith('#/player/');
    const mutedKey = 'cinema.opening.muted';
    const soundOn = window.HzText('Ativar som');
    const soundOff = window.HzText('Silenciar');
    const skip = window.HzText('Pular abertura');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const startup = document.getElementById('film35-startup');
    if (startup) {
        const ready = new MutationObserver(() => {
            if (document.querySelector('#app nav')) {
                ready.disconnect();
                startup.remove();
            }
        });
        ready.observe(document.body, { childList: true, subtree: true });
        setTimeout(() => {
            ready.disconnect();
            startup.remove();
        }, 12000);
    }
    function launch() {
        if (atPlayer() || document.getElementById('cinema-opening')) return;
        const dialog = document.createElement('dialog');
        dialog.id = 'cinema-opening';
        dialog.setAttribute('aria-label', '35mm');
        dialog.innerHTML = `
          <video playsinline disablepictureinpicture preload="auto"></video>
          <div class="cx-opening-wait" role="status" aria-label="${window.HzText('Preparando a abertura')}" ><img src="35mm.svg" alt="35mm"></div>
          <div class="cx-controls">
            <button type="button" class="cx-volume">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M11 4 5.8 9H2v6h3.8l5.2 5z"/>
                <path class="cx-loud" d="M15 8q4 4 0 8M18.5 4.5q7 7.5 0 15"/>
                <path class="cx-silent" d="m16 9 6 6m0-6-6 6"/>
              </svg>
            </button>
            <button type="button" class="cx-skip">${skip}
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 4v16l12-8zm13 0h2v16h-2z"/></svg>
            </button>
          </div>`;
        const video = dialog.querySelector('video');
        const volume = dialog.querySelector('.cx-volume');
        const finish = dialog.querySelector('.cx-skip');
        const controller = new AbortController();
        const signal = controller.signal;
        let objectURL, timeout, idle, fade;
        video.volume = .78;
        try { video.muted = localStorage.getItem(mutedKey) === 'yes'; } catch {}
        function reflectVolume() {
            volume.title = video.muted ? soundOn : soundOff;
            volume.setAttribute('aria-label', volume.title);
            dialog.classList.toggle('muted', video.muted);
        }
        function toggleSound() {
            video.muted = !video.muted;
            reflectVolume();
            try { localStorage.setItem(mutedKey, video.muted ? 'yes' : 'no'); } catch {}
        }
        function dismiss() {
            if (signal.aborted) return;
            controller.abort();
            clearTimeout(timeout);
            clearTimeout(idle);
            cancelAnimationFrame(fade);
            video.pause();
            video.removeAttribute('src');
            video.load();
            if (objectURL) URL.revokeObjectURL(objectURL);
            dialog.close();
            dialog.remove();
            performance.mark('cinema-end');
        }
        function endFade() {
            if (video.currentTime > 11.28) {
                dialog.style.opacity = Math.max(0, (12 - video.currentTime) / .72);
            }
            fade = requestAnimationFrame(endFade);
        }
        function controls() {
            dialog.classList.remove('idle');
            clearTimeout(idle);
            idle = setTimeout(() => dialog.classList.add('idle'), 1800);
        }
        window.addEventListener('hashchange', () => { if (!home()) dismiss(); }, { signal });
        window.addEventListener('keydown', e => {
            if (e.altKey || e.ctrlKey || e.metaKey) return;
            if (e.key === 'Tab') {
                controls();
                clearTimeout(idle);
                return;
            }
            if ([' ', 'Enter', 'Escape', 'm', 'M'].includes(e.key)) {
                e.preventDefault();
                e.stopImmediatePropagation();
                if (e.key.toLowerCase() === 'm' ||
                    (e.key !== 'Escape' && document.activeElement === volume && volume.matches(':focus-visible'))) {
                    controls();
                    toggleSound();
                } else dismiss();
            }
        }, { signal, capture: true });
        volume.onclick = toggleSound;
        finish.onclick = dismiss;
        video.onclick = dismiss;
        dialog.oncancel = dismiss;
        dialog.onpointermove = controls;
        video.onended = dismiss;
        video.onerror = dismiss;
        video.onplaying = () => {
            dialog.classList.add('playing');
            performance.mark('cinema-playing');
            clearTimeout(timeout);
            timeout = setTimeout(dismiss, (12 - video.currentTime) * 1000 + 1300);
            cancelAnimationFrame(fade);
            endFade();
        };
        reflectVolume();
        document.body.appendChild(dialog);
        dialog.showModal();
        finish.focus({ preventScroll: true });
        controls();
        timeout = setTimeout(dismiss, 4500);
        // Load from the local server into a typed blob, including with earlier launchers.
        fetch('35mm.mp4', {signal}).then(async response => {
            if (!response.ok) throw new Error('Missing opening');
            const bytes = await response.arrayBuffer();
            if (signal.aborted) return;
            objectURL = URL.createObjectURL(new Blob([bytes], {type: 'video/mp4'}));
            video.src = objectURL;
            try { await video.play(); }
            catch (error) {
                if (signal.aborted || error.name !== 'NotAllowedError') throw error;
                video.muted = true;
                reflectVolume();
                await video.play();
            }
        }).catch(dismiss);
    }
    window.addEventListener('cinema-replay', launch);
    if (home() && !reduced.matches && localStorage.getItem('hz.intro')!=='off') launch();
})();
/* Modified by Horizonte contributors, 2026-12-17. See NOTICES.md. */
