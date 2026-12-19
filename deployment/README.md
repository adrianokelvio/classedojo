# Hospedagem dos frontends Classoss

Registro de 18/10/2026. Workspace escolhido pelo fundador: **Kelvio Rocha Project**. Apenas dados fictícios e arquivos estáticos são publicados.

## Endereços

- [Painel web](https://classoss-frontends-production.up.railway.app/)
- [Prévia Expo Web](https://classoss-frontends-production.up.railway.app/mobile/)
- [Healthcheck](https://classoss-frontends-production.up.railway.app/health)
- [Serviço no Railway](https://railway.com/project/796f5b3d-1904-49d2-a478-93d4e943576b/service/1588efc1-ea4f-44d4-8baf-494ac33a75f6)

IDs públicos do projeto, ambiente e serviço estão em [railway-project.json](railway-project.json). Esses IDs não concedem acesso à conta. Credenciais da plataforma não pertencem ao repositório.

## Como o serviço funciona

O Dockerfile tem dois estágios. Node 22 instala a árvore do lockfile com `npm ci`, compila o Vite e exporta o Expo Web. Caddy serve somente os resultados desses builds. Node, o código da pesquisa e os arquivos de desenvolvimento não integram a imagem final.

| Caminho | Origem | Comportamento |
| --- | --- | --- |
| `/` | `apps/web/dist` | Painel SPA com navegação por hash |
| `/mobile/` | `apps/mobile/dist` | Prévia React Native Web com Expo Router, caminhos por ID e hashes legados compatíveis |
| `/_expo/*` | Exportação Expo | Bundle JavaScript do mobile |
| `/assets/*` | Vite ou Expo | Assets do painel, com fallback para assets exportados do mobile |
| `/health` | Resposta do Caddy | HTTP 200 e corpo `classoss-demo-ok` |

A expansão infantil exporta Expo Router como SPA (`web.output=single`) com base `/mobile`, preservando fallback do Caddy para links profundos. A configuração fica em [Caddyfile](Caddyfile), [Dockerfile](../Dockerfile) e [railway.json](../railway.json). A variável `PORT=8080` define a porta interna. HTTPS é encerrado no proxy do Railway; Caddy usa HTTP internamente. O pós-processamento `scripts/finalize-mobile.mjs` configura `pt-BR` e o favicon sob `/mobile/`.

`.dockerignore` e `.railwayignore` excluem dependências locais, builds anteriores, `.env`, pesquisa e imagens de referência. O build recebe os assets próprios usados pelos apps. A imagem não contém database, API ou serviço de cobrança.

## Verificar antes de atualizar

Na raiz:

```bash
npm ci
npm run catalog
npm test
npm run typecheck
npm run build
npm run build:mobile:web
```

Verificar o diff de `package-lock.json` ao mudar dependências. Não rodar `npm audit fix --force` sem conferir compatibilidade do Expo e React Native. O registro final de verificação informa os alertas ainda existentes.

É possível validar o contêiner localmente, com Docker instalado:

```bash
docker build -t classoss-frontends .
docker run --rm -p 8080:8080 -e PORT=8080 classoss-frontends
```

Esses dois comandos são um procedimento de reprodução; o contêiner desta entrega foi construído e iniciado pelo Railway.

## Atualizar o Railway

A publicação atual foi enviada pelo conector Railway autenticado, com o caminho da raiz e IDs explícitos do projeto, ambiente e serviço. Para novas publicações, usar o mesmo serviço e conferir o deployment criado. Uma alternativa é a CLI oficial, autenticada, com destino explícito:

```bash
railway up --project 796f5b3d-1904-49d2-a478-93d4e943576b --environment production --service classoss-frontends --detach
```

Antes de publicar, conferir os IDs e o workspace. O comando cria uma nova versão do serviço; não muda o domínio nem provisiona banco de dados. Esta entrega não configurou integração automática com um repositório Git remoto.

Não declarar sucesso apenas porque o upload terminou: esperar o deployment chegar a **SUCCESS**, verificar logs se falhar e abrir as duas interfaces. Se o mobile ficar em branco, verificar `/_expo/` e `/assets/` antes de alterar a aplicação.

## Conferência depois de publicar

```bash
curl -fsS https://classoss-frontends-production.up.railway.app/health
curl -fsSI https://classoss-frontends-production.up.railway.app/
curl -fsSI https://classoss-frontends-production.up.railway.app/mobile/
```

O healthcheck precisa retornar `classoss-demo-ok`. Além dos documentos HTML, conferir JavaScript com tipo correto, fontes, ícones, mascotes, navegação profunda, recarga e um jogo em cada frontend. Não interpretar um HTML de fallback com status 200 como prova de que um asset existe.

## Recuperar uma publicação com problema

No serviço do Railway, identificar a última versão bem-sucedida e usar a opção de restauração disponível no histórico de deployments, ou reenviar o código da versão boa. Manter o deployment problemático e seus logs para diagnóstico. Não apagar o projeto ou o serviço para tentar corrigir um build.

Como o estado demonstrativo fica somente no navegador/aparelho, a publicação não migra dados de servidor. Se a estrutura local mudar, atualizar a versão do estado e sua restauração; oferecer reinício dos exemplos sem quebrar a navegação. Para produção, o plano de migração e backups deverá ser definido junto do backend.

## Limites desta implantação

- Sem domínio personalizado: `classoss.app` não foi ligado ao serviço.
- Sem autenticação, dados reais, SMTP, uploads, push, gateway ou webhooks.
- A prévia `/mobile/` não é um binário iOS/Android e não substitui validação em aparelho físico.
- `production` é o nome do ambiente no Railway; o produto publicado continua sendo uma demonstração.
- Não há garantia de disponibilidade permanente sem conta, limites e plano de hospedagem adequados. Nenhum plano pago ou adicional foi contratado nesta tarefa.

Para o backend posterior, seguir o [documento de arquitetura](../docs/classoss/planejamento/04-arquitetura-e-contratos.md). Variáveis públicas `VITE_*` e `EXPO_PUBLIC_*` entram nos bundles; nunca colocar segredos nessas variáveis.
