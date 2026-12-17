<p align="center">
  <img src="docs/showcase/35mm.svg" width="100%" alt="35mm">
</p>

<div align="center">

[Português BR](README.md) · [Português PT](README.pt-PT.md) · [English](README.en.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Italiano](README.it.md)

<h2>Il tuo Stremio in modalità cinema.</h2>

Interfaccia gratuita e indipendente per Windows x64. Richiede l’app ufficiale di Stremio.

<p>
  <a href="https://github.com/GooddyLife/35mm/releases/latest/download/35mm-Setup.exe"><img src="docs/showcase/download-it.svg" width="325" alt="Scarica per Windows"></a>
  <a href="https://github.com/GooddyLife/35mm/releases/download/v1.3.0/35mm-51s-vertical.mp4"><img src="docs/showcase/reel-it.svg" width="325" alt="35mm in 51 secondi · MP4 · PT-BR"></a>
</p>

[ZIP portatile](https://github.com/GooddyLife/35mm/releases/latest/download/35mm-win-x64.zip) · [Versione e SHA-256](https://github.com/GooddyLife/35mm/releases/latest) · [Sottotitoli · PT-BR](https://github.com/GooddyLife/35mm/releases/download/v1.3.0/35mm-51s-vertical.srt)

[Code signing policy](CODE_SIGNING.md) · [Privacy](PRIVACY.md)

</div>

![35mm · Wildwood](docs/showcase/home.jpg)

<p align="center"><strong>Ti piace 35mm?</strong> Fai clic su <strong>★ Star</strong> in alto nel repository per sostenere il progetto e farlo conoscere.</p>

**35mm 1.3.0** · Il tuo profilo Stremio nell’ordine originale. Passa il mouse su una copertina per vedere un’anteprima o apri i dettagli per consultare il cast e il trailer.

## Dal catalogo alla riproduzione

L’elenco in sola lettura mostra solo i componenti già installati nel profilo attivo. Ogni componente mantiene l’ordine delle proprie fonti. Scegli tu cosa riprodurre. Gestisci i componenti nell’app ufficiale di Stremio.

![35mm · 1.3.0](docs/showcase/detalhes.jpg)

*I dettagli usano dati di esempio. La schermata iniziale e il video verticale risalgono a prima di questo aggiornamento. Alcune opzioni sono cambiate.*

## Installazione

1. Installa Stremio ufficiale e chiudilo anche nell’area notifiche. [Stremio](https://www.stremio.com/downloads)
2. Avvia il programma di installazione e scegli gli aggiornamenti automatici. Gli eseguibili non sono firmati. Verifica lo SHA-256 della versione. [35mm-Setup.exe](https://github.com/GooddyLife/35mm/releases/latest/download/35mm-Setup.exe)
3. Apri 35mm dal collegamento con Stremio chiuso. Attendi 15 secondi dopo ogni aggiornamento. Per la versione portatile estrai lo ZIP completo, mantieni stremio-cinema-web accanto a 35mm.exe e aggiorna manualmente.

Windows x64 · Stremio · mpv (HLS) · WebView2 (WebVTT)

## Tour guidato

I sei passaggi illustrano ricerca, libreria, pannello 35, audio e sottotitoli, dettagli e scelta della fonte. Usa **A+** per ingrandire il testo. Il backup contiene solo le preferenze.

Riproduci l’intro locale senza componenti. Spazio mette in pausa, le frecce spostano la riproduzione. Salta il tour o esci con Esc. Da 35 puoi riprenderlo, ricominciare, disattivare l’intro ed esportare le preferenze.

<details>
<summary>Mostra preferenze</summary>

![35mm · Mostra preferenze](docs/showcase/preferencias.jpg)

</details>

## Contenuti e autorizzazioni

35mm è un progetto indipendente basato su [Stremio Web](https://github.com/Stremio/stremio-web). Non include film, serie, canali o abbonamenti. La disponibilità dipende dai servizi, dai componenti aggiuntivi e dal paese. Usa solo fonti autorizzate. La riproduzione P2P può inviare parti del file ad altri. Verifica di poterlo condividere.

35mm non è affiliato a Smart Code OOD, agli studi o ai servizi mostrati. La GPL-2.0 si applica al codice. Marchi e immagini appartengono ai rispettivi titolari. Il video verticale mostra la versione Windows.

[Termini di Stremio](https://www.stremio.com/tos) · [Segnalare una violazione del diritto d’autore](https://docs.github.com/en/site-policy/content-removal-policies/guide-to-submitting-a-dmca-takedown-notice) · [Codice della versione 1.3.0](https://github.com/GooddyLife/35mm/tree/v1.3.0)

## Intro completa con audio

[![35mm · 12 s](docs/showcase/intro.gif)](https://github.com/GooddyLife/35mm/raw/refs/heads/main/35mm/web/35mm.mp4)

[Intro completa con audio · MP4 · 1080p](https://github.com/GooddyLife/35mm/raw/refs/heads/main/35mm/web/35mm.mp4)

<details>
<summary>Compilare e ricreare l’intro</summary>

Windows x64 · .NET Framework 4.x · .NET SDK 8+ · Node.js 22+ · pnpm 11

```powershell
pnpm install --frozen-lockfile
./35mm/build.ps1
```

`build/35mm-setup/35mm-Setup.exe` · `build/35mm-win-x64.zip`

Python · Playwright (Chromium) · Pillow · NumPy · scipy · moderngl · OpenGL 4.3 · FFmpeg NVENC

```powershell
cd 35mm/media-source
python cinema-assets.py
python lettering.py
python score.py
python render.py movie
```

</details>

[Stremio Web](README.upstream.md) · [GPL-2.0](LICENSE.md) · [Licenze](NOTICES.md)
