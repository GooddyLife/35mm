<p align="center">
  <img src="docs/showcase/35mm.svg" width="100%" alt="35mm">
</p>

<div align="center">

[Português BR](README.md) · [Português PT](README.pt-PT.md) · [English](README.en.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Italiano](README.it.md)

<h2>Stremio em modo cinema</h2>

Interface gratuita e independente para Windows x64. Requer o Stremio oficial instalado.

**35mm 1.3.0** · Seus addons na ordem do Stremio. Você escolhe a fonte.

<p>
  <a href="https://github.com/GooddyLife/35mm/releases/latest/download/35mm-Setup.exe"><img src="docs/showcase/download.svg" width="325" alt="Baixar 35mm para Windows x64 — instalador .exe"></a>
  <a href="https://github.com/GooddyLife/35mm/releases/download/v1.3.0/35mm-51s-vertical.mp4"><img src="docs/showcase/reel.svg" width="325" alt="35mm em 51 segundos · MP4 · PT-BR"></a>
</p>

[ZIP portátil](https://github.com/GooddyLife/35mm/releases/latest/download/35mm-win-x64.zip) · [SHA-256](https://github.com/GooddyLife/35mm/releases/latest) · [Legendas em PT-BR](https://github.com/GooddyLife/35mm/releases/download/v1.3.0/35mm-51s-vertical.srt)

[Code signing policy](CODE_SIGNING.md) · [Política de privacidade](PRIVACY.md)

</div>

![Tela inicial do 35mm com Wildwood em destaque e a lista numerada de filmes populares](docs/showcase/home.jpg)

<p align="center"><strong>Curtiu o 35mm?</strong> Deixe uma <strong>★ Star</strong> no topo do repositório pra ajudar mais gente a descobrir o projeto.</p>

## O que cabe na sua noite?

**Tem duas horas?** Na primeira fileira de filmes, clique em **Surpreenda-me** e escolha **Até 120 min**. O 35mm sorteia um título que você ainda não viu. Também dá para limitar a sessão a 90 minutos.

**Quer ver as opções?** Passe o mouse sobre a capa para abrir uma prévia. Nos detalhes, confira sinopse, elenco e trailer. Em **Onde assistir**, cada addon do perfil ativo mostra suas fontes na sequência original. Escolha uma fonte autorizada para reproduzir.

![Onde assistir no 35mm 1.3.0 com dados de demonstração](docs/showcase/detalhes.jpg)

*A imagem dos detalhes usa fontes fictícias. A tela inicial e o vídeo de 51 segundos foram gravados antes desta atualização e podem mostrar opções que mudaram.*

## Sua primeira sessão

1. **Instale o [Stremio oficial para Windows](https://www.stremio.com/downloads)** e feche-o, inclusive na bandeja do sistema.
2. **[Baixe o instalador do 35mm](https://github.com/GooddyLife/35mm/releases/latest/download/35mm-Setup.exe)** e confira o SHA-256 antes de abrir. Na instalação, escolha se deseja receber atualizações automáticas.
3. **Abra o atalho 35mm.** Escolha o idioma e faça o tour. Na etapa **Escolha uma fonte**, clique em **Reproduzir** para testar o player com um vídeo local de 12 segundos.

> [!IMPORTANT]
> O instalador e os executáveis ainda não têm assinatura digital. Baixe somente da [página de versões deste repositório](https://github.com/GooddyLife/35mm/releases/latest). No PowerShell, na pasta do download, execute `Get-FileHash .\35mm-Setup.exe -Algorithm SHA256` e compare o resultado com `35mm-Setup.exe.sha256` da mesma versão.

<details>
<summary><strong>Tour, idiomas e addons</strong></summary>

O guia tem seis etapas, da busca à reprodução. Ele mostra a biblioteca, o painel **35**, os idiomas, os detalhes do título e a escolha da fonte. Use **A+** para ampliar o texto. O tour está disponível em português do Brasil e de Portugal, inglês, espanhol, francês, alemão e italiano. **Esc** ou **Continuar depois** guardam sua etapa. **Pular tour** dispensa o convite. Para retomar ou recomeçar, abra **35 → Começar**.

A tela **Addons** é só para consulta. Ela mostra o que já está instalado no perfil ativo, incluindo os itens padrão do Stremio. Para fazer alterações, use o Stremio oficial. O 35mm não oferece loja, recomendações de addons ou Smart Play. Os dados que o addon escreve na descrição podem aparecer, mas o 35mm não classifica nem destaca resultados por seeds.

Nos detalhes, escolha um episódio se necessário e selecione uma fonte autorizada. **Espaço** pausa o vídeo e as setas avançam ou voltam.

</details>

<details>
<summary><strong>Preferências, áudio e legendas</strong></summary>

Abra o **35** ao lado da busca para escolher os idiomas de áudio e legenda, ajustar a prioridade da home ou desativar a abertura. O **Diagnóstico** mostra a conexão, o servidor e os addons do perfil. O **Backup** salva apenas as preferências locais de idioma, país, home e escala. Ao importar um backup antigo, a versão 1.3.0 ignora listas de addons e regras de prioridade de fontes.

![Painel de preferências do 35mm](docs/showcase/preferencias.jpg)

</details>

<details>
<summary><strong>Como atualizar ou usar a versão portátil</strong></summary>

Com as atualizações ativadas, o atalho consulta a versão estável mais recente no GitHub quando o Stremio está fechado. Após uma atualização, deixe a janela aberta por pelo menos 15 segundos para confirmar a nova versão. Para mudar sua preferência, execute o instalador novamente.

Se você tem o Horizonte com atualizações automáticas ativadas, feche o Stremio, inclusive na bandeja, e abra o atalho antigo. Ele passa a se chamar **35mm**. O arquivo adicional `Stremio-Horizonte-win-x64.zip` atende aos instaladores antigos.

Se você usa a versão portátil, extraia o ZIP inteiro e abra `35mm.exe`. Mantenha a pasta `stremio-cinema-web` ao lado dele. A versão portátil não se atualiza sozinha.

</details>

<details>
<summary><strong>Reprodução e legendas</strong></summary>

No Windows, o 35mm usa o mpv do Stremio oficial para reproduzir fontes compatíveis, inclusive HLS. O WebView2 processa as legendas WebVTT. Em um navegador avulso, HLS depende do suporte nativo do navegador. A disponibilidade de títulos, idiomas e fontes varia conforme os serviços e complementos configurados.

</details>

## Conteúdo e direitos de uso

**O download inclui a interface, o inicializador e a abertura do 35mm.** Filmes, séries, canais e assinaturas não vêm no pacote. Os resultados dependem dos serviços e addons configurados no Stremio. Uma capa no catálogo ou um link na tela não garante acesso ao título.

Use apenas fontes autorizadas na sua região. Confira a origem e as permissões de cada addon. Em redes P2P, seu dispositivo pode enviar partes do arquivo enquanto recebe outras. Use esse recurso somente se também puder compartilhar o material.

O 35mm é um fork comunitário do [Stremio Web](https://github.com/Stremio/stremio-web), sem vínculo ou endosso da Smart Code OOD, dos estúdios ou dos serviços exibidos. A GPL-2.0 cobre o código do projeto. Os direitos sobre marcas, cartazes e imagens de terceiros pertencem aos respectivos titulares. A demonstração vertical mostra a versão para Windows.

[Termos do Stremio](https://www.stremio.com/tos) · [Comunicar uma questão de direitos autorais](https://docs.github.com/en/site-policy/content-removal-policies/guide-to-submitting-a-dmca-takedown-notice) · [Código da versão 1.3.0](https://github.com/GooddyLife/35mm/tree/v1.3.0)

## A abertura

<p align="center">
  <a href="35mm/web/35mm.mp4"><img src="docs/showcase/intro.gif" width="640" alt="Trecho da abertura com o letreiro tridimensional 35mm surgindo entre estrelas"></a>
</p>

[Ver a abertura completa com som em MP4](https://github.com/GooddyLife/35mm/raw/refs/heads/main/35mm/web/35mm.mp4) · 12 segundos · Full HD

Pressione **Esc** para pular a abertura. Para rever, clique no logotipo do 35mm na tela inicial.

## Para quem desenvolve

<details>
<summary><strong>Compilar no Windows e recriar a abertura</strong></summary>

Use Windows x64 com .NET Framework 4.x (csc.exe), Node.js 22 ou superior, pnpm 11 e o SDK .NET 8 ou superior. Execute os comandos na raiz do repositório.

```powershell
pnpm install --frozen-lockfile
./35mm/build.ps1
```

O script gera `build/35mm-win-x64.zip` e `build/35mm-setup/35mm-Setup.exe`. O launcher está em `35mm/launcher`, os recursos da interface em `35mm/web` e os scripts originais da abertura em `35mm/media-source`. Para compilar o aplicativo com a intro pronta, o MP4 em `35mm/web` já é suficiente.

A compilação verifica os módulos incluídos no player antes de gerar o pacote para Windows.

### Recriar os recursos visuais

Em `35mm/media-source`, use Python com Playwright (Chromium), Pillow, NumPy, scipy, moderngl, OpenGL 4.3 e FFmpeg com NVENC. Execute, em ordem, `python cinema-assets.py`, `python lettering.py`, `python score.py` e `python render.py movie`. Instale o Chromium do Playwright com `python -m playwright install chromium` antes de gerar a arte. A versão publicada já traz os recursos renderizados.

</details>

[Documentação do projeto original](README.upstream.md) · [GPL-2.0](LICENSE.md) · [Avisos e licenças de terceiros](NOTICES.md)

O Reels tem narração sintética gerada com ElevenLabs e legendas em português do Brasil disponíveis separadamente.
