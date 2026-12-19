# Mundo infantil Classoss Implementation Plan

**Goal:** Completar a experiência infantil mobile funcional com bichinhos, personalização, seis jogos, pintura e galeria local.

**Architecture:** Domínio infantil puro em core, telas mobile especializadas, persistência integrada à demonstração e Expo Router como adaptador de IDs. Backend posterior.

**Tech Stack:** Expo SDK 54, React Native, TypeScript, Expo Router, react-native-svg e expo-speech quando compatíveis; painel Vite preservado.

**Spec:** `docs/superpowers/specs/2026-10-18-classoss-mundo-infantil-design.md`.

## Constraints e revisão

- Dados fictícios; preservar papéis e fluxos adultos, marca verde, faixa na cintura.
- Sem compra, penalidade por erro/ausência ou acesso pedagógico condicionado a itens.
- Cuidado com perda de rascunho, salvar no pet errado, duplicar recompensa, armazenamento antigo/corrompido e mistura arte livre/tarefa.
- Observar 360/390 px, URLs profundas, voltar, passagem adulta e som indisponível.

## Tarefas

1. [x] Auditar material local do concorrente e experiência infantil atual; registrar lacunas e percursos.
2. [x] Criar `child.ts` e testes de personalização/criações/progresso/restauração; integrar contratos/reducer/storage sem perda de legado.
3. [x] Criar assets dos três animais, renderer em camadas e telas de escolha/sala/guarda-roupa/mapa/humor/álbum.
4. [x] Implementar novos jogos memória/contagem/sons em módulo próprio com testes puros e UI; preservar os três existentes.
5. [x] Implementar pintura por toque/desfazer/refazer/galeria/detalhe/rascunho, com atividade opcional explícita.
6. [x] Integrar telas no StudentScreens, ampliar catálogo, adotar Expo Router para navegação e conectar companheiro/progresso.
7. [x] Validar testes, lint, typecheck, exportações, jornadas de criança e regressões adultas; obter revisão independente e corrigir achados.
8. [x] Atualizar guias/evidências, publicar no Railway autorizado, validar HTTP e renderização e entregar links públicos.

## Contratos de integração

`DemoState.childWorld: ChildWorldState`; `DemoAction` inclui `{type:'child',action:ChildAction}`. Novas telas recebem ScreenProps existente, portanto não dependem de backend. Componentes exportados separados permitem integração sem edições concorrentes em StudentScreens/NativeApp. Cada jogo reporta `{runId,score,kind}` por onComplete e deixa o shell registrar recompensa uma vez.

Execução autorizada explicitamente pelo fundador. Trabalho no checkout existente: repositório ainda contém entrega anterior não commitada, compartilhada com os agentes; criar worktree perderia esse ponto de partida. Sem commits amplos de pesquisa/assets legados. Registro de progresso neste plano e na documentação de verificação.


### Registro de execução

- Domínio, 4 pets, personalização em camadas, pintura/galeria, 3 novos jogos, retomada dos 3 anteriores e Expo Router integrados.
- Revisão independente encontrou crescimento do diário, cores antigas e rascunhos globais; correções com regressões RED→GREEN. Diário recente limitado a 5.000 recibos preserva XP/obras; cores hex seguras são preservadas; rascunhos migrados uma vez por tarefa/criação livre.
- Preferências infantis passaram para contexto compartilhado, inclusive pintura e jogos; medição de fonte/overflow confirmada pela revisão.
- 94 testes passaram e tipos dos workspaces passaram antes da rodada final. Evidências de QA estão em docs/classoss/planejamento/capturas/mundo-infantil/.

- Rodada final: 94/94 testes, tipos, builds e exportações passaram; mobile/core sem avisos de lint, web sem erros e com dez avisos registrados. Revisão independente concluída, 214/214 rotas conferidas em 390 px.
- Railway: deployment final `0fc46ac2-7c6b-4f30-9b8f-6419bc8a2dca` SUCCESS; HTTP e assets validados, bundle Expo idêntico ao local, painel e personalização persistida conferidos no navegador. Evidências e registros atualizados; backend e ensaio físico permanecem posteriores.
