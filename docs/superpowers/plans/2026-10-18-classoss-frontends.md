# Classoss Frontends Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Entregar o planejamento completo e os frontends Classoss navegáveis com dados fictícios, antes do backend.

**Architecture:** Monorepo npm com dois apps e núcleo TypeScript. Catálogo de telas em CSV convertido para JSON compartilhado. Estado de demonstração local, sem autenticação ou cobrança reais.

**Tech Stack:** React Native, Expo SDK54/Expo Go; Vite, TypeScript, React19.1, shadcn/ui, Tailwind4; Railway para hospedagem web.

**Spec:** docs/superpowers/specs/2026-10-18-classoss-frontends-design.md e docs/classoss/planejamento/.

## Global Constraints

- Manter pesquisa/arte existentes e usar somente dados fictícios.
- Backend e integrações reais por último; não cadastrar senhas, cartões ou dados escolares reais.
- Faixa do Ossi na cintura; preservar verdes aprovados.
- Stack web explicitamente escolhida pelo fundador.
- Telas locais não comprovam segurança de produção.

## Review Focus

- Associação de criança errada ao trocar papel/dependente: não misturar área infantil e controles financeiros.
- Reenvio da mesma partida: não duplicar recompensa no mesmo estado local.
- Ação vazia/inválida: exibir erro e preservar dados anteriores.
- Tela profunda/recarregamento e voltar: não gerar rota inexistente ou travar.
- Tela estreita, teclado e diálogo: manter ação e fechar acessíveis.

## Task 1 — Contratos, catálogo e estado compartilhado

**Files:** packages/core/src/contracts.ts, index.ts, core.test.ts, catalog.generated.json; scripts/build_catalog.py.

**Interfaces:** DemoState/DemoAction, ScreenSpec, Role, demoReducer, createInitialDemoState, catalog, screensForRole, roleForScreen, roleHomes.

- [x] Cobrir chamada, validação, mensagens, recompensa idempotente, filtragem infantil e restauração de estado nos testes compartilhados.
- [x] Implementar reducer sem mutação e catálogo validado sem IDs duplicados.
- [x] Executar npm test; conferir que todos os catálogos foram incluídos.

## Task 2 — Painel web

**Files:** apps/web/src/App.tsx, index.css, components/ui/*, lib/* e vite.config.ts.

**Interfaces:** consome @classoss/core; navegação por hash com ID de catálogo; estado local isolado.

- [x] Instalar componentes oficiais shadcn e aplicar tokens Classoss.
- [x] Implementar shell, dashboards e rotinas de gestão/professor/família; explorar catálogo e estados.
- [x] Conectar ações a reducer, diálogos reais e validação.
- [x] Executar typecheck/build e QA de menu, busca, chamada, criação e modal em dois tamanhos.

## Task 3 — Mobile e jogos

**Files:** apps/mobile/App.tsx, src/*, assets/*; packages/core/src/games.ts e games.test.ts.

**Interfaces:** GameScreen props com kind/onExit/onComplete; games compartilhados por seed/runId; não gera cobrança.

- [x] Implementar telas mobile de acesso e papéis com navegação e voltar, persistência somente demonstrativa.
- [x] Implementar os três jogos com tutorial, escolhas, progresso, pausa, resultado e nova partida.
- [x] Testar sequência, ordem e recomeço; exportar Expo Web e verificar acessibilidade básica de controles.

## Task 4 — Planejamento integral e hosting

**Files:** docs/classoss/planejamento/*, Dockerfile, railway.json, .dockerignore, README.md.

- [x] Consolidar jornadas, catálogo e contratos do futuro backend; conferir referências cruzadas.
- [x] Rodar npm test, npm run typecheck, npm run build e npm run build:mobile:web.
- [x] Revisar o design com agente independente e corrigir inconsistências materiais.
- [x] Publicar somente os frontends demonstrativos no Railway autorizado, verificar status/HTTP e registrar URL sem segredos.
- [x] Atualizar README com comandos, percursos, cobertura verificada e limitações reais.

Execução concluída no escopo demonstrativo por autorização explícita do fundador. Resultado: 47 testes passaram, tipos e builds dos dois aplicativos passaram, catálogo validado e duas interfaces publicadas no Railway. Ver docs/classoss/planejamento/ENTREGA-VERIFICADA.md. Validação em aparelho físico/Expo Go e backend permanecem etapas posteriores, expressamente fora da evidência desta entrega.
