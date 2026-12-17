<p align="center">
  <img src="docs/showcase/35mm.svg" width="100%" alt="35mm">
</p>

<div align="center">

[Português BR](README.md) · [Português PT](README.pt-PT.md) · [English](README.en.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Italiano](README.it.md)

<h2>Votre Stremio en mode cinéma.</h2>

Interface gratuite et indépendante pour Windows x64. Nécessite l’application officielle Stremio.

<p>
  <a href="https://github.com/GooddyLife/35mm/releases/latest/download/35mm-Setup.exe"><img src="docs/showcase/download-fr.svg" width="325" alt="Télécharger pour Windows"></a>
  <a href="https://github.com/GooddyLife/35mm/releases/download/v1.3.0/35mm-51s-vertical.mp4"><img src="docs/showcase/reel-fr.svg" width="325" alt="35mm en 51 secondes · MP4 · PT-BR"></a>
</p>

[ZIP portable](https://github.com/GooddyLife/35mm/releases/latest/download/35mm-win-x64.zip) · [Version et SHA-256](https://github.com/GooddyLife/35mm/releases/latest) · [Sous-titres · PT-BR](https://github.com/GooddyLife/35mm/releases/download/v1.3.0/35mm-51s-vertical.srt)

[Code signing policy](CODE_SIGNING.md) · [Privacy](PRIVACY.md)

</div>

![35mm · Wildwood](docs/showcase/home.jpg)

<p align="center"><strong>Vous aimez 35mm ?</strong> Cliquez sur <strong>★ Star</strong> en haut du dépôt pour soutenir le projet et le faire découvrir.</p>

**35mm 1.3.0** · Votre profil Stremio dans son ordre d’origine. Survolez une affiche pour un aperçu ou ouvrez la fiche pour voir la distribution et la bande-annonce.

## Du catalogue à la lecture

La liste en lecture seule affiche uniquement les extensions déjà installées sur le profil actif. Chaque extension conserve l’ordre de ses sources. Vous choisissez la source à lire. Gérez les extensions dans l’application officielle Stremio.

![35mm · 1.3.0](docs/showcase/detalhes.jpg)

*La fiche utilise des données de démonstration. La capture de l accueil et la vidéo verticale datent davant cette mise à jour. Certaines options ont changé.*

## Installation

1. Installez Stremio officiel et quittez-le depuis la zone de notification. [Stremio](https://www.stremio.com/downloads)
2. Lancez le programme et choisissez les mises à jour automatiques. Les exécutables ne sont pas signés. Vérifiez le SHA-256 de la version. [35mm-Setup.exe](https://github.com/GooddyLife/35mm/releases/latest/download/35mm-Setup.exe)
3. Ouvrez 35mm par le raccourci avec Stremio fermé. Attendez 15 secondes après une mise à jour. En mode portable, extrayez le ZIP entier, gardez stremio-cinema-web à côté de 35mm.exe et mettez à jour manuellement.

Windows x64 · Stremio · mpv (HLS) · WebView2 (WebVTT)

## Visite guidée

Les six étapes présentent la recherche, la bibliothèque, le panneau 35, l’audio et les sous-titres, la fiche et le choix de la source. Utilisez **A+** pour agrandir le texte. La sauvegarde ne contient que les préférences.

Lancez l’intro locale sans extension. Espace met en pause, les flèches permettent de naviguer. Passez la visite ou quittez avec Échap. Reprenez ou recommencez via 35. Vous pouvez aussi désactiver l’intro et exporter vos préférences.

<details>
<summary>Voir les préférences</summary>

![35mm · Voir les préférences](docs/showcase/preferencias.jpg)

</details>

## Contenus et autorisations

35mm est un projet indépendant issu de [Stremio Web](https://github.com/Stremio/stremio-web). Il ne fournit ni films, ni séries, ni chaînes, ni abonnements. La disponibilité dépend de vos services, extensions et pays. Utilisez uniquement des sources autorisées. La lecture en P2P peut transmettre des parties du fichier. Vérifiez que vous pouvez le partager.

35mm n’est affilié ni à Smart Code OOD, ni aux studios ou services présentés. La GPL-2.0 couvre le code. Les marques et images appartiennent à leurs titulaires. La vidéo verticale montre la version Windows.

[Conditions de Stremio](https://www.stremio.com/tos) · [Signaler une atteinte au droit d’auteur](https://docs.github.com/en/site-policy/content-removal-policies/guide-to-submitting-a-dmca-takedown-notice) · [Code de la version 1.3.0](https://github.com/GooddyLife/35mm/tree/v1.3.0)

## Intro complète avec son

[![35mm · 12 s](docs/showcase/intro.gif)](https://github.com/GooddyLife/35mm/raw/refs/heads/main/35mm/web/35mm.mp4)

[Intro complète avec son · MP4 · 1080p](https://github.com/GooddyLife/35mm/raw/refs/heads/main/35mm/web/35mm.mp4)

<details>
<summary>Compilation et rendu de l’intro</summary>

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

[Stremio Web](README.upstream.md) · [GPL-2.0](LICENSE.md) · [Licences](NOTICES.md)
