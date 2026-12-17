<p align="center">
  <img src="docs/showcase/35mm.svg" width="100%" alt="35mm">
</p>

<div align="center">

[Português BR](README.md) · [Português PT](README.pt-PT.md) · [English](README.en.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Italiano](README.it.md)

<h2>O seu Stremio em modo cinema.</h2>

Uma interface gratuita e independente para Windows x64. Requer a aplicação oficial do Stremio.

<p>
  <a href="https://github.com/GooddyLife/35mm/releases/latest/download/35mm-Setup.exe"><img src="docs/showcase/download-pt-PT.svg" width="325" alt="Transferir para Windows"></a>
  <a href="https://github.com/GooddyLife/35mm/releases/download/v1.3.0/35mm-51s-vertical.mp4"><img src="docs/showcase/reel-pt-PT.svg" width="325" alt="35mm em 51 segundos · MP4 · PT-BR"></a>
</p>

[ZIP portátil](https://github.com/GooddyLife/35mm/releases/latest/download/35mm-win-x64.zip) · [Versão e SHA-256](https://github.com/GooddyLife/35mm/releases/latest) · [Legendas · PT-BR](https://github.com/GooddyLife/35mm/releases/download/v1.3.0/35mm-51s-vertical.srt)

[Code signing policy](CODE_SIGNING.md) · [Privacy](PRIVACY.md)

</div>

![35mm · Wildwood](docs/showcase/home.jpg)

<p align="center"><strong>Gosta do 35mm?</strong> Clique em <strong>★ Star</strong> no topo do repositório para apoiar o projeto e ajudar outras pessoas a descobri-lo.</p>

**35mm 1.3.0** · O seu perfil do Stremio pela ordem original. Passe o rato sobre uma capa para ver uma prévia ou abra os detalhes para consultar o elenco e o trailer.

## Do catálogo ao primeiro vídeo

A lista mostra apenas os addons já instalados no perfil ativo e serve apenas para consulta. Cada addon mantém a ordem das suas fontes. Escolha o que pretende reproduzir. Faça a gestão dos addons no Stremio oficial.

![35mm · 1.3.0](docs/showcase/detalhes.jpg)

*Os detalhes usam dados de exemplo. O ecrã inicial e o vídeo vertical foram gravados antes desta atualização e podem mostrar opções que mudaram.*

## Instalação

1. Instale o Stremio oficial e feche-o na área de notificação. [Stremio](https://www.stremio.com/downloads)
2. Execute o instalador e escolha se pretende atualizações automáticas. Os executáveis não têm assinatura digital. Verifique o SHA-256 da versão. [35mm-Setup.exe](https://github.com/GooddyLife/35mm/releases/latest/download/35mm-Setup.exe)
3. Abra 35mm pelo atalho com o Stremio fechado. Aguarde 15 segundos após atualizar. No modo portátil, extraia todo o ZIP, mantenha a pasta stremio-cinema-web junto ao 35mm.exe e atualize manualmente.

Windows x64 · Stremio · mpv (HLS) · WebView2 (WebVTT)

## Visita guiada

Os seis passos abrangem a pesquisa, a biblioteca, o painel 35, o áudio e as legendas, os detalhes e a escolha da fonte. Use **A+** para aumentar o texto. A cópia de segurança guarda apenas as preferências.

Reproduza a introdução local sem addons. Use Espaço para pausar e as setas para avançar. Pode saltar a visita, sair com Esc e retomar ou repetir no 35. Em 35 pode ainda desativar a introdução e exportar as preferências.

<details>
<summary>Ver preferências</summary>

![35mm · Ver preferências](docs/showcase/preferencias.jpg)

</details>

## Conteúdos e permissões

O 35mm é um projeto independente baseado no [Stremio Web](https://github.com/Stremio/stremio-web). Não inclui filmes, séries, canais ou subscrições. A disponibilidade depende dos serviços, dos addons e da região. Utilize apenas fontes autorizadas. A reprodução P2P pode enviar partes do ficheiro a terceiros. Confirme que o pode partilhar.

Não existe afiliação com a Smart Code OOD, os estúdios ou os serviços apresentados. A GPL-2.0 aplica-se ao código. As marcas e imagens pertencem aos respetivos titulares. O vídeo vertical mostra a versão para Windows.

[Termos do Stremio](https://www.stremio.com/tos) · [Comunicar uma questão de direitos de autor](https://docs.github.com/en/site-policy/content-removal-policies/guide-to-submitting-a-dmca-takedown-notice) · [Código da versão 1.3.0](https://github.com/GooddyLife/35mm/tree/v1.3.0)

## Introdução com som

[![35mm · 12 s](docs/showcase/intro.gif)](https://github.com/GooddyLife/35mm/raw/refs/heads/main/35mm/web/35mm.mp4)

[Introdução com som · MP4 · 1080p](https://github.com/GooddyLife/35mm/raw/refs/heads/main/35mm/web/35mm.mp4)

<details>
<summary>Compilar e recriar a introdução</summary>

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

[Stremio Web](README.upstream.md) · [GPL-2.0](LICENSE.md) · [Licenças](NOTICES.md)
