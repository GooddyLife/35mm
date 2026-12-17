<p align="center">
  <img src="docs/showcase/35mm.svg" width="100%" alt="35mm">
</p>

<div align="center">

[Português BR](README.md) · [Português PT](README.pt-PT.md) · [English](README.en.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Italiano](README.it.md)

<h2>Tu Stremio en modo cine.</h2>

Interfaz gratuita e independiente para Windows x64. Requiere la aplicación oficial de Stremio.

<p>
  <a href="https://github.com/GooddyLife/35mm/releases/latest/download/35mm-Setup.exe"><img src="docs/showcase/download-es.svg" width="325" alt="Descargar para Windows"></a>
  <a href="https://github.com/GooddyLife/35mm/releases/download/v1.3.0/35mm-51s-vertical.mp4"><img src="docs/showcase/reel-es.svg" width="325" alt="35mm en 51 segundos · MP4 · PT-BR"></a>
</p>

[ZIP portátil](https://github.com/GooddyLife/35mm/releases/latest/download/35mm-win-x64.zip) · [Versión y SHA-256](https://github.com/GooddyLife/35mm/releases/latest) · [Subtítulos · PT-BR](https://github.com/GooddyLife/35mm/releases/download/v1.3.0/35mm-51s-vertical.srt)

[Code signing policy](CODE_SIGNING.md) · [Privacy](PRIVACY.md)

</div>

![35mm · Wildwood](docs/showcase/home.jpg)

<p align="center"><strong>¿Te gusta 35mm?</strong> Pulsa <strong>★ Star</strong> en la parte superior del repositorio para apoyar el proyecto y ayudar a que otros lo descubran.</p>

**35mm 1.3.0** · Tu perfil de Stremio en su orden original. Pasa el cursor sobre una portada para ver un avance o abre los detalles para consultar el reparto y el tráiler.

## Del catálogo al vídeo

La lista de solo lectura muestra únicamente los complementos ya instalados en el perfil activo. Cada complemento mantiene el orden de sus fuentes. Tú eliges qué reproducir. Gestiona los complementos en la aplicación oficial de Stremio.

![35mm · 1.3.0](docs/showcase/detalhes.jpg)

*Los detalles usan datos de ejemplo. La pantalla de inicio y el vídeo vertical se grabaron antes de esta actualización y pueden mostrar opciones que han cambiado.*

## Instalación

1. Instala Stremio oficial y ciérralo desde la bandeja del sistema. [Stremio](https://www.stremio.com/downloads)
2. Ejecuta el instalador y elige si deseas actualizaciones automáticas. Los ejecutables no están firmados. Verifica el SHA-256 de la versión. [35mm-Setup.exe](https://github.com/GooddyLife/35mm/releases/latest/download/35mm-Setup.exe)
3. Abre 35mm desde el acceso directo con Stremio cerrado. Espera 15 segundos tras actualizar. Para el modo portátil extrae todo el ZIP, mantén stremio-cinema-web junto a 35mm.exe y actualiza manualmente.

Windows x64 · Stremio · mpv (HLS) · WebView2 (WebVTT)

## Visita guiada

Los seis pasos cubren la búsqueda, la biblioteca, el panel 35, el audio y los subtítulos, los detalles y la selección de fuente. Pulsa **A+** para ampliar el texto. La copia de seguridad solo guarda preferencias.

Reproduce la intro local sin complementos. Espacio pausa y las flechas permiten avanzar. Puedes omitir la visita, salir con Esc y continuar o repetirla desde 35. Allí puedes desactivar la intro y exportar preferencias.

<details>
<summary>Ver preferencias</summary>

![35mm · Ver preferencias](docs/showcase/preferencias.jpg)

</details>

## Contenido y permisos

35mm es un proyecto independiente basado en [Stremio Web](https://github.com/Stremio/stremio-web). No incluye películas, series, canales ni suscripciones. La disponibilidad depende de tus servicios, complementos y región. Usa solo fuentes autorizadas. Al reproducir por P2P puedes enviar partes del archivo. Comprueba que tienes permiso para compartirlo.

35mm no está afiliado a Smart Code OOD, a los estudios ni a los servicios mostrados. La GPL-2.0 cubre el código. Las marcas e imágenes pertenecen a sus titulares. El vídeo vertical muestra la versión para Windows.

[Términos de Stremio](https://www.stremio.com/tos) · [Aviso de derechos de autor](https://docs.github.com/en/site-policy/content-removal-policies/guide-to-submitting-a-dmca-takedown-notice) · [Código de la versión 1.3.0](https://github.com/GooddyLife/35mm/tree/v1.3.0)

## Intro completa con audio

[![35mm · 12 s](docs/showcase/intro.gif)](https://github.com/GooddyLife/35mm/raw/refs/heads/main/35mm/web/35mm.mp4)

[Intro completa con audio · MP4 · 1080p](https://github.com/GooddyLife/35mm/raw/refs/heads/main/35mm/web/35mm.mp4)

<details>
<summary>Compilar y recrear la intro</summary>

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

[Stremio Web](README.upstream.md) · [GPL-2.0](LICENSE.md) · [Licencias](NOTICES.md)
