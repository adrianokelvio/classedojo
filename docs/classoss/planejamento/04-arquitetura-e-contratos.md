# Arquitetura, contratos e evolução técnica do Classoss

**Referência: 18/10/2026.** Documento baseado no código e nos manifests presentes no workspace, no [plano mestre](00-plano-mestre.md) e nos capítulos de [acesso/família/pagamentos](01-acesso-familia-e-pagamentos.md), [professor/escola](02-professor-e-gestao-escolar.md), [aluno/jogos](03-aluno-mascotes-e-jogos.md) e [segurança/operação](05-seguranca-privacidade-e-operacao.md).

**Estado atual:** monorepo com dois frontends de demonstração e núcleo TypeScript compartilhado. Os dados são fictícios; ações alteram estado local. Não há backend de produto, banco conectado, autenticação, autorização de servidor, sincronização entre dispositivos, cobrança, webhook financeiro ou emissão fiscal real nesta etapa. As APIs e os serviços descritos como futuros abaixo são propostas; seus caminhos não existem como endpoints de produto.

## 1. Componentes existentes e stack observada

| Componente | Implementação atual | Limite |
|---|---|---|
| Web | React 19.1.0, TypeScript, Vite, Tailwind CSS 4, componentes shadcn/ui locais apoiados em Radix, Lucide e Sonner | Aplicação cliente com navegação por hash e estado de demonstração |
| Mobile | React Native 0.81.5, React 19.1.0, Expo SDK 54, React Native Web, safe-area-context e AsyncStorage | Execução de desenvolvimento com Expo; exportação web é uma prévia do app |
| Núcleo | `@classoss/core`, TypeScript exportado de `src/index.ts` | Catálogo, tipos, reducer fictício, restauração local, navegação demonstrativa e regras dos três jogos |
| Catálogo editorial | Quatro CSVs com 15 colunas; Python gera JSON e CSV consolidado | Especificação e mecanismo de descoberta; não mede conclusão de cada requisito de produção |
| Build e publicação | Docker multi-stage, Node 22 no build, Caddy 2 no runtime e serviço Railway | Hospeda arquivos estáticos; `/health` não avalia banco ou identidade |
| Verificação local | Vitest, TypeScript, oxlint web e scripts de navegador com Playwright | Não constitui auditoria legal, pentest, homologação de pagamentos ou certificação de acessibilidade |

Snapshot de versões resolvidas consultado: Expo **54.0.37**, React Native **0.81.5**, React **19.1.0**, Vite do workspace web **8.3.4**, Tailwind **4.3.3**, TypeScript **5.9.3**, Vitest **4.1.12** e Playwright **1.64.1**. O Vite **7.3.7** presente no `node_modules` da raiz é outra resolução da árvore; não deve ser confundido com o Vite usado pelo workspace web. Manifests contêm intervalos semver; `package-lock.json` e `npm ci` definem a instalação reproduzida no build.

Na expansão infantil do mesmo dia, o mobile passou a usar **Expo Router 6 compatível com SDK 54**: layout persistente em `src/app`, rota dinâmica por ID editorial, guardas de saída e de passagem adulta no adaptador `NativeApp.tsx`, remoção do conteúdo de telas sem foco e compatibilidade com hashes legados. O estado e a hidratação ficam no layout. A exportação web usa base `/mobile`; no Metro as rotas começam em `/ALU-008`. Os IDs editoriais permanecem estáveis e nunca concedem autorização de servidor.

## 2. Mapa do monorepo

```text
classoss.app/
├── apps/
│   ├── web/
│   │   ├── src/App.tsx                  shell, contexto, navegação e demonstração
│   │   ├── src/features/                experiências, formulários, helpers e testes
│   │   ├── src/components/ui/           componentes shadcn/ui locais
│   │   ├── src/games/GamePanel.tsx       apresentação web dos jogos
│   │   ├── public/                      arte e arquivos públicos
│   │   └── vite.config.ts               React, Tailwind e alias @
│   └── mobile/
│       ├── index.ts                     registro do componente Expo
│       ├── App.tsx                      exporta NativeApp
│       ├── src/NativeApp.tsx            shell, navegação, persistência e acessibilidade
│       ├── src/*Screens.tsx             acesso, família, professor, criança e pagamento
│       ├── src/GenericScreen.tsx        composição das demais telas de demonstração
│       ├── src/games/GameScreen.tsx      apresentação mobile dos jogos
│       └── assets/ e app.json           arte, nome, ícones e configuração Expo
├── packages/core/src/
│   ├── contracts.ts                    tipos compartilhados de demonstração
│   ├── index.ts                        catálogo, dados fictícios, reducer e restauração
│   ├── navigation.ts                   limite de navegação infantil demonstrativa
│   ├── games.ts                        definições e máquina de estados dos jogos
│   └── catalog.generated.json          derivado dos CSVs
├── docs/classoss/planejamento/
│   ├── 00–05 *.md                      especificação por domínio
│   ├── catalogos/*.csv                 fontes editoriais e consolidado
│   └── catalogo-resumo.json            contagem gerada
├── scripts/
│   ├── build_catalog.py                valida e gera catálogo compartilhado
│   └── finalize-mobile.mjs             ajusta idioma/texto/favicon da exportação web
├── deployment/
│   ├── Caddyfile                       rotas estáticas e headers
│   └── railway-project.json            identificação do projeto e serviço
├── Dockerfile / railway.json           build e implantação dos frontends
└── package.json / package-lock.json    npm workspaces e dependências
```

