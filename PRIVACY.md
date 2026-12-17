# 35mm · Política de privacidade

Windows · 17 de dezembro de 2026 · [Privacy policy in English](#english)

O 35mm é uma interface independente mantida por [GooddyLife](https://github.com/GooddyLife). O backend de contas e sincronização é do Stremio. O 35mm não opera um backend próprio de contas, catálogos ou reprodução. A Smart Code OOD é a empresa do Stremio. O projeto 35mm não é afiliado a ela nem fala em seu nome.

## Quem recebe os dados

| Destino | Quando e para quê |
| --- | --- |
| Seu computador | O inicializador abre a interface em um endereço local de loopback na porta 11470. O vídeo do guia fica no pacote. O instalador grava arquivos, atalho, versão e escolha de atualização. Em caso de falha, o atualizador pode registrar data e tipo de erro em um arquivo local. |
| [Stremio](https://www.stremio.com/privacy) | Mantém a conta, autenticação e sincronização. Pode receber dados técnicos de conexão e dispositivo. O modo convidado não impede requisições diretas a terceiros. |
| Addons, serviços de imagens e provedores de mídia | Podem receber o IP, a pesquisa ou o identificador do título e pedidos de metadados, legendas ou reprodução. Cada operador tem suas próprias práticas. |
| [GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) | Hospeda o código, downloads e consulta opcional de versões. Informações publicadas em issues são públicas. |
| [TV Brasil](https://tvbrasil.ebc.com.br/) | O componente local pode consultar a programação quando recebe um pedido de grade brasileira. |

## Controles e retenção

Na versão pública 1.3.0, a interface encaminha eventos de navegação, compartilhamento e reprodução ao núcleo do Stremio. A candidata 1.3.1 desativa esse encaminhamento na interface. Serviços e aplicativos externos continuam sujeitos a suas próprias políticas.

Ao abrir o 35mm, o Stremio e os addons do perfil podem consultar catálogos, metadados e imagens. Esses serviços recebem o endereço IP e os dados necessários para responder, como identificadores de títulos e termos de busca. Entrar na conta pode sincronizar histórico, biblioteca e configurações. Em redes P2P, outros participantes podem ver o IP e receber partes do arquivo. Consulte a [política do Stremio](https://www.stremio.com/privacy) e as políticas de cada addon. O Stremio oficial é instalado e administrado separadamente.

O painel guarda preferências e progresso do guia no armazenamento local do navegador integrado. A exportação de preferências gera um arquivo no local escolhido. O inicializador serve a interface localmente. A consulta da grade brasileira, quando solicitada, usa o site da TV Brasil. O 35mm não controla a retenção de dados por serviços externos.

Se você ativar atualizações, o inicializador consulta o GitHub ao abrir pelo atalho com o Stremio fechado. O GitHub recebe o IP, a versão e os pedidos de download. [Política do GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). Recuse essa opção no instalador ou execute-o novamente para desativar. A versão portátil é atualizada manualmente.

As preferências locais podem permanecer até a remoção dos dados do site no navegador integrado. Para pedidos relacionados à conta, use o [suporte do Stremio](https://stremio.zendesk.com/). Para dúvidas sobre a interface, procure [GooddyLife](https://github.com/GooddyLife). Nunca publique senhas, chaves, URLs privadas de addons ou dados pessoais em issues.

## Desinstalação

Feche o 35mm e o Stremio. Confira o destino do atalho 35mm nas propriedades. Remova o atalho e apenas a pasta exclusiva dessa instalação em `%LOCALAPPDATA%\Programs\35mm` ou, em instalações antigas, `%LOCALAPPDATA%\Programs\Horizonte`. Se compartilhar a pasta com outra versão que deseja manter, preserve a pasta. Para a edição portátil, remova apenas a pasta extraída. Isso preserva o Stremio, sua conta, arquivos exportados e dados do navegador.

## English

35mm is an independent interface maintained by [GooddyLife](https://github.com/GooddyLife). Stremio runs the account and synchronization backend. 35mm has no separate account, catalog or streaming backend and is unaffiliated with Smart Code OOD. Its local launcher serves the interface on loopback port 11470 and may request schedule data from TV Brasil. The updater may log error types and timestamps locally. Version 1.3.0 forwards navigation, sharing and playback events to the Stremio core. Local data can persist until cleared. Direct account requests to [Stremio support](https://stremio.zendesk.com/). Keep private information out of public issues.

The Windows 1.3.1 candidate disables the forwarding of UI analytics events to the Stremio core. On startup, Stremio and active add-ons can receive your IP and catalog requests. Search and playback may send queries and title IDs. Signing in may sync account data. P2P exposes your IP to peers and can share file segments. Check the linked policies and your providers. Local preferences and guide progress use browser storage. Optional updates send your IP and installed version to GitHub. Decline in setup or rerun setup to disable. Portable updates are manual.

To uninstall, close both apps and check the shortcut target. Remove the shortcut and only the dedicated 35mm installation folder listed above. Keep shared folders, the official Stremio installation and any versions you want to retain. Portable users can remove the extracted folder. Account data, browser storage and exported files remain.

