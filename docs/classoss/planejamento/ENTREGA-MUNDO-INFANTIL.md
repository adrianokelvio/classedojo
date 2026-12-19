# Entrega da expansão infantil Classoss

18/10/2026. Escopo: experiência mobile educativa funcional com backend posterior. A [auditoria inicial](auditoria-infantil-2026-10-18.md), o [guia funcional](06-mundo-infantil-funcional.md) e a [revisão independente](revisao-mundo-infantil.md) preservam decisões, evidências e limites.

## Abrir o resultado

- [Meu dia](https://classoss-frontends-production.up.railway.app/mobile/ALU-008)
- [Escolher bichinho](https://classoss-frontends-production.up.railway.app/mobile/ALU-031)
- [Guarda-roupa](https://classoss-frontends-production.up.railway.app/mobile/ALU-024)
- [Seis brincadeiras](https://classoss-frontends-production.up.railway.app/mobile/JOG-001)
- [Pintura](https://classoss-frontends-production.up.railway.app/mobile/ALU-033)
- [Painel da escola](https://classoss-frontends-production.up.railway.app/)

## O que ficou funcional

| Antes | Depois |
| --- | --- |
| Ossi fixo, três objetos no cenário | Quatro companheiros, apelido opcional, quatro chapéus e três acessórios combináveis, opções sem itens e prévia confirmada/cancelada |
| Cantinho com troca imediata de cor | Três temas e três objetos decorativos com prévia e confirmação |
| Três jogos com nove desafios | Seis jogos, os três novos com dois níveis, leitura opcional, tentativas sem perda e snapshots de partidas interrompidas |
| Desenho com um único rascunho global | Traços SVG, borracha, desfazer/refazer e rascunhos por contexto livre/atividade |
| Sem páginas para colorir | Jardim, foguete e borboleta com preenchimento por toque, alternativa por botões, paleta e histórico de edição |
| Só a produção mais recente | Galeria de até 60 obras independentes, prévias reais, edição de pintura por ID e exclusão confirmada |
| Arte livre podia enviar a tarefa anterior | Arte livre vai para a galeria sem alterar a tarefa escolar; vínculo e rascunho de atividade são explícitos |
| Marcos ilustrativos | Mapa e adesivos ligados às ações locais, além de sentimento e pausa opcionais |
| Navegação própria | Expo Router com layout persistente, rotas profundas, hashes legados e confirmação antes de descartar trabalho/sair da área infantil |

Tudo funciona com estado fictício local. Nenhuma informação é enviada a uma escola, gateway ou backend.

## Verificações executadas

- **94 testes passaram em 12 arquivos**, incluindo domínio infantil, migração de rascunhos, restauração de estado, jogos e navegação.
- **Typecheck dos dois workspaces passou**.
- **Lint mobile/core passou sem avisos ou erros**. Lint web passou com dez avisos já documentados de hooks/Fast Refresh, sem erros.
- **Build Vite e exportação Expo Web passaram**. Bundle web principal aproximadamente 698 kB, 206 kB gzip; bundle Expo Web aproximadamente 1,64 MB. A divisão e a otimização dos assets podem ser refinadas com medições em aparelhos reais.
- **Bundle Android/Hermes exportado com sucesso**, 1.137 módulos na rodada de compilação. Esse check não é um APK instalado nem um teste físico.
- **Dependências Expo SDK54 conferidas**, sem incompatibilidades apontadas por `expo install --check`.
- **214/214 destinos mobile abertos por revisão independente em 390 px**: destino de URL, conteúdo e ausência de overflow horizontal nos critérios medidos. Não é uma varredura de todas as ações de cada tela.
- Quatro espécies e todos os chapéus exercitados; preview/cancelar/confirmar/remover, apelidos, troca de sala/objeto e recarga preservaram escolhas e galeria.
- Três jogos novos concluídos nos dois níveis, com erro, dica, pausa, saída, resultado e recompensa idempotente. Retomada de memória, contagem e sons depois de recarga foi confirmada.
- Pontes de Padrões chegou à rodada 2, saiu com confirmação, foi reaberto após recarga e retomou a rodada correta.
- Pintura em 360 px: toque real na região SVG, undo/redo/reset, duas obras independentes, editar mesmo ID, rascunho com título, cancelar/confirmar exclusão e limite de 60 obras sem apagar as antigas.
- Arte livre criada depois de selecionar tarefa foi salva como livre; a tarefa permaneceu “Posso começar”. Texto livre A e tarefa B foram retomados separadamente após recarga.
- Textos maiores foram medidos em pintura e jogos: título de 29 para 34,22 px no ateliê, com largura do documento ainda em 390 px. O contraste também usa o contexto infantil compartilhado.
- Revisão corrigiu crescimento do diário de partidas, preservação das cores anteriores, separação dos rascunhos, preferência de fontes e nó de texto vazio em campos nativos. Os achados foram reproduzidos antes da correção e retestados.

## Publicação

Workspace **Kelvio Rocha Project**, projeto `classoss`, serviço `classoss-frontends`. O primeiro deployment da expansão foi `e794f2ac-b250-4028-ad62-a9c8636a4706`, concluído em SUCCESS. O deployment final `0fc46ac2-7c6b-4f30-9b8f-6419bc8a2dca` também concluiu em **SUCCESS**. Health, HTML, rotas profundas, JS, CSS e os novos mascotes retornaram HTTP 200; o bundle Expo público é idêntico ao build local. A conferência no navegador confirmou as 214 rotas no painel, o Meu dia, a escolha de Lumi com Folhinha preservada após recarga e o início do jogo de memória sem erros de console. As respostas estão no [registro HTTP](../../../deployment/http-mundo-infantil.json).

O [registro Railway](../../../deployment/railway-project.json) identifica a versão ativa, os links e o resultado de HTTP. O [runbook](../../../deployment/README.md) descreve reprodução, atualização e recuperação. Nenhum domínio personalizado ou plano pago adicional foi contratado.

## Evidências visuais e scripts

![Guarda-roupa infantil](capturas/mundo-infantil/guarda-roupa.png)

- [Meu dia publicado no Railway](capturas/mundo-infantil/railway-meu-dia.png)
- [Companheiro publicado no Railway](capturas/mundo-infantil/railway-companheiro.png)
- [Seleção dos quatro bichinhos](capturas/mundo-infantil/escolher-bichinho.png)
- [Cantinho do companheiro](capturas/mundo-infantil/cantinho.png)
- [Pintura por toque em 360 px](capturas/mundo-infantil/classoss-painting-tap-360.png)
- [Galeria em 390 px](capturas/mundo-infantil/classoss-gallery-390.png)
- [Sons retomado após recarga](capturas/mundo-infantil/classoss-sounds-resume-360.png)
- [Criação livre salva](capturas/mundo-infantil/criacao-livre.png)
- [Partida original retomada](capturas/mundo-infantil/pontes-retomada.png)
- [QA de pintura](capturas/mundo-infantil/classoss-painting-qa.json) e [QA dos jogos](capturas/mundo-infantil/classoss-learning-qa.json)

Scripts dos companheiros estão em `apps/mobile/src/child/CompanionScreens.browser.mjs` e `CompanionAllPets.browser.mjs`. Os scripts dos novos jogos/pintura e as capturas ficaram em `capturas/mundo-infantil/`. Eles são evidências de desenvolvimento; não são arquivos publicados no produto.

## Limites que permanecem

O backend, a identidade real, o vínculo com criança/escola, pagamentos, envio, uploads e sincronização entre aparelhos continuam posteriores, conforme solicitado. O estado local não comprova segurança ou persistência de servidor. Não usar dados reais.

Não houve ensaio em aparelho físico, validação de voz/áudio nativo, publicação nas lojas ou avaliação pedagógica com crianças. O Expo Go instalado precisa aceitar SDK54. A compilação Android e os testes Expo Web não substituem essa validação.

O diário de recibos locais conserva os 5.000 mais recentes; XP e obras são independentes. O servidor futuro deverá garantir idempotência e histórico de longo prazo. Uma construção manual fora dos limites dos editores pode ultrapassar o orçamento global de JSON de 4 MB; esse caso de robustez foi registrado na revisão. Os editores atuais limitam os payloads e não produziram esse estado nos ensaios.

Auditoria npm final: **39 alertas, 16 moderados e 23 altos, nenhum crítico**. São pendências da cadeia de dependências, com concentração no ecossistema Expo/Metro e ferramentas. Nenhum upgrade forçado foi aplicado para ocultar alertas ou romper o SDK. A imagem publicada contém os arquivos estáticos, e a revisão de dependências continua necessária antes de produção com dados reais.