Nomes do mapa descrevem arquivos existentes; pastas de API, workers, migrações e infraestrutura de banco ainda não foram criadas. O núcleo não deve receber chaves privadas, SDK administrativo ou dependência de servidor importável pelos frontends.

### Catálogo como contrato editorial

Os CSVs separados são a fonte de manutenção. `scripts/build_catalog.py` verifica cabeçalhos exatos, células preenchidas, prioridade P0/P1/P2 e IDs únicos; ignora o consolidado como entrada e gera `catalog.generated.json`, `todas-as-telas.csv` e `catalogo-resumo.json`.

Snapshot consultado: **214 telas**, sendo ACC 18, FAM 24, PAG 14, PRO 31, ESC 32, ALU 40, JOG 13, ADM 27 e SEG 15; **166 P0, 45 P1 e 3 P2**. Não editar o JSON gerado para corrigir um requisito: editar CSV, regenerar e revisar a alteração. O script não verifica sozinho a existência de uma implementação exclusiva ou a correção funcional de cada tela.

## 3. Publicação dos frontends e execução local

**Implantação informada pela operação nesta entrega:**

| Item | Referência |
|---|---|
| Projeto Railway | `classoss` — `796f5b3d-1904-49d2-a478-93d4e943576b` |
| Serviço | `classoss-frontends` — `1588efc1-ea4f-44d4-8baf-494ac33a75f6` |
| Deployment informado | `cd1d5d47-baba-4875-9ed0-5b70983d8c73` — `SUCCESS` |
| Painel web | [Classoss web](https://classoss-frontends-production.up.railway.app) |
| Prévia Expo Web | [Classoss mobile web](https://classoss-frontends-production.up.railway.app/mobile/) |

O estado acima registra a informação da implantação e os identificadores fornecidos pela operação. **Este capítulo não afirma ter verificado resposta HTTP, carregamento dos assets ou fluxos no domínio publicado.** A verificação externa é feita separadamente. O nome do ambiente `production` identifica o ambiente Railway, sem tornar o protótipo apto a receber dados reais. A prévia `/mobile/` não é um binário publicado no Google Play ou App Store.

O Dockerfile instala com `npm ci`, compila `apps/web/dist` e exporta `apps/mobile/dist`. O runtime Caddy recebe somente os artefatos estáticos e sua configuração. O Caddyfile define:

- `/health`: resposta estática `classoss-demo-ok` para o healthcheck configurado;
- `/mobile` → `/mobile/`, e `/mobile/*` servindo a exportação Expo Web;
- `/_expo/*` e assets usados pela exportação, além dos assets do painel;
- fallback de SPA para `index.html` nas rotas estáticas;
- headers de tipo de conteúdo, referência, frame e política de permissões; câmera, microfone e geolocalização estão desabilitados nessa hospedagem demonstrativa.

O fallback não cria API: uma rota arbitrária pode entregar HTML da aplicação. Código futuro não deve tratar HTTP 200 com HTML como sucesso de `/v1/...`. Definir rotas de API explícitas, tipos de conteúdo e comportamento de erro quando o backend existir. Validar terminação TLS, domínio, caching e headers no ambiente efetivo; não inferir proteção completa apenas da configuração versionada.

Comandos atuais da raiz:

```bash
npm ci
npm run catalog
npm run dev
npm run mobile
npm run mobile:web
npm run typecheck
npm test
npm run build
npm run build:mobile:web
```

`dev` abre Vite na porta configurada 5173; Expo escolhe seu servidor de desenvolvimento. `start` da raiz é um preview Vite útil localmente; o container Railway inicia **Caddy**, conforme o Dockerfile. Não usar preview Vite como se fosse a API de produção. Para futuras bibliotecas Expo, conferir SDK instalado e documentação compatível; módulos nativos ausentes no Expo Go exigirão estratégia de development build/teste apropriada.

## 4. Contratos locais existentes

`contracts.ts` define `Role`, `ScreenSpec`, `Student`, `Post`, `Message`, `Activity`, `DemoState`, `DemoAction` e `SubscriptionStatus`. São contratos executáveis de demonstração, com recortes mais simples que as entidades de produção.

| Contrato atual | Uso no protótipo | Evolução necessária |
|---|---|---|
| `Role` | Família, professor, aluno, escola e plataforma | Capacidades, vínculos e escopo verificados no servidor; função interna não é só um rótulo |
| `Student` | Lista fictícia com nome, turma e familiar de exemplo | Identidade adulta, ficha infantil, matrícula e associação separadas; tenant e vigências |
| `Post` e `Message` | Conteúdo fictício no estado compartilhado | Thread, participantes, audiência, autoria, versão, recibos e retenção próprios |
| `Activity` | Proposta com formato/prazo e estado resumido | Proposta, entrega, versão da evidência, revisão e publicação como entidades relacionadas |
| `DemoState` | Chamada, conteúdo, jogos, preferências e registros locais | Repositórios por domínio e respostas minimizadas; não enviar todo o estado para o servidor |
| `schoolSubscription` / `familySubscription` | Estados demonstrativos separados | Contrato, cobrança, transação e entitlement distintos, com origem/período |
| `subscription` legado | Compatibilidade da demonstração | Não determina permissão familiar e não deve virar fonte financeira de produção |
| `records` | Registros livres por ID de tela, com limites e filtros | Não é esquema de banco, trilha imutável, comprovante, consentimento ou cofre de dados |

`demoReducer` executa ações locais como `attendance`, `post`, `message`, `activity`, `read-notice`, `event-response`, `game-complete` e alterações de assinatura. Confirmação de recado e presença em evento já usam estados separados; escola e família possuem estados de assinatura independentes. IDs locais criados com horário/aleatoriedade servem apenas à demonstração e não são chaves de segurança ou idempotência financeira.

`restoreDemoState` trata JSON inválido, limites, formas conhecidas e campos permitidos; o web usa também `safeRecords` para evitar persistência de certas áreas em registros livres. Essa validação melhora a recuperação da demonstração, mas não torna localStorage/AsyncStorage um armazenamento seguro de dados pessoais. O conteúdo continua acessível ao usuário do aparelho e alterável fora da aplicação.

Os jogos compartilham `GameDefinition`, `GameRound`, `GameRun`, `GameAction` e `GameResult`. A máquina local inclui tutorial, partida, feedback, pausa e resultado. `completedRuns` evita repetir a mesma recompensa no estado local; o futuro produto exige regra atômica por criança + marco, catálogo versionado e validação de servidor. Pontuação de cliente não pode determinar saldo oficial, diagnóstico ou acesso pedagógico.

## 5. Arquitetura candidata para o produto conectado

Proposta a validar: API modular com domínios separados, banco relacional transacional, armazenamento privado de objetos e worker para tarefas demoradas. Railway é o contexto de hospedagem definido para os frontends; framework, banco, identidade, filas, mídia, pagamentos e topologia do backend ainda serão escolhidos e provisionados. Uma primeira API modular permite manter regras coesas e uma operação compatível com o início em escolas pequenas/médias.

```mermaid
flowchart LR
  W[Web React] --> A[API futura: sessão e autorização]
  M[Mobile Expo] --> A
  A --> D[Banco transacional futuro]
  A --> Q[Fila e outbox futuras]
  A --> O[Objetos privados futuros]
  Q --> J[Worker futuro]
  J --> O
  J --> N[Notificação por provedor futuro]
  P[Provedor de identidade ou cobrança futuro] --> A
  A --> L[Auditoria segregada futura]
```

O desenho representa componentes futuros e não a implantação atual. Definir limites de disponibilidade e residência dos dados por componente, com os responsáveis e suboperadores do capítulo 05.

**Portas candidatas para os frontends:** identidade/contextos; escola/matrículas; comunicação; atividades/portfólio; uploads; preferências; assinaturas; direitos; fila de operações. Um adaptador local mantém a demonstração, e um adaptador remoto futuro usa respostas tipadas e validação em runtime. Esses adaptadores não estão implementados como camada completa atualmente. Não importar dados de demonstração para uma escola real nem aproveitar `records` como migração de dados do usuário.

### Entidades e invariantes

- `AdultIdentity`, `VerifiedContact`, `Authenticator` e `DeviceSession`: identidade e formas de acesso, independentes dos papéis escolares.
- `SchoolTenant`, `SchoolUnit`, `AcademicYear`, `Classroom`, `SchoolChildProfile` e `Enrollment`: estrutura, ficha infantil sem credencial compulsória e períodos de matrícula.
- `TenantMembership`, `StaffAssignment`, `GuardianChildAssociation`, `PermissionScope` e `Restriction`: relações, capacidades e validade.
- `Thread`, `ParticipantGrant`, `Message`, `NoticeVersion`, `Acknowledgment`, `Event` e `EventResponse`: comunicação com audiência e ações distintas.
- `ActivityDefinition`, `SubmissionVersion`, `ReviewDecision`, `PedagogicalRecord`, `PublishedItem` e `MediaAsset`: proposta, produção, aprovação e entrega.
- `PurposeVersion`, `ConsentDecision`, `RightsRequest`, `RetentionRule`, `PreservationHold` e `DeletionTask`: governança por finalidade e categoria.
- `BillingAccount`, `Contract`, `Order`, `PaymentAttempt`, `ProviderEvent`, `Subscription`, `EntitlementGrant`, `Refund` e `InvoiceDocument`: finanças separadas das permissões sobre pessoas.
- `GameContentVersion`, `EligibleMilestone`, `MilestoneGrant`, `CosmeticRedemption` e `CooperativeContribution`: economia infantil finita, idempotente e independente da cobrança.

Todo objeto institucional carrega tenant e relações consistentes; chaves/referências devem impedir ligação acidental entre escolas. Uma identidade adulta global pode ter vários memberships, mas não agrega automaticamente fichas infantis de duas escolas. Não mesclar crianças por nome, sobrenome, contato ou nascimento. Uma rede acessa somente unidades delegadas. Transferência cria/encerra vínculos com vigência e histórico, sem copiar automaticamente chats ou documentos sensíveis.

**Permissão** responde se o ator pode agir sobre aquele recurso por papel, tenant, dependente, turma, vigência, finalidade e restrições. **Entitlement** responde se o produto/recurso está incluído no escopo e período contratado. O acesso exige ambos quando aplicável; comprar premium não cria associação a uma criança e pagar a licença não transforma o comprador em professor. Comunicação escolar essencial não depende dos extras familiares.

Usar negação por padrão e verificar autorização no servidor em toda operação, incluindo mídia, busca, contagens, jobs e notificações; esconder um item de menu é apenas apresentação. [OWASP, autorização](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html). As relações e exceções completas permanecem no capítulo 05, sem replicar uma política independente em cada frontend.

## 6. Formato candidato de comandos, eventos e respostas

**Comando de cliente** é intenção, nunca uma decisão de autorização. O servidor extrai o ator da sessão e valida contexto; não confia em `actorRole`, valor financeiro, saldo, aprovação ou audiência enviados pelo cliente. Exemplo conceitual de confirmação:

```json
{
  "clientOperationId": "op_ficticia_123",
  "contextId": "contexto_ficticio",
  "expectedVersion": 3,
  "occurredAt": "2026-10-18T13:00:00-03:00",
  "payload": {"noticeId": "recado_ficticio", "noticeVersion": 3}
}
```

O horário do aparelho registra a intenção; o serviço acrescenta instante de recebimento/decisão confiável. `contextId` é validado contra a sessão, não aceito como prova. Idempotência tem escopo de ator + tenant + tipo de operação + chave, com prazo e fingerprint do pedido. Reutilizar chave com payload diferente retorna conflito; repetir a mesma intenção devolve o mesmo resultado autorizado.

**Evento de domínio futuro:** `eventId`, `eventType`, `schemaVersion`, `tenantId`, `aggregateId`, `aggregateVersion`, `occurredAt`, `receivedAt`, `actorId`, `correlationId`, `causationId`, classificação e payload mínimo. Exemplos: `association.revoked`, `notice.acknowledged`, `submission.received`, `media.ready`, `subscription.reconciled`, `entitlement.changed` e `deletion.completed`. Nomes são propostas, não eventos já emitidos. Evitar corpo de mensagem, foto, OTP, token de pagamento e documento no barramento/log.

Mudança transacional e evento precisam de consistência: proposta de outbox no banco, publicação com repetição segura e consumidores idempotentes. Uma fila não deve ser a única prova de que uma mensagem/pagamento ocorreu. Auditoria é separada de evento de negócio; correções geram novos registros, conforme retenção e proteção definidas.

**Resposta candidata:** `data`, `context`, `version`, `requestId` e `meta` quando necessários; listas paginadas por cursor com ordenação definida. Erros têm `code`, mensagem segura, correlação, detalhes de campo autorizados e indicação de repetição. Convenções propostas: 400 formato inválido; 401 sessão ausente; 403/404 conforme política antienumeração; 409 conflito de operação/versão; 412 precondição de versão; 422 validação do domínio; 429 limite com orientação de nova tentativa; 503 indisponibilidade recuperável. Não devolver stack trace, dados de terceiro ou payload do provedor.

Datas técnicas em ISO 8601/UTC; fuso institucional explícito para calendário/agendamento. Valor monetário em unidade mínima inteira e moeda explícita; nunca número de ponto flutuante como registro financeiro. Nome de enum, versão e tolerância a novos campos precisam de política de compatibilidade, sobretudo para apps nativos instalados que não atualizam imediatamente.

## 7. Esboço de APIs futuras

Prefixo `/v1` e caminhos abaixo são uma proposta para discussão. Escolha de REST, schemas, SDK, cookies/tokens e implementação permanece aberta. Não configurar cliente para esses caminhos no deploy demonstrativo.

| Operação candidata | Contrato e controle principal |
|---|---|
| `GET /v1/me/contexts` | Contextos e capacidades efetivas da identidade; sem busca global de dependentes |
| `POST /v1/invitation-acceptances` | Token de uso único, identidade validada, escopo e consumo transacional; token fora dos logs |
| `GET /v1/tenants/{tenantId}/children/{childId}/timeline` | Projeção autorizada por dependente, finalidade e audiência, com paginação |
| `POST /v1/tenants/{tenantId}/attendance-sessions/{sessionId}/entries:batch` | Versão, recorte por aluno e resultado por linha; sem preencher ausente implicitamente |
| `POST /v1/tenants/{tenantId}/notices/{noticeId}/acknowledgments` | Ciência explícita por versão, adulto e associação; idempotente |
| `GET/POST /v1/tenants/{tenantId}/threads/{threadId}/messages` | Participantes vigentes, cursor/ordem e chave de envio; não ler outras threads pelo ID |
| `POST /v1/tenants/{tenantId}/events/{eventId}/responses` | Criança/representante/versão; não equivale a consentimento ou confirmação de recado |
| `POST /v1/tenants/{tenantId}/activities/{activityId}/submissions` | Versão, autor real, mediação e assets prontos; revisão/publicação posteriores |
| `POST /v1/uploads` e `POST /v1/uploads/{uploadId}/complete` | Intenção e conclusão de upload; limites, proprietário, scan e estado de mídia separados |
| `POST /v1/tenants/{tenantId}/publications:preview` | Prévia de audiência; publicação revalida as mesmas condições no instante de efetivação |
| `POST /v1/rights-requests` e `GET /v1/rights-requests/{id}` | Identificação e representação proporcionais; projeção própria do solicitante |
| `POST /v1/exports` e `GET /v1/jobs/{jobId}` | Trabalho assíncrono autorizado; resultado com expiração e nova validação no download |
| `GET /v1/me/entitlements` | Direitos verificados por produto/origem/escopo/período, separados de relações escolares |
| `POST /v1/billing/orders` | Proposta e comprador autorizados; total criado no servidor e chave idempotente |
| `POST /v1/billing/store-verifications` | Verificar compra da loja, comprador, ambiente, produto e estado; não confiar no callback local |
| `POST /v1/webhooks/{provider}` | Autenticidade, integridade, deduplicação, reconciliação e resposta no contrato do provedor |
| `POST /v1/game-milestones/{milestoneId}/claims` | Perfil infantil restrito, elegibilidade e crédito único por marco; cliente não fixa saldo |
| `POST /v1/platform/access-requests` | Operador com MFA, caso, campos, tenant, prazo e aprovação independente |

Listagem de uploads, exports, jobs e eventos financeiros também exige autorização; possuir ID não autoriza consulta. Métodos administrativos usam namespace/capacidades próprios e não são aceitos por sessão infantil. Escolher se API e worker terão serviços Railway separados depois de definir capacidade, risco e operação.

## 8. Identidade, sessões e autorização futuras

Escolher serviço de identidade e fronteira de confiança antes de ligar ACC às pessoas reais. Decisões pendentes: login por e-mail/telefone, passkeys, política de senha, SSO institucional, MFA, recuperação e tratamento de contato compartilhado. Verificar adulto e associação são processos distintos. Não usar CPF ou dado conhecido da criança como segredo de recuperação.

Na web, avaliar sessão com cookie seguro/HttpOnly e política SameSite/CSRF compatível com o desenho. No nativo, avaliar credencial de sessão em armazenamento seguro de plataforma, rotação e revogação; AsyncStorage continua reservado ao que for apropriado e não se torna cofre por estar no app. Token de sessão infantil tem audiência/capacidades próprias e não pode usar endpoints adultos. Detalhar expiração, perda de aparelho e política offline.

MFA obrigatório interno, aprovação temporária e auditoria antes de conteúdo protegido. Revogação invalida novas consultas, uploads pendentes, jobs, notificações e contexto em cache; a meta e os limites de propagação precisam ser medidos. URLs de mídia exigem validade e estratégia de revogação; arquivo já baixado por pessoa autorizada não pode ser prometido como removível remotamente.

O `canNavigate` atual é uma regra local demonstrativa que restringe destinos infantis; a passagem “com adulto” representa uma interação, sem autenticar adulto. Rota por hash, código fictício, estado React, `Role` e conteúdo de armazenamento local não servem de autorização na implementação futura.

## 9. Operação offline, sincronização e uploads

**Hoje:** localStorage no web e AsyncStorage no mobile guardam dados fictícios; o mobile envolve o snapshot em `{version: 1, data}`. Isso não sincroniza web com mobile nem usuários entre si. Prévia offline é um estado demonstrativo; não existe fila remota durável nem entrega confirmada ao serviço.

**Fila futura candidata:** item contém `clientOperationId`, identidade/contexto, agregado, versão esperada, intenção mínima, estado, tentativas, próxima tentativa, expiração e dependências de asset. Estados: `draft → queued → sending → confirmed`; alternativas `conflict`, `requires_review`, `failed`, `canceled` e `revoked`. UI distingue salvo no aparelho de confirmado. Repetição com backoff/jitter respeita rede, limite e política; não tentar indefinidamente com credencial revogada.

Ao reconectar, validar sessão e vínculo antes de enviar. Se professor saiu ou responsável perdeu acesso, a fila não publica com a autorização antiga; item vai para revisão/descartamento conforme política. Não transportar o rascunho de uma criança para a próxima em aparelho compartilhado. Definir expiração, limpeza e armazenamento protegido por contexto; modo compartilhado pode limitar-se a sessão conectada/rascunho efêmero.

Conflitos exigem regra por domínio: chamada concorrente mostra diferenças e preserva autoria; texto editado não sobrescreve silenciosamente versão nova; recado confirmado usa a versão lida; rotina coletiva recebe resultado por criança; atividade devolvida cria nova versão. Não adotar “última gravação vence” indiscriminadamente. Importações grandes usam job com relatório por linha, confirmação e compensação controlada.

**Upload futuro:** criar intenção autorizada → enviar para destino privado limitado → confirmar integridade → quarentena/scan/transformação → `ready` ou `rejected` → publicação com audiência reavaliada. Etapas de processamento não equivalem a publicação. Tipos/tamanhos permitidos, assinatura real do arquivo, duração, metadados/EXIF, cota, limpeza de órfãos e retenção serão definidos. Cliente não entrega URL pública do original; asset em quarentena não pode ser baixado por outro caminho. Cancelar upload não apaga publicação já existente; descarte de referência e arquivo exige política própria.

## 10. Pagamento confiável e entitlements futuros

A licença SaaS da escola é o produto B2B principal; premium familiar é opcional/P1; mensalidade escolar é P2 e outro circuito. Preços demonstrativos não são catálogo comercial aprovado. O código separa estados locais escola/família; continua possível alterá-los no cliente porque é demonstração. Isso não constitui validação de transação.

Contrato futuro: servidor cria pedido a partir de proposta/catálogo válido; provedor ou loja confirma; notificação é verificada e reconciliada; uma transação atualiza obrigação e entitlement; evento/outbox provoca atualização de cliente. Uma compra `pending` não concede recurso pago. `canceled` pode conservar período pago; `expired` encerra direito; refund parcial afeta o escopo correto. Compra e permissão sobre criança permanecem separadas.

Deduplicar eventos e pedidos pelo identificador apropriado, reconhecer replay, tratar notificações fora de ordem e consultar estado autoritativo. Comparar produto, conta adulta, ambiente, moeda e período. Restaurar consulta compra existente e não gera nova cobrança. Reprocessamento de webhook não cria um segundo grant. A orientação oficial do Google recomenda validação de compra no backend e não concessão para PENDING. [Google Play, segurança de compras](https://developer.android.com/google/play/billing/security?hl=pt-br).

Segredos de gateway/loja ficam no servidor. Cartão futuro usa tokenização pelo provedor; PAN/CVV não entra em `records`, log ou bundle. Pix/boleto dependem de conciliação e validade; botão “já paguei” não ativa licença. Aplicabilidade de IAP, checkout por canal, cancelamento e validação fiscal estão no capítulo 01. RevenueCat ou outro intermediário é opção a avaliar; nenhum está integrado ou configurado por este documento.

## 11. Ambientes, configuração pública e segredos

Separar desenvolvimento fictício, testes automatizados, homologação com sandbox de provedores e produção com instituições reais. Cada ambiente futuro tem banco, objetos, identidade, chaves, filas, webhooks, notificações e observabilidade próprios. Não enviar e-mail/push real ao restaurar backup em homologação. Identificar ambiente e versão em telas administrativas e eventos.

| Configuração | Local candidato | Regra |
|---|---|---|
| Nome/versão, URL pública futura da API e flags visuais | Bundle/config pública | Informação legível pelo usuário; não concede autorização |
| `VITE_*` | Build web | Incorporado ao código cliente; nunca conter segredo |
| `EXPO_PUBLIC_*` | Bundle Expo | Público no app compilado; nunca conter chave privada |
| Chave de banco, serviço administrativo, assinatura de webhook, gateway e envio | Ambiente/cofre do backend futuro | Escopo mínimo, rotação, acesso individual e auditoria |
| Credencial efêmera de usuário | Mecanismo de sessão a projetar | Evitar URL/log; expiração e revogação; não usar variável pública de build |
| IDs de projeto/serviço Railway | Metadados de implantação | Identificadores operacionais não substituem credencial de administração |

A incorporação de `VITE_*` no cliente é documentada pelo [Vite](https://vite.dev/guide/env-and-mode). O Expo também informa que `EXPO_PUBLIC_*` fica visível no bundle; o guia consultado contém diferenças específicas de versões novas, que não devem ser aplicadas automaticamente ao SDK 54. [Expo, variáveis de ambiente](https://docs.expo.dev/guides/environment-variables/).

`.gitignore` já exclui `.env`, `.env.*`, caches, builds e artefatos de teste, com exceção permitida para exemplo sem segredos. Isso não elimina segredo que já tenha sido commitado ou embutido no bundle. Futuramente, manter exemplos de nomes/valores fictícios, validar schema de configuração e falhar cedo quando faltar parâmetro obrigatório; rotação não depende apenas de apagar um arquivo.

## 12. CI, testes, dependências e evidência de release

Não foi identificado workflow versionado de CI em `.github/workflows` na leitura atual. Os comandos locais e o build Docker existem; um pipeline automatizado completo é uma proposta futura. Sequência candidata:

1. Checkout e `npm ci` com lock; validar versões de runtime e gerar catálogo.
2. Conferir que geração de catálogo não deixa diferença inesperada; falhar em ID/campo/prioridade inválidos.
3. Typecheck dos workspaces, testes Vitest e lint web com o script existente. Mobile ainda não possui script `lint` próprio no manifest; definir a política antes de anunciá-la como check automatizado.
4. Builds web e Expo Web, teste de empacotamento/caminhos e scripts de navegador com versão de preview conhecida.
5. Revisão de dependências, licenças, segredos e diferença de artefatos; publicar imagem identificável e registrar responsável/rollback.
6. Na implantação, verificar HTTP e navegação da web, `/mobile/`, assets e `/health`, além de acessibilidade básica e ausência de chamadas a provedores reais. Esse passo não foi executado para sustentar as afirmações deste capítulo.

Suítes presentes cobrem reducer local, separação de assinaturas, confirmação/evento, formato/prazo de atividade, navegação infantil demonstrativa, restauração de JSON e regras dos jogos. Existem testes de helpers web e scripts de navegador para fluxo, persistência, metadados e regressões. A existência do arquivo não significa execução automática no CI ou aprovação na versão publicada; resultados precisam estar vinculados a comando, revisão, ambiente e artefato.

Para backend futuro, acrescentar testes de autorização por tenant/dependente/campo; convites concorrentes; expiração; revogação de sessão/URL/job; upload malicioso e quarentena; reconciliação financeira; chave idempotente com payload divergente; eventos fora de ordem; exclusão seguida de restore; limites e relatórios de importação. Contratos/integração devem verificar efeitos externos com sandbox e fixtures sintéticas. Testes de UI isolados não validam esses controles.

**Dependências — achado informado na revisão de 18/10/2026:** audit com **36 vulnerabilidades relatadas: 13 moderate, 23 high e 0 critical**, sobretudo na árvore Expo 54 e ferramentas de build. Esse snapshot não afirma explorabilidade de cada advisory no runtime publicado, nem que dependências de desenvolvimento são irrelevantes. O container final Caddy serve artefatos, mas a cadeia de build também precisa de revisão. Vincular o relatório bruto e lock à revisão quando o processo de release estiver estabelecido.

Tratamento proposto: classificar caminho de dependência e alcance, identificar correções compatíveis, atualizar em alteração isolada, executar checagem de compatibilidade Expo e repetir testes/builds/navegação. Evitar `npm audit fix --force` e upgrades indiscriminados que podem quebrar SDK/native/build. Não declarar o achado resolvido por este documento; priorizar acompanhamento antes de habilitar dados reais ou integrações. Imagens `node:22-alpine`/`caddy:2-alpine` também exigem rotina de atualização e, para maior rastreabilidade, versão/digest registrado.

## 13. Observabilidade, continuidade e dados

Atualmente, há feedback local de erro/sucesso e configurações do servidor estático; não há plataforma de observabilidade de produto conectada. Futuramente, instrumentar correlação ponta a ponta: pedido, API, outbox, worker, provedor e recibo do cliente. Métricas: latência/erro, atraso e repetição de fila, publicação, varredura, confirmação de convite, negação incomum, falha de entrega, conciliação e divergência de entitlement.

Logs estruturados usam allowlist e IDs técnicos mínimos. Nunca enviar senha, OTP, convite integral, cookie/token, PAN/CVV, URL assinada, foto, documento ou corpo de mensagem para logs/crash/replay. Dados sentinela em testes verificam ausência desses valores. Gravação de sessão e screenshot automático são inadequados por padrão em áreas infantis/sensíveis; qualquer instrumentação precisa da finalidade e governança definidas no capítulo 05.

Auditoria privilegiada tem armazenamento e acesso separados, proteção contra alteração, retenção por categoria e rastreio de leitura/exportação. O administrador de aplicação não recebe poder silencioso de apagar sua própria trilha. Alertas têm responsável, canal e prazo de resposta realista; não prometer plantão 24 h sem equipe.

Backups, restauração e disaster recovery ainda são requisitos futuros para banco/objetos. As metas candidatas de SLO/RPO/RTO do capítulo 05 dependem de orçamento e ensaio. Recuperar banco sem mídia/permissões/tombstones não é recuperação completa. Não há backup de dados escolares reais a declarar nesta etapa. Estado local fictício do navegador não é backup institucional.

## 14. Ordem recomendada de evolução

1. Consolidar protótipo, catálogo e jornadas com dados sintéticos; registrar divergências entre especificação e demonstração.
2. Escolher identidade, backend, banco, objetos e região; aprovar inventário de dados, papéis, contratos e retenção.
3. Implementar fundação de contexto, relações, capacidades, MFA interno, auditoria e revogação; testar isolamento antes de importar dados reais.
4. Conectar uma rotina escolar de ponta a ponta com mídia privada e idempotência; depois incluir notificações, importação/exportação e operação necessárias.
5. Ensaiar incidentes, direitos, backup/restore e saída; iniciar piloto limitado com escola patrocinadora e responsáveis definidos.
6. Habilitar cobrança SaaS depois de homologar contrato, provedor, conciliação e fiscal; premium familiar e IAP ficam na etapa própria.
7. Ampliar offline, colaboração, catálogo de jogos e experiência nativa com testes de aparelho/assistivos e compatibilidade de SDK.

Decisões pendentes centrais: roteamento mobile de longo prazo; schema/versionamento de API; provedor de identidade e sessão; política de aparelho compartilhado; framework e topologia backend; banco/objetos/filas/regiões; responsabilidades de deploy/CI; correção compatível dos advisories; cronograma de atualização Expo; pagamento/tributos e condições reais de suporte. Nenhuma dessas lacunas é preenchida implicitamente por um botão do protótipo ou pelo sucesso do deploy estático.


### Domínio infantil da expansão

`DemoState.childWorld` contém pet/roupa/sala, obras com ID e activityId opcional, rascunho de pintura, histórico recente de jogos e sentimento local. `creation-drafts.ts` migra os rascunhos globais antigos para uma única chave por contexto free/atividade e impede copiar material livre à tarefa seguinte. As partidas usam snapshots inacabados; resultados não são restaurados como novas conclusões. O diário de recibos retém os 5.000 mais recentes para limitar crescimento; XP e obras são independentes. A idempotência confiável de longo prazo pertence ao backend futuro. O [capítulo 06](06-mundo-infantil-funcional.md) detalha as novas interfaces.
