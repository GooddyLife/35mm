<p align="center">
  <img src="docs/showcase/35mm.svg" width="100%" alt="35mm">
</p>

<div align="center">

[Português BR](README.md) · [Português PT](README.pt-PT.md) · [English](README.en.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Italiano](README.it.md)

<h2>Dein Stremio im Kinomodus.</h2>

Eine kostenlose, unabhängige Oberfläche für Windows x64. Erfordert die offizielle Stremio-App.

<p>
  <a href="https://github.com/GooddyLife/35mm/releases/latest/download/35mm-Setup.exe"><img src="docs/showcase/download-de.svg" width="325" alt="Für Windows herunterladen"></a>
  <a href="https://github.com/GooddyLife/35mm/releases/download/v1.3.0/35mm-51s-vertical.mp4"><img src="docs/showcase/reel-de.svg" width="325" alt="35mm in 51 Sekunden · MP4 · PT-BR"></a>
</p>

[Portable ZIP-Datei](https://github.com/GooddyLife/35mm/releases/latest/download/35mm-win-x64.zip) · [Version und SHA-256](https://github.com/GooddyLife/35mm/releases/latest) · [Untertitel · PT-BR](https://github.com/GooddyLife/35mm/releases/download/v1.3.0/35mm-51s-vertical.srt)

[Code signing policy](CODE_SIGNING.md) · [Privacy](PRIVACY.md)

</div>

![35mm · Wildwood](docs/showcase/home.jpg)

<p align="center"><strong>Dir gefällt 35mm?</strong> Klicke oben im Repository auf <strong>★ Star</strong>, um das Projekt zu unterstützen und anderen die Suche zu erleichtern.</p>

**35mm 1.3.0** · Dein Stremio-Profil in der ursprünglichen Reihenfolge. Bewege den Mauszeiger über ein Cover für eine Vorschau oder öffne die Details für Besetzung und Trailer.

## Vom Katalog zur Wiedergabe

Die schreibgeschützte Liste zeigt nur die bereits im aktiven Profil installierten Add-ons. Die Reihenfolge der Quellen bleibt bei jedem Add-on erhalten. Du entscheidest, was du abspielst. Verwalte Add-ons in der offiziellen Stremio-App.

![35mm · 1.3.0](docs/showcase/detalhes.jpg)

*Die Detailansicht zeigt Beispieldaten. Die Aufnahmen der Startseite und das Hochformatvideo stammen aus der Zeit vor diesem Update. Einige Optionen haben sich geändert.*

## Installation

1. Installiere das offizielle Stremio und beende es auch im Infobereich. [Stremio](https://www.stremio.com/downloads)
2. Starte das Installationsprogramm und wähle automatische Updates nach Wunsch. Die Dateien sind nicht signiert. Prüfe die SHA-256-Prüfsumme. [35mm-Setup.exe](https://github.com/GooddyLife/35mm/releases/latest/download/35mm-Setup.exe)
3. Starte 35mm bei beendetem Stremio über die Verknüpfung. Warte nach Updates 15 Sekunden. Entpacke für die portable Version die gesamte ZIP-Datei, belasse stremio-cinema-web neben 35mm.exe und aktualisiere manuell.

Windows x64 · Stremio · mpv (HLS) · WebView2 (WebVTT)

## Geführte Tour

Die sechs Schritte führen durch Suche, Bibliothek, Menü 35, Ton und Untertitel, Details und Quellenauswahl. Mit **A+** vergrößerst du den Text. Das Backup enthält nur Einstellungen.

Spiele das lokale Intro ohne Add-ons ab. Die Leertaste pausiert, die Pfeiltasten spulen. Überspringe die Tour oder verlasse sie mit Esc. Über 35 kannst du sie fortsetzen, neu starten, das Intro deaktivieren oder Einstellungen exportieren.

<details>
<summary>Einstellungen anzeigen</summary>

![35mm · Einstellungen anzeigen](docs/showcase/preferencias.jpg)

</details>

## Inhalte und Nutzungsrechte

35mm ist ein unabhängiger Fork von [Stremio Web](https://github.com/Stremio/stremio-web). Filme, Serien, Sender und Abos sind nicht enthalten. Die Verfügbarkeit hängt von deinen Diensten, Add-ons und deiner Region ab. Verwende nur autorisierte Quellen. P2P kann während der Wiedergabe Daten hochladen. Prüfe, ob du die Datei teilen darfst.

35mm ist unabhängig von Smart Code OOD, den Studios und den gezeigten Diensten. Die GPL-2.0 gilt für den Code. Die Rechte an Marken und Bildern liegen bei den jeweiligen Inhabern. Das Hochformatvideo zeigt die Windows-Version.

[Stremio-Nutzungsbedingungen](https://www.stremio.com/tos) · [Urheberrechtsverletzung melden](https://docs.github.com/en/site-policy/content-removal-policies/guide-to-submitting-a-dmca-takedown-notice) · [Quellcode der Version 1.3.0](https://github.com/GooddyLife/35mm/tree/v1.3.0)

## Intro mit Ton

[![35mm · 12 s](docs/showcase/intro.gif)](https://github.com/GooddyLife/35mm/raw/refs/heads/main/35mm/web/35mm.mp4)

[Intro mit Ton · MP4 · 1080p](https://github.com/GooddyLife/35mm/raw/refs/heads/main/35mm/web/35mm.mp4)

<details>
<summary>Kompilieren und Intro rendern</summary>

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

[Stremio Web](README.upstream.md) · [GPL-2.0](LICENSE.md) · [Lizenzen](NOTICES.md)
