<p align="center">
  <img src="docs/showcase/35mm.svg" width="100%" alt="35mm">
</p>

<div align="center">

[Português BR](README.md) · [Português PT](README.pt-PT.md) · [English](README.en.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Italiano](README.it.md)

<h2>Your Stremio, in cinema mode.</h2>

A free, independent interface for Windows x64. Requires the official Stremio app.

<p>
  <a href="https://github.com/GooddyLife/35mm/releases/latest/download/35mm-Setup.exe"><img src="docs/showcase/download-en.svg" width="325" alt="Download for Windows"></a>
  <a href="https://github.com/GooddyLife/35mm/releases/download/v1.3.0/35mm-51s-vertical.mp4"><img src="docs/showcase/reel-en.svg" width="325" alt="35mm in 51 seconds · MP4 · PT-BR"></a>
</p>

[Portable ZIP](https://github.com/GooddyLife/35mm/releases/latest/download/35mm-win-x64.zip) · [Release and SHA-256](https://github.com/GooddyLife/35mm/releases/latest) · [Subtitles · PT-BR](https://github.com/GooddyLife/35mm/releases/download/v1.3.0/35mm-51s-vertical.srt)

[Code signing policy](CODE_SIGNING.md) · [Privacy](PRIVACY.md)

</div>

![35mm · Wildwood](docs/showcase/home.jpg)

<p align="center"><strong>Enjoying 35mm?</strong> Click <strong>★ Star</strong> at the top of the repository to support the project and help others discover it.</p>

**35mm 1.3.0** · Your Stremio profile, in its original order. Hover over a cover for a preview or open the details to see the cast and trailer.

## From the catalog to playback

Only add-ons already installed in the active profile appear. The list is read-only. Each add-on keeps its own source order. You choose what to play. Manage add-ons in the official Stremio app.

![35mm · 1.3.0](docs/showcase/detalhes.jpg)

*The details screen uses sample data. The home screen and vertical demo were captured before this update and may show options that have changed.*

## Installation

1. Install official Stremio and quit it from the system tray. [Stremio](https://www.stremio.com/downloads)
2. Run the installer and choose whether to enable automatic updates. Executables are unsigned. Verify the release SHA-256. [35mm-Setup.exe](https://github.com/GooddyLife/35mm/releases/latest/download/35mm-Setup.exe)
3. Launch 35mm from its shortcut with Stremio closed. After updating, leave it open for 15 seconds. For portable use, extract the entire ZIP, keep stremio-cinema-web beside 35mm.exe and update manually.

Windows x64 · Stremio · mpv (HLS) · WebView2 (WebVTT)

## Guided tour

The six-step guide covers search, your library, the 35 panel, audio and subtitles, title details and source selection. Use **A+** for larger text. Backups contain preferences only.

Play the local intro without add-ons. Space pauses and the arrow keys seek. Skip the tour, leave with Esc and resume or restart from 35. You can also disable the intro and export preferences there.

<details>
<summary>View preferences</summary>

![35mm · View preferences](docs/showcase/preferencias.jpg)

</details>

## Content and permissions

35mm is an independent fork of [Stremio Web](https://github.com/Stremio/stremio-web). It includes no movies, series, channels or subscriptions. Availability depends on your add-ons, region and services. Use only authorized sources. P2P playback can upload parts of a file. Make sure you have permission to share it.

35mm is unaffiliated with Smart Code OOD, studios and the services shown. GPL-2.0 applies to the project code. Third-party artwork and trademarks remain with their respective owners. The vertical demo shows the Windows version.

[Stremio terms](https://www.stremio.com/tos) · [Report a copyright concern](https://docs.github.com/en/site-policy/content-removal-policies/guide-to-submitting-a-dmca-takedown-notice) · [Source for 1.3.0](https://github.com/GooddyLife/35mm/tree/v1.3.0)

## Full intro with sound

[![35mm · 12 s](docs/showcase/intro.gif)](https://github.com/GooddyLife/35mm/raw/refs/heads/main/35mm/web/35mm.mp4)

[Full intro with sound · MP4 · 1080p](https://github.com/GooddyLife/35mm/raw/refs/heads/main/35mm/web/35mm.mp4)

<details>
<summary>Build and render the intro</summary>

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

[Stremio Web](README.upstream.md) · [GPL-2.0](LICENSE.md) · [Licenses](NOTICES.md)
