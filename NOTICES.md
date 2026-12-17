# 35mm 1.3.0 · 17 de dezembro de 2026

Interface independente para uso com o Stremio. Sem vínculo ou endosso de Smart Code OOD, Netflix ou outros provedores. Marcas e conteúdos de terceiros pertencem aos respectivos titulares. O aplicativo oficial é instalado separadamente.

## Código e alterações

Stremio Web 6.2.0 © 2017–2026 Smart Code OOD, GPL-2.0. Consulte LICENSE.md.
Os colaboradores do 35mm (anteriormente Horizonte) modificaram a navegação, catálogos, cartões, detalhes, funções de reprodução, temas, manifesto, ícones, telas de abertura, empacotamento e testes. Adicionaram o tour interativo, traduções, o painel, o inicializador, o instalador e a atualização opcional. As alterações do projeto são distribuídas sob a GPL-2.0, sem garantia, inclusive de adequação a um propósito específico.

A versão 1.3.0 limita as fontes aos addons do perfil ativo, preserva a ordem original, remove a loja e a classificação de fontes e atualiza o guia acessível, os backups e as traduções.

- Código correspondente e scripts de compilação: https://github.com/GooddyLife/35mm/tree/v1.3.0
- Origem: https://github.com/Stremio/stremio-web
- Base do Stremio Web 6.2.0 · https://github.com/Stremio/stremio-web/tree/a3ce992e32a6317be6e6cfb4269fe4dc108016b6
- Arte, lettering, renderização e síntese de áudio da abertura: 35mm/media-source.

### Registro complementar de alterações de 17 de dezembro de 2026

Os colaboradores do Horizonte e do 35mm fizeram as seguintes alterações no Stremio Web. Os avisos originais de autoria permanecem nos arquivos de código.

- `src/components/MetaItem/MetaItem.js` passou a tratar o ponteiro e a filtrar propriedades do DOM localmente.
- `src/routes/Board/Spotlight/Pager.tsx` e `Spotlight.tsx` passaram a usar miniaturas para navegar pelos destaques.
- `package.json` e `pnpm-lock.yaml` foram atualizados para remover as dependências diretas de `@stremio/themes`, `filter-invalid-dom-props` e `react-aria`. O `.gitignore` passou a excluir saídas de compilação e renderização.
- `manifest.json`, `assets/favicons/favicon.ico` e os ícones modificados em `assets/images` adotaram a identidade visual do projeto. A documentação da comunidade substituiu o README principal. Consulte o [README original](README.upstream.md).

O vídeo vertical de 51 segundos e suas legendas são materiais de apresentação publicados separadamente dos pacotes Windows. As telas ilustram o uso do aplicativo com dados de serviços externos. A licença do código não concede direitos sobre as artes, marcas ou conteúdos desses serviços. A locução sintética em português foi gerada com ElevenLabs.

## Distribuição Windows

O ZIP 35mm-win-x64.zip é o pacote portátil. O pacote Stremio-Horizonte-win-x64.zip inclui encaminhadores compilados a partir de 35mm/Legacy.cs e uma cópia da abertura com o nome anterior para os atualizadores legados. O aplicativo e os recursos são os mesmos.

## Terceiros

A pasta notices reúne avisos e textos de licença. No repositório fica em 35mm/notices.
Web.txt reúne metadados e avisos das dependências de produção do pnpm, inclusive ferramentas e módulos que podem não compor o binário. thirty-two tem aviso MIT no arquivo fonte.
O adaptador @stremio/stremio-video (MIT) utiliza o player do Stremio instalado separadamente. Na distribuição Windows, substituímos hls.js e vtt.js por módulos locais que usam as capacidades nativas do ambiente. O renderizador ASS alternativo usa o componente Canvas do adaptador. Os pacotes originais podem ser instalados pelo pnpm como dependências transitivas de desenvolvimento. Não são necessários no pacote Windows. O script 35mm/player/verify.cjs confere os módulos presentes nos mapas de código da compilação. Essa checagem tem escopo limitado às dependências indicadas.
Fontes preservadas do upstream: Plus Jakarta Sans (SIL OFL 1.1) e Twemoji Mozilla, subconjunto de bandeiras (Mozilla e Twitter, arte CC BY 4.0, https://creativecommons.org/licenses/by/4.0/). Consulte PlusJakartaSans.txt e Twemoji.md.
O runtime .NET está incluído nos executáveis autocontidos. Consulte DOTNET-LICENSE.txt e DOTNET-THIRD-PARTY.txt.
Os complementos e serviços externos têm termos próprios. O usuário é responsável por ter autorização para acessar os conteúdos que seleciona.
