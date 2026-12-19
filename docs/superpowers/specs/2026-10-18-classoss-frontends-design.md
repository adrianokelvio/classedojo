# Classoss — especificação dos frontends navegáveis

18/10/2026. Documento de trabalho integrado à solicitação do fundador de planejar o produto completo e começar a codificar telas. A implementação foi explicitamente autorizada durante esta rodada. Revisão e ajustes de produto continuam possíveis; não há publicação de dados escolares reais.

## Decisões do fundador

- Educação infantil e anos iniciais; prioridade comercial: escolas privadas pequenas e médias.
- Mobile: React Native com Expo, executável em Expo Go.
- Painel web: Vite, TypeScript, React, shadcn/ui e Tailwind CSS.
- Hospedagem: Railway, workspace Kelvio Rocha Project.
- Backend depois dos frontends. Todas as telas e modais devem poder ser explorados com dados de demonstração.
- Identidade verde/menta/creme e Ossi aprovado; kimono branco e faixa na cintura. Cabeça isolada nunca ganha faixa no pescoço. Consultar design/classoss/DIRECAO-ATUAL.md.

## Proposta de arquitetura nesta rodada

Monorepo npm: apps/mobile, apps/web e packages/core. Core compartilha contratos, catálogo de telas, dados fictícios, validação de campos e transições de estado de demonstração. Nenhum segredo ou senha real no cliente. O web usa estado local; o mobile persiste somente dados fictícios no dispositivo. Não há sincronização entre dispositivos ou aplicações. A futura API substituirá esses adaptadores locais.

SDK Expo 54 escolhido para o caminho Expo Go iOS publicado no momento da consulta, não por ser o SDK mais novo. Dependências seguem a matriz do SDK e a instalação é verificada com Expo CLI. Referência: https://docs.expo.dev/troubleshooting/expo-go-version-mismatch/ . Sem bibliotecas nativas fora do Expo Go nesta primeira versão.

## Experiências

1. Família: feed privado ilustrativo, dependentes, recados com confirmação, chat, agenda, atividades/portfólio, progresso pessoal, preferências e privacidade.
2. Professor: turmas, chamada, registros positivos, comunicação, atividades e moderação de entregas.
3. Aluno: entrada supervisionada, mascote, missões, atividade, progresso e três minijogos originais.
4. Gestão escolar: visão operacional, alunos, equipe, turmas, convites, comunicação, matrícula e assinatura da escola.
5. Plataforma: escolas/tenants, suporte, moderação, catálogo, faturamento e auditoria como telas simuladas.
6. Acesso e pagamentos: cadastro, validação, convite, recuperação, consentimentos e fluxos financeiros com estados de demonstração. Não cobrar nem pedir cartão verdadeiro.

O catálogo detalhado fica em docs/classoss/planejamento/catalogos e alimenta a navegação. Algumas telas usam componentes de formulário/lista/detalhe reutilizáveis; as rotinas principais recebem composições próprias. Campos, ações, estados e critérios de aceite ficam registrados por ID. Estados de tela são estados associados, sem inflar contagem de páginas.

## Critério de conclusão desta etapa

- Duas aplicações executáveis com marcas e ativos locais do Classoss.
- Todos os IDs do catálogo disponíveis no explorador de telas e com navegação de retorno.
- Jornadas principais com ação local observável: chamada, mensagem, publicação, entrega, aprovação, leitura de aviso e partida de jogo.
- Formulários com obrigatoriedade/erros, modais com cancelar/confirmar e demonstração de vazio/carregamento/erro/offline quando pertinentes.
- Área infantil sem compra ou acesso direto ao painel adulto. Isso é organização de interface, não autorização de produção.
- Typecheck, build web, export Expo Web e testes de estado/jogos; QA visual de desktop e mobile em navegador. Execução em dispositivo físico deve ser confirmada pelo usuário com Expo Go.
- Railway só será considerado publicado depois do deploy terminar com sucesso e HTTP responder; configuração pronta não equivale a publicação.

## Limite de segurança

MFA, credenciais, verificação de responsáveis, RBAC/ABAC, autorização por tenant/dependente, armazenamento privado, antivírus, consentimentos válidos, cobrança, webhooks, push e auditoria inviolável dependem do backend e serviços externos. Telas locais não os implementam. Todas as entidades são fictícias. A especificação detalha os requisitos antes de permitir dados reais.

## Chamada comercial proposta

Receita principal por licença escolar B2B. Comunicação essencial, acesso aos próprios dados e segurança não dependem de assinatura familiar. Recursos opcionais familiares são fase posterior e só aparecem a adultos. Valores financeiros da interface são exemplos explicitamente demonstrativos, sem preço comercial aprovado. Marketplace, IA infantil e mundo social 3D não fazem parte do primeiro protótipo.

## Documentos complementares

O planejamento completo em docs/classoss/planejamento detalha catálogo, responsabilidades, jogos, privacidade, pagamentos e fases. As necessidades de produção serão entregues separadas das interações locais verificadas.
