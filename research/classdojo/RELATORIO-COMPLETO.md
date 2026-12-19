# Pesquisa completa ClassDojo e proposta para o Brasil

**Data: 18/10/2026 · Foco confirmado: educação infantil e anos iniciais.**

Este documento reúne a síntese estratégica, os cinco capítulos da pesquisa e a leitura dos três blocos de capturas. Fatos públicos, elementos vistos nas imagens e hipóteses para o novo produto estão identificados separadamente. As imagens são referência de experiência; não comprovam preço atual ou cobertura de todos os perfis.

- [Abrir atlas pesquisável das 147 capturas](atlas-telas.html)
- [Abrir matriz de 44 funcionalidades](06-matriz-funcionalidades.csv)
- [Abrir catálogo completo de imagens](screenshots/catalog-completo.csv)

As recomendações passaram por revisão independente de consistência de produto, negócio e adaptação brasileira. Nenhuma conta, compra, teste de assinatura ou contato com terceiros foi realizado. As capturas foram processadas localmente.


---

Parte 1 de 9

# ClassDojo: pesquisa estratégica para uma versão brasileira

**Consulta: 18 de outubro de 2026.** Site analisado: [ClassDojo Brasil](https://www.classdojo.com/pt-br/). Público inicial escolhido pelo usuário: educação infantil e anos iniciais. Material adicional: 147 capturas fornecidas pelo usuário, catalogadas individualmente.

## A conclusão que orienta o projeto

Vale estudar o ClassDojo como referência de comunidade e distribuição. Seu produto conecta trabalho diário do professor, comunicação familiar, identidade infantil e ofertas domésticas. Uma versão brasileira precisa escolher qual desses negócios começa primeiro.

O primeiro objetivo proposto é **ajudar o professor a registrar uma vivência uma vez, fazer a família entendê-la e manter a escola organizada**. O mascote reforça o vínculo. A diferenciação precisa ser demonstrada na rotina: o Brasil já tem fornecedores de comunicação e diário escolar, e o próprio ClassDojo está disponível em português. [ClassDojo](https://www.classdojo.com/pt-br/), [ClassApp](https://www.classapp.com.br/planos-e-precos), [Agenda Edu](https://www.agendaedu.com/planos), [ClipEscola infantil](https://clipescola.com/segmentos/ensino-infantil).

Esta pesquisa é uma base para decisões, não validação de disposição a pagar nem autorização de um escopo completo de desenvolvimento.

## O que foi entregue

| Material | Conteúdo |
|---|---|
| [Produto, papéis e jornadas](01-produto-papeis.md) | Matriz de papéis, permissões, módulos, plataformas, integrações e restrições |
| [Negócio e assinaturas](02-negocio-assinaturas.md) | Plus Basic/Scholar, preços BR/EUA, Pass, Sparks, Math, Tutor, adicionais institucionais e limites financeiros |
| [Brasil e concorrência](03-brasil-concorrencia.md) | Seis concorrentes/substitutos, dados do mercado, adoção, LGPD/ECA Digital e validação |
| [Mascotes e engajamento](04-mascotes-engajamento.md) | Identidade, avatar, narrativas, gamificação e proposta de universo próprio |
| [Proposta brasileira](05-proposta-brasil.md) | Modelo comercial a testar, primeira versão, telas propostas e critérios de continuidade |
| [Matriz de funcionalidades](06-matriz-funcionalidades.csv) | Comparação funcional com prioridade proposta para o novo produto |
| [Atlas de 147 capturas](atlas-telas.html) | Galeria pesquisável com leitura por tela, filtros e detalhes |

## 1. Quais aplicativos e produtos existem

| Produto/superfície | Finalidade | Relação com o app principal |
|---|---|---|
| **ClassDojo** | Comunicação escolar, gestão da turma, registros e acesso familiar/infantil | Aplicativo principal iOS/Android e web por público |
| **ClassDojo Plus** | Recursos familiares adicionais | Assinatura dentro do ecossistema; Basic e Scholar |
| **Dojo Islands** | Brincar, construir e interagir em mundo virtual | Acessível pelo ecossistema e navegador; também possui app separado “Dojo Islands: Build & Play” |
| **Dojo Sparks** | Alfabetização em inglês com feedback por voz | Experiência móvel doméstica; assinatura própria documentada |
| **Dojo Math** | Prática adaptativa de matemática | Produto promovido para famílias; assinatura documentada, preço não confirmado |
| **Dojo Tutor** | Aulas com tutores/professores | Serviço próprio de tutoria, com operação e cobrança recorrente |
| **ClassDojo for Districts** | Gestão e comunicação de rede | Portal institucional, provisionamento e políticas condicionados à parceria |
| **ClassDojo Websites** | Sites para redes | Serviço institucional anunciado; empacotamento e preço sob consulta |

Fontes: [app ClassDojo](https://apps.apple.com/br/app/classdojo/id552602056), [Google Play ClassDojo](https://play.google.com/store/apps/details?id=com.classdojo.android), [app Dojo Islands](https://apps.apple.com/br/app/dojo-islands-build-play/id6754276585), [famílias](https://www.classdojo.com/families/), [FAQ Sparks](https://help.classdojo.com/hc/en-us/articles/36245670598541-Dojo-Sparks-FAQ-for-Parents), [Math](https://help.classdojo.com/hc/en-us/articles/45536743992717-How-to-Cancel-Your-Dojo-Math-Subscription), [Districts](https://www.classdojo.com/districts/), [Websites](https://essential.classdojo.com/your-district-tells-a-story-every-day-is-your-website-telling-it/).

**Implicação:** não são quatro aplicativos independentes, um para cada papel. Há identidades, contextos e produtos diferentes, alguns reunidos no mesmo app. Presença de um produto no catálogo não garante toda sua oferta em português ou no Brasil.

## 2. Todos os papéis identificados

As quatro entradas visíveis são professor, pai/responsável, aluno e líder escolar. Na operação, existe uma estrutura mais rica:

- **Professor:** conduz a turma e a comunicação.
- **Dono da turma:** controla colaboração e propriedade.
- **Co-professor:** participa da turma com limites próprios.
- **School Staff:** equipe de apoio com escopo conforme vínculo e permissões.
- **School Leader:** direção/gestão, com capacidades institucionais.
- **Admin escolar:** permissão administrativa que pode ser atribuída a profissional aprovado.
- **Responsável/família:** vê crianças e conteúdos a que está conectado.
- **Aluno:** conta escolar com atividades, avatar e portfólio.
- **Criança fora da escola:** uso doméstico com separação de finalidades/dados.
- **Equipe da rede:** District Portal com Administrator, Editor e View; acesso a auditoria é condicionado.
- **Mentor:** programa de embaixadores; não confere automaticamente administração.

Fontes e limites de cada papel: [matriz completa](01-produto-papeis.md), [tipos de conta](https://help.classdojo.com/hc/en-us/articles/28976231612173-What-Account-Type-is-Right-for-Me), [Admin](https://help.classdojo.com/hc/en-us/articles/6657683767309-What-is-a-ClassDojo-Admin), [permissões distritais](https://help.classdojo.com/hc/en-us/articles/47523441033101-How-to-View-and-Export-Message-History-for-District-Leaders).

**Implicação:** cargo, tipo de conta e permissão não são a mesma coisa. O novo produto precisa validar vínculo com a escola e com a criança; escolher “diretor” ou “pai” não pode liberar acesso por si só.

## 3. Funcionalidades que formam o núcleo

| Área | Capacidades documentadas | Dependência relevante |
|---|---|---|
| Comunicação | Conversa privada, grupos, avisos de turma, envio em massa, equipe, programação e horário silencioso | Tipos de conversa têm audiências diferentes |
| Stories | Feed privado de turma e escola, fotos, vídeos, textos e interações | Publicar não é igual a disponibilizar um portfólio individual |
| Portfólio | Trabalhos, foto, vídeo, desenho, texto, atividade e aprovação docente | Família vê publicação aprovada da criança conectada |
| Feedback | Habilidades configuráveis, pontos, visibilidade, relatórios e pontos escolares | Regras variam por professor, escola e rede |
| Ferramentas docentes | Presença, timer, sorteador, grupos, música e outras utilidades | Algumas configurações existem somente na web |
| Eventos | Calendário, lembretes e inscrições | Sync externo tem direção e habilitação próprias |
| Gestão | Diretório, equipe, turmas, aprovação, Insights e controles | Depende de vínculo e privilégio institucional |
| Redes | SIS/rostering, SSO, anúncios e revisão/exportação | Parceria e elegibilidade; não presumir conta gratuita universal |
| Famílias | Vários filhos, convite de outros adultos, hábitos e recompensas em casa | Núcleo gratuito e recursos premium convivem |

As fontes operacionais, diferenças de plataforma e exceções estão no [capítulo de produto](01-produto-papeis.md). Exemplos fortes: [portfólio](https://help.classdojo.com/hc/en-us/articles/360010117191-Who-Can-See-a-Student-s-Portfolio-Posts), [chats](https://help.classdojo.com/hc/en-us/articles/12218721977229-ClassDojo-Chat-FAQ-for-Teachers), [Toolkit](https://www.classdojo.com/toolkit/), [rede/SIS](https://help.classdojo.com/hc/en-us/articles/42698608734861-Rostering-Overview).

Não há base nesta pesquisa para chamá-lo de ERP escolar brasileiro completo, boletim oficial local ou integração pronta com qualquer sistema nacional.

## 4. O papel dos mascotes

O avatar individual é personalizável e não deve ser confundido com Mojo/Katie, personagens recorrentes da marca, nem com pets do jogo ou Sparky da experiência de leitura. O sistema liga identificação da criança, histórias, celebração, personalização e extensão doméstica. Esse conjunto sugere uma estratégia de vínculo, não apenas uma escolha visual. [Editor de avatar](https://help.classdojo.com/hc/en-us/articles/202739645-Customize-Your-Monster), [Mojo Show](https://ideas-new.classdojo.com/b/growth-mindset/), [Sparks](https://www.classdojo.com/en-us/sparks/), [pets](https://www.classdojo.com/dojo-islands/news/introducing-pets/).

Para a proposta brasileira, recomendo personagens e histórias originais, com identificação simples e participação de todas as crianças. Uma primeira versão 2D pode testar esse vínculo antes do investimento em 3D ou multiplayer. Essa é recomendação de escopo e ainda precisa de observação com crianças e educadores.

## 5. Onde o dinheiro entra de verdade

O **Plus é uma fonte de financiamento explicitamente declarada pelos fundadores para sustentar a plataforma gratuita**. Atualmente existe um portfólio de receitas adicionais. Não foi encontrado breakdown público de receita por produto, por isso não é possível afirmar qual deles mais fatura em 2026. [Carta dos fundadores](https://www.classdojo.com/en-gb/aboutplus/?redirect=true), [Districts](https://www.classdojo.com/en-us/districts/).

| Oferta paga | Brasil iOS: preço publicado no catálogo consultado | O que compra |
|---|---:|---|
| **Plus Basic** | **R$ 59,90/mês ou R$ 499,90/ano** | Recursos familiares de acompanhamento, memória, comunicação e hábitos |
| **Plus Scholar** | **R$ 99,90/mês ou R$ 599,90/ano** | Acrescenta, entre os benefícios documentados, ajuda com dever por foto e livros interativos |
| **Adventure Pass** | **R$ 24,90/semana; R$ 59,90/mês; R$ 399,90/ano** | Conteúdo adicional no Dojo Islands doméstico |
| **Sparks** | Preço brasileiro não confirmado | Programa doméstico de alfabetização em inglês |
| **Math** | Preço não confirmado | Prática de matemática |
| **Tutor** | Oferta local em reais não confirmada | Aulas, cobradas em recorrência semanal segundo tabela em dólares |
| **Adicionais institucionais/loja** | Sem tabela comparável em reais | Serviços para redes e produtos físicos |

Fontes: [App Store ClassDojo BR](https://apps.apple.com/br/app/classdojo/id552602056), [catálogo Apple BR com períodos dos SKUs](https://apps.apple.com/api/apps/v1/catalog/br/apps/552602056?platform=web&views=top-in-app-purchasables&l=pt-br), [App Store Dojo Islands BR](https://apps.apple.com/br/app/dojo-islands-build-play/id6754276585), [FAQ Plus](https://help.classdojo.com/hc/en-us/articles/360018137732), [preços Tutor](https://tutor-help.classdojo.com/hc/en-us/articles/38422325579021-Dojo-Tutor-Pricing), [loja](https://shop.classdojo.com/).

Há outros SKUs e ofertas no catálogo. Os valores da tabela são de produtos identificados, não promessa de que toda conta verá a mesma oferta; Android e web brasileiros não foram conferidos em checkout. O [capítulo de negócio](02-negocio-assinaturas.md) identifica periodicidade, testes, variantes e divergências.

O Plus oferece teste e renovação automática conforme provedor e oferta. O compartilhamento interno permite até três outros responsáveis. Cancelamento depende do canal de cobrança; apagar app/conta não substitui encerrar assinatura. [Compartilhamento](https://help.classdojo.com/hc/en-us/articles/14784917253389-How-Can-I-Share-my-ClassDojo-Plus-Subscription), [cancelamento](https://help.classdojo.com/hc/en-us/articles/14785041088013-How-to-Cancel-your-ClassDojo-Plus-Subscription).

**Leitura estratégica:** escola/professor geram utilidade recorrente e conexão com a família; a plataforma oferece benefícios domésticos adicionais ao adulto. Isso é uma interpretação da distribuição e das ofertas. Não há CAC/LTV públicos suficientes para quantificar a vantagem. Não há faturamento, margem ou lucro de 2026 verificados nesta pesquisa.

## 6. O que as 147 capturas acrescentam

As imagens mostram cadastro, conexão da criança, assinatura, rotinas e pontos domésticos, relatórios, convites familiares, Learning, Sparks, Homework Helper, livros, utilidades, perfil infantil, editor de avatar e configurações. Há vários estados do mesmo fluxo: teclados, permissões, rolagem, carregamento, confirmação e oferta.

**São 147 capturas, não 147 telas únicas.** O material concentra-se na experiência familiar e infantil do iOS. Não comprova o aplicativo inteiro nem cobre visualmente os painéis completos de professor, escola e rede. Esses papéis foram pesquisados pela documentação.

O conjunto contém a versão visível **17.44.0-12987**, interface inglesa, marca “screensdesign” e datas internas de dezembro de 2025 em algumas telas. Isso não estabelece a data exata da captura nem país de cobrança. O valor “$99.99 annually” no Scholar deve ser lido como preço daquela tela, não preço brasileiro atual.

O [atlas](atlas-telas.html) permite procurar cada arquivo e consultar sua interpretação. As imagens originais permanecem na pasta fornecida, e a galeria utiliza prévias locais. Não houve upload dessas capturas a serviço externo.

## 7. Como adaptar para o Brasil

**Recorte sugerido:** professor registra vivência/rotina, família entende e responde, escola administra vínculos, criança participa com mediação. Na infantil, conta autônoma da criança não precisa ser condição para criar valor. Nos anos iniciais, um portfólio simples pode ampliar sua voz.

**Primeira versão proposta:** cadastro institucional e vínculos confiáveis; avisos e conversa privada; registros com texto/foto; rotina coletiva com exceções; portfólio individual; mascotes originais; gestão de equipe/turmas e controles de acesso. Eventos, biblioteca brasileira e integrações vêm conforme validação.

**Negócio sugerido para testar:** escola paga pelo núcleo e a família tem acesso incluído. Depois, avaliar extras domésticos opcionais. O freemium familiar continua sendo alternativa; exige medir conversão e custos numa base pequena antes de apostar na escala. A [proposta brasileira](05-proposta-brasil.md) compara três modelos e traz cenários aritméticos explicitamente hipotéticos.

Existe mercado, mas não uma oportunidade demonstrada apenas pela ausência percebida de conexão. O Censo 2025 registra cerca de **23,8 milhões de matrículas** na soma de infantil e anos iniciais, das quais cerca de **5,28 milhões na rede privada**. São matrículas, não famílias pagantes nem previsão de receita. [Inep, Censo 2025](https://download.inep.gov.br/publicacoes/institucionais/estatisticas_e_indicadores/notas_estatisticas_censo_escolar_da_educacao_basica_2025.pdf).

Dados de crianças e funcionalidades sociais exigem decisões desde o piloto. O [capítulo Brasil](03-brasil-concorrencia.md) separa finalidade, vínculo, acesso e retenção à luz de fontes oficiais atuais, incluindo LGPD e ECA Digital. Um aceite genérico não resolve todos os tratamentos. [ANPD](https://www.gov.br/anpd/pt-br/assuntos/eca-digital).

## 8. Limites e próximos passos concretos

O levantamento cobre fontes públicas, lojas e as imagens enviadas. Não houve criação de conta, teste de assinatura, compra, entrevistas, solicitação de orçamento ou auditoria técnica dos produtos. Não foram confirmados todos os rollouts brasileiros, paridade de plataformas, preços web/Android, contratos de rede nem dados financeiros atuais.

O passo seguinte recomendado é validar uma rotina prioritária com professores, direção e famílias e converter os aprendizados em uma especificação de primeira versão. Critérios: tempo economizado, compreensão do responsável, adoção recorrente, vínculos seguros e escola aceitando pagar um preço concreto. A [proposta](05-proposta-brasil.md) explicita as decisões ainda abertas.

## Raw Data Sources

Evidências públicas e snapshots: [pasta da consulta de 18/10/2026](../../competitor-profiles/raw/classdojo/2026-10-18). Capturas e catálogo local: [manifesto](screenshots/manifest.json). Fatos, estados visuais e sugestões estão identificados separadamente nos capítulos; a pesquisa é um retrato desta consulta.


---

Parte 2 de 9

# ClassDojo: produto, papéis e jornadas documentadas

**Retrato em 18/10/2026 · Pesquisa pública oficial · Contexto de análise: fundador brasileiro, com foco inicial em educação infantil e anos iniciais.**

Este capítulo mapeia capacidades e fluxos descritos em documentação pública. **Confirmado** significa que uma fonte oficial afirma ou documenta o funcionamento; não significa que o recurso foi testado em uma conta. **Condicionado** identifica requisitos de papel, vínculo, plano, país ou parceria. **Inferência** identifica interpretação estratégica. A etapa web não criou contas nem acessou áreas autenticadas; as capturas posteriormente entregues pelo usuário têm catálogo separado. Não se trata de inventário exaustivo de telas autenticadas.

## 1. O desenho do produto

O ClassDojo combina uma ferramenta usada diariamente pelo professor com um canal de comunicação da instituição e uma experiência doméstica opcional. A própria navegação distingue ClassDojo, Plus, Dojo Islands, Tutor e Sparks. Para o núcleo escolar, a página docente reúne comunicação, histórias, pontos e ferramentas; para redes, há provisionamento, anúncios e supervisão central. O posicionamento de 2026 já abrange K–12 e versões para alunos mais velhos, além do uso tradicional nos anos iniciais. [Teachers](https://www.classdojo.com/teachers/), [Districts](https://www.classdojo.com/districts/).

É útil separar três eixos, em vez de copiar apenas quatro opções de cadastro:

1. **Identidade:** professor/funcionário, líder escolar, família, aluno.
2. **Escopo e vínculo:** turma pessoal, turma de uma escola, escola, várias escolas, rede; professor dono ou co-professor; responsável conectado a uma criança.
3. **Capacidade adicional:** aprovação escolar, Admin escolar, papel no District Portal, habilitação de recursos e assinatura familiar. Essa é uma interpretação da combinação das regras oficiais, não um esquema interno de banco de dados divulgado pelo ClassDojo. [Tipos de conta](https://help.classdojo.com/hc/en-us/articles/28976231612173-What-Account-Type-is-Right-for-Me), [Admin](https://help.classdojo.com/hc/en-us/articles/6657683767309-What-is-a-ClassDojo-Admin), [District Message Review](https://help.classdojo.com/hc/en-us/articles/47523441033101-How-to-View-and-Export-Message-History-for-District-Leaders).

## 2. Papéis reais e suas fronteiras

| Papel / condição | Capacidades confirmadas | Fronteira relevante |
|---|---|---|
| **Teacher** | Cria e opera turmas; acompanha pontos, histórias, portfólios, atividades e comunicação da turma. | Recursos ligados à escola requerem aprovação escolar. [Cadastro](https://help.classdojo.com/hc/en-us/articles/202793835-Create-a-Teacher-or-School-Staff-Account), [Aprovação](https://help.classdojo.com/hc/en-us/articles/211889043-How-do-I-get-my-Teacher-or-School-Staff-account-School-Approved). |
| **School Staff** | Papel escolhido no fluxo docente; pode participar da comunidade e, se conectado a uma turma, colaborar nela. | Não equivale automaticamente a administrador. [Cadastro de staff](https://help.classdojo.com/hc/en-us/articles/202793835-Create-a-Teacher-or-School-Staff-Account), [Tipos](https://help.classdojo.com/hc/en-us/articles/28976231612173-What-Account-Type-is-Right-for-Me). |
| **Class owner** | Quem cria a turma torna-se dono; administra co-professores e pode transferir a propriedade. | Há um dono funcional; a gestão via diretório por líder/Admin é uma exceção institucional. [Criação/compartilhamento](https://help.classdojo.com/hc/en-us/articles/360029166532-How-School-Leaders-Can-Create-and-Share-a-Class). |
| **Co-teacher** | Pontua em seu próprio nome, vê relatórios, redefine bolhas, conversa com responsáveis conectados e adiciona/edita/exclui alunos. | Não manda mensagem em nome do dono e não convida outros professores. Uma alteração na turma afeta os demais colaboradores. [Compartilhar turma](https://help.classdojo.com/hc/en-us/articles/202027909-Share-Your-Class-with-Another-Staff-Member). |
| **School Leader** | Diretor, vice-diretor e outros gestores; recebe funcionalidades docentes, Insights, diretório, moderação e administração. | Vínculo precisa ser aprovado; Admin vem com o papel. [Tipos](https://help.classdojo.com/hc/en-us/articles/28976231612173-What-Account-Type-is-Right-for-Me), [Onboarding](https://help.classdojo.com/hc/en-us/articles/207811036). |
| **Admin escolar** | Permissão concedida a membro aprovado para gerir staff, alunos, turmas, School Story, anúncios e configurações institucionais. | É permissão, não sinônimo obrigatório de diretor. É perdida ao mudar de escola. [Admin](https://help.classdojo.com/hc/en-us/articles/6657683767309-What-is-a-ClassDojo-Admin). |
| **Mentor** | Embaixador docente aprovado, com missões, comunidade, eventos e acesso antecipado. | Não ganha Admin por ser Mentor; precisa de concessão do líder. [Mentor](https://help.classdojo.com/hc/en-us/articles/204817999-What-is-a-ClassDojo-Mentor). |
| **Parent / família** | A terminologia de suporte inclui pais, responsáveis e avós; conexão com criança dá acesso ao que sua turma/escola compartilha e ao portfólio aprovado. | Cadastro não dá acesso espontâneo a qualquer aluno; depende de conexão. [Famílias](https://help.classdojo.com/hc/en-us/categories/200185365-For-Families), [Conexão](https://help.classdojo.com/hc/en-us/articles/360050894111-How-Do-I-Connect-to-My-Child-s-Class). |
| **Student** | Avatar, classes ativas, pontos permitidos, atividades, Stories de turma e portfólio próprio. | Não vê o portfólio individual de colegas; pontos dependem de configuração. [Visão do aluno](https://help.classdojo.com/hc/en-us/articles/360031432991-What-Do-Students-See-When-They-Access-Their-Accounts), [Visibilidade](https://help.classdojo.com/hc/en-us/articles/4412479507085-What-Logged-in-Student-Users-and-Outside-School-Child-User-s-Information-Can-be-Viewed-by-Other-Logged-in-ClassDojo-Users-). |
| **Outside School Child User** | Criança usando funcionalidades fora da relação escolar, como Home Islands. Pode existir conta vinculada à escolar. | Credenciais/avatar podem ser comuns; dados de finalidade escolar e doméstica são separados. [Tipos de conta infantil](https://help.classdojo.com/hc/en-us/articles/4413231512205-What-are-Student-Accounts-and-Outside-School-Child-Accounts). |
| **District Leader / equipe autorizada da rede** | Portal da rede, anúncios, políticas e supervisão. Há permissões Administrator, Editor e View. | Message Review exige Administrator por padrão; as outras duas não dão esse acesso automaticamente. [Históricos da rede](https://help.classdojo.com/hc/en-us/articles/47523441033101-How-to-View-and-Export-Message-History-for-District-Leaders). |

Um mesmo profissional pode estar em várias escolas e alternar o contexto com School Toggle. Já ser profissional e responsável exige **duas contas com emails distintos**; o app permite alterná-las e a web exige sair e entrar. Turmas pessoais existem fora do diretório escolar e podem ser transferidas pelo dono a uma escola aprovada no fluxo manual. Esses detalhes importam para um produto brasileiro com professores em várias unidades e filhos na mesma rede. [Várias escolas](https://help.classdojo.com/hc/en-us/articles/23101743056269-Joining-Multiple-Schools-FAQ), [Profissional e responsável](https://help.classdojo.com/hc/en-us/articles/41045094692493-Using-ClassDojo-as-Both-a-School-Staff-Member-and-a-Parent), [Turmas pessoais](https://help.classdojo.com/hc/en-us/articles/24794885536525-What-are-Personal-Classes).

### Poder institucional não se resume a entrar nas turmas

O líder vê School Insights com volume de mensagens, fotos/vídeos e percentual de feedback positivo; acompanha Class Stories pelo feed All Stories; pode adicionar co-professores, gerir alunos e solicitar histórico docente. O Schoolwide Inbox permite conversar com usuários ligados à escola sem depender de uma turma ativa. O painel de pontos também alcança alunos do diretório fora das turmas do gestor. [O que líderes veem e fazem](https://help.classdojo.com/hc/en-us/articles/207813176-What-Can-School-Leaders-See-and-Do).

**Inferência:** coordenação/direção e secretaria não devem ser reduzidas ao papel de “professor convidado”. Há ações institucionais próprias e exceções de supervisão. Não foi encontrada uma matriz pública completa de cada combinação District Editor/View, nem uma separação universal entre secretaria, orientador, especialista e treinador: são exemplos de funções que podem usar staff ou vínculo de turma conforme o contexto.

## 3. Plataformas e diferença entre superfícies

O app principal reúne docentes, famílias e alunos em iOS e Android; a web tem entradas por público, incluindo [teach.classdojo.com](https://teach.classdojo.com/), [home.classdojo.com](https://home.classdojo.com/) e [student.classdojo.com](https://student.classdojo.com/). A listing brasileira de iOS confirma português, iPhone/iPad/iMessage e compatibilidade de instalação em Mac Apple Silicon e Apple Vision. Isso não demonstra a existência de um aplicativo desktop independente para cada sistema. [App Store Brasil](https://apps.apple.com/br/app/classdojo/id552602056), [Google Play](https://play.google.com/store/apps/details?id=com.classdojo.android), [Logins estudantis](https://help.classdojo.com/hc/en-us/articles/115004688443-How-Students-can-Log-in-to-ClassDojo).

**Há também um app separado: Dojo Islands: Build & Play.** A listing Apple brasileira confirma iPhone/iPad e compatibilidade Mac M1, com aviso de não verificado para macOS; lista inglês e compras Adventure Pass. A Google Play confirma o pacote `com.classdojo.dojoislands` e informa Android e Windows. O rótulo Windows não comprova executável nativo separado ou paridade de todas as plataformas. A experiência é descrita como construção/exploração e brincadeira social para 6–12 anos, com frases predefinidas em vez de chat aberto e controle familiar de conexões. Isso amplia a distribuição para além do app escolar; não significa que Tutor, Sparks e Plus tenham, cada um, aplicativo próprio. [Dojo Islands na App Store BR](https://apps.apple.com/br/app/dojo-islands-build-play/id6754276585), [Dojo Islands no Google Play](https://play.google.com/store/apps/details?id=com.classdojo.dojoislands).

| Recurso | Diferença documentada |
|---|---|
| Operação cotidiana, pontos e presença | Web e app possuem instruções próprias. [Pontos](https://help.classdojo.com/hc/en-us/articles/202027539-Customize-Add-and-Edit-Skills-Points), [Presença](https://help.classdojo.com/hc/en-us/articles/203969355-How-to-Take-Attendance). |
| Criação/atribuição de atividades | Artigo operacional mostra fluxo em computador/web; não extrapolar paridade no app. [Atividades](https://help.classdojo.com/hc/en-us/articles/360009899492-How-to-Assign-Student-Portfolio-Activities-to-Students). |
| Alterar exibição das bolhas de pontos | Disponível na web, explicitamente ausente no app. [Display](https://help.classdojo.com/hc/en-us/articles/201892639-Class-Display-Settings-for-Points-Separate-Combine-or-Hide-Point-Totals). |
| Publicar em múltiplas turmas | Web, inclusive via navegador móvel; não app. [Multiturma](https://help.classdojo.com/hc/en-us/articles/44246664721677-Posting-to-multiple-Class-Story-feeds). |
| Ativar sincronização de calendário | O guia de professores/staff descreve web e diz não estar nos apps. As capturas familiares 023–030 mostram outro fluxo no app, com marca Plus; não generalizar entre papéis/versões. [Guia profissional](https://help.classdojo.com/hc/en-us/articles/38511323399949-Turn-on-ClassDojo-Calendar-Syncing), [análise das capturas](/Users/kelviorocha/Documents/ChatGPT/classoss.app/research/classdojo/07-telas-001-050.md). |
| Revisão e exportação de mensagens da rede | Somente web. [District Review](https://help.classdojo.com/hc/en-us/articles/47523441033101-How-to-View-and-Export-Message-History-for-District-Leaders). |
| Transferir propriedade pelo diretório | Artigo informa web e ausência no app iOS; não comprova ausência em Android. [Transferência](https://help.classdojo.com/hc/en-us/articles/360060119671-How-School-Leaders-and-Admins-Can-Transfer-Class-Ownership-to-Another-Teacher). |

## 4. Módulos escolares

### Histórias de turma e da escola

Class Story é uma publicação da turma; School Story amplia o alcance à comunidade escolar. Fotos, vídeos, textos e anexos são suportados, e a família recebe ambos no mesmo feed. O conteúdo não é público. Há controle de comentários e permissões de exclusão diferentes para dono, co-professor, autor e gestão. O artigo de colaboração afirma que alunos veem Class Story e não School Story; há linguagem diferente em documentos de privacidade, registrada nas lacunas abaixo. [Stories](https://help.classdojo.com/hc/en-us/articles/211889103-What-is-Class-Story-and-School-Story), [Colaboração](https://help.classdojo.com/hc/en-us/articles/4413208601357-What-are-ClassDojo-s-Collaboration-Features).

Publicação multiturma gera presença do conteúdo em feeds privados separados, com likes, comentários e views isolados por turma. Alterar ou excluir exige tratar cada feed; eventos, demos e turmas pessoais ficam fora desse fluxo. [Multiturma](https://help.classdojo.com/hc/en-us/articles/44246664721677-Posting-to-multiple-Class-Story-feeds).

### Chats: modos diferentes para intenções diferentes

Chats é o nome atual do antigo Messaging. O professor dispõe de conversa individual, grupo com vários participantes, envio em massa para threads individuais e Class Updates unidirecionais. Staff Chats atende conversas entre equipe. Não confundir “enviar para todos” com abrir uma conversa em grupo. [FAQ docente](https://help.classdojo.com/hc/en-us/articles/12218721977229-ClassDojo-Chat-FAQ-for-Teachers).

Class Chat reúne automaticamente famílias da turma e pode ser ligado/desligado pelo professor, sujeito ao controle da escola. Há bloqueio e denúncia de usuários; remover mensagem da interface não equivale a eliminá-la do histórico escolar retido. O canal privado entre famílias é tratado separadamente. [Class Chat](https://help.classdojo.com/hc/en-us/articles/18950884184717-How-to-Create-a-Class-Chat-for-Families-in-your-Class), [Retenção e colaboração](https://help.classdojo.com/hc/en-us/articles/4413208601357-What-are-ClassDojo-s-Collaboration-Features).

Agendamento está documentado em web/iOS/Android; a mensagem futura pode ser removida, mas o artigo manda recriar para alterar. Quiet Hours silencia mensagens familiares em horários escolhidos, com opção de fim de semana; nem toda notificação social é silenciada. Professor vê quando o responsável abriu sua mensagem. Para a família, leitura pelo professor e destaque “urgente” dependem de Plus; urgente também respeita Quiet Hours. [Agendamento](https://help.classdojo.com/hc/en-us/articles/115001668563-How-to-Schedule-a-Message), [Quiet Hours](https://help.classdojo.com/hc/en-us/articles/207359446-How-to-Set-or-Edit-Quiet-Hours), [Leitura e urgência](https://help.classdojo.com/hc/en-us/articles/4411779117197-How-do-Read-Statuses-and-Urgent-Messages-work-on-ClassDojo).

### Portfólio e atividades

O portfólio digital é explicitamente gratuito. Aluno entrega trabalho; professor aprova antes de aparecer à família conectada. Professor pode trocar comentários com aluno antes da aprovação; esses comentários tornam-se visíveis à família depois, podendo ter sido editados durante o processo. Isso cria um estado de trabalho em revisão que precisa ser distinguido de publicação familiar. [Visibilidade do portfólio](https://help.classdojo.com/hc/en-us/articles/360010117191-Who-Can-See-a-Student-s-Portfolio-Posts).

Na web, a atividade tem nome, instrução, formato de resposta — texto, vídeo, foto ou desenho — e seleção de turma inteira ou alunos. Entra em To-Dos, permite acompanhar respostas e arquivar/excluir. A biblioteca Activity ideas oferece modelos adaptáveis. A documentação não comprova um LMS completo com boletim, rubricas institucionais, provas ou planejamento curricular. [Atribuição](https://help.classdojo.com/hc/en-us/articles/360009899492-How-to-Assign-Student-Portfolio-Activities-to-Students), [Biblioteca](https://help.classdojo.com/hc/en-us/articles/4407433265421-How-to-Find-Activity-Ideas-for-Student-Portfolios).

### Pontos, habilidades e relatórios

Skills são categorias de feedback associadas a pontos, com grupos Positive e Needs Work personalizáveis. É possível escolher se famílias/alunos veem todos os pontos, somente os positivos ou nenhum. Separadamente, a web configura a bolha visual como total combinado, separado, saldo escolar ou oculta. O professor exporta relatórios por intervalo. [Skills](https://help.classdojo.com/hc/en-us/articles/202027539-Customize-Add-and-Edit-Skills-Points), [Compartilhamento](https://help.classdojo.com/hc/en-us/articles/115003703466-Show-or-Hide-Points-in-Parent-Reports), [Bolhas](https://help.classdojo.com/hc/en-us/articles/201892639-Class-Display-Settings-for-Points-Separate-Combine-or-Hide-Point-Totals), [Exportação](https://help.classdojo.com/hc/en-us/articles/203478695-View-Points-in-an-Organized-Spreadsheet).

School Points exige que líder/Admin configure pelo menos uma habilidade escolar. Staff verificado pode pontuar qualquer aluno elegível do diretório, inclusive fora de classe ativa. Skills escolares são propagadas às turmas; pontos dados fora da turma entram no painel escolar e não no relatório daquela turma. Há saldo resgatável, reset, CSV e exclusão de neutros do percentual. O FAQ diz não haver notas em pontos escolares nem agregação por houses. Redes parceiras podem bloquear Needs Work institucionalmente. [School Points](https://help.classdojo.com/hc/en-us/articles/28306157542669-School-Point-FAQs-for-School-Leaders), [Política distrital](https://help.classdojo.com/hc/en-us/articles/41557422788109-How-District-Leaders-Can-Enable-or-Disable-Needs-Work-Skills-Districtwide).

### Presença

Attendance registra presente, ausente, atrasado e saída antecipada, individualmente ou em lote. O estado diário é reiniciado à meia-noite; o fuso da conta afeta o comportamento. Aluno ausente não recebe pontos. Uma data já registrada não pode ser removida, embora possa ser editada ou preenchida retroativamente via relatório web. Trata-se de chamada e acompanhamento documentados; não há base nesta coleta para chamá-lo de diário oficial brasileiro ou registro de frequência integrado a qualquer ERP local. [Chamada](https://help.classdojo.com/hc/en-us/articles/203969355-How-to-Take-Attendance), [Ajustes](https://help.classdojo.com/hc/en-us/articles/205517275-How-to-Backdate-or-Edit-Attendance).

### Toolkit

O catálogo anuncia instruções em tela, gerador de grupos, música, medidor de ruído, Think Pair Share, sorteador de aluno, timer e reunião matinal. Dojocast usa o telefone como controle da exibição no computador/quadro. Toolkit aparece na área inferior da sala web e em More na toolbar do app. São utilidades de rotina que aumentam a frequência de uso docente, interpretação estratégica sustentada pelo conjunto de ferramentas. [Catálogo](https://www.classdojo.com/toolkit/), [Localização](https://help.classdojo.com/hc/en-us/articles/115003755026-Where-Can-I-Find-Toolkit).

### Eventos e calendário

Eventos podem conter vagas com título, descrição e capacidade, além de lembretes. Família ou professor pode inscrever-se; uma família não remove a inscrição da outra. Participantes veem primeiro nome e inicial de sobrenome de quem ocupou vaga. O FAQ detalha web/iOS, mas não é prova de indisponibilidade no Android. O calendário permite assinatura por Google/Apple: somente próximos eventos, alterações fluem do ClassDojo para o calendário; mudanças externas não voltam. O guia profissional não cobre todo o fluxo familiar mostrado nas capturas. [Inscrições](https://help.classdojo.com/hc/en-us/articles/28612738584845-Event-Signups-FAQ), [Sync](https://help.classdojo.com/hc/en-us/articles/38511323399949-Turn-on-ClassDojo-Calendar-Syncing), [capturas 023–030](/Users/kelviorocha/Documents/ChatGPT/classoss.app/research/classdojo/07-telas-001-050.md).

### Tradução e criação com Canva

A ajuda familiar descreve See translation em mensagens e legendas quando o idioma da conta difere do professor. A página docente de 2026 anuncia tradução automática para mais de 190 idiomas. A presença de português na interface é confirmada na loja brasileira; 190+ não deve ser interpretado como quantidade de idiomas da interface. A experiência exata de tradução deve ser validada por conta e versão. [Ajuda de tradução](https://help.classdojo.com/hc/en-us/articles/205189853-Translate-Messages-and-Story-Posts), [Teachers 2026](https://www.classdojo.com/teachers/), [App Store Brasil](https://apps.apple.com/br/app/classdojo/id552602056).

Canva tem integração nativa no compositor de Class/School Story para compartilhar designs sem download intermediário. Requer habilitar a integração e autenticar uma conta Canva; a ajuda informa **liberação gradual**, então não é universal. [Integração Canva](https://help.classdojo.com/hc/en-us/articles/43648111556109-How-to-Connect-and-Disconnect-to-Canva).

## 5. Rede: provisionamento, política e auditoria

Rostering importa SIS e sincroniza diariamente alunos, turmas, matrículas, equipe e famílias. Nesse modo, o SIS é a origem do diretório estudantil: staff não cria/remove alunos do diretório manualmente, mas ainda ajusta participação em turmas e determinados vínculos. Há preservação e migração de conexões, não apenas upload de lista. Profissionais removidos do SIS deixam a escola. [Visão geral](https://help.classdojo.com/hc/en-us/articles/42698608734861-Rostering-Overview), [FAQ operacional](https://help.classdojo.com/hc/en-us/articles/36575120609165-Rostering-FAQs-for-School-Staff).

Edlink aparece como subprocessador de integração; o guia documenta fonte SFTP e formato OneRoster. Isso comprova um caminho técnico, sem comprovar suporte comercial a todo SIS brasileiro. SSO obrigatório usa Google ou Microsoft, é habilitado pela equipe ClassDojo e exige cuidado com redes que têm múltiplos domínios. [Edlink](https://help.classdojo.com/hc/en-us/articles/46075512462861-Rostering-FAQs-for-District-Leaders), [OneRoster/SFTP](https://help.classdojo.com/hc/en-us/articles/46076054253069-How-to-Add-a-New-Data-Source-to-Edlink-Integration), [Mandatory SSO](https://help.classdojo.com/hc/en-us/articles/46074941524749-Staff-Mandatory-SSO-FAQ-for-District-Leaders).

District Announcements envia comunicados unidirecionais por app/email e, conforme parceria/habilitação, SMS e voz. Há listas padrão/customizadas, anexos e publicação em Facebook Pages administradas pelo emissor. SMS/voz consomem créditos por destinatário. O artigo também contém uma referência a SMS futuro; a evidência sustenta capacidade documentada e condicionada, não disponibilidade geral sem custo adicional. [FAQ de anúncios](https://help.classdojo.com/hc/en-us/articles/38251624384269-District-Announcements-FAQ).

A página comercial afirma gratuidade para parceiros e admite add-ons pagos. Ainda mantém uma lista de recursos com rótulo de chegada na volta às aulas de 2026, incluindo dashboards, portal, atendimento a adolescentes e mensagens. Ter manual operacional atualizado é evidência mais forte de existência do fluxo do que um anúncio, mas não confirma acesso para qualquer escola. [Oferta e roadmap](https://www.classdojo.com/districts/).

### Chats com alunos mais velhos

O recurso documentado exige escola rostered de Partner District. Grades 9–12 podem conversar diretamente com equipe da turma; grades 6–8 precisam de responsável conectado no thread. Rede, escola e turma controlam a habilitação. Alunos não conversam entre si sem professor. Chats estudantis são analisados para certos riscos de segurança e lideranças autorizadas podem ver/exportar inclusive excluídos. **É uma camada de secundário; não representa a experiência padrão da educação infantil.** [Student Messaging](https://help.classdojo.com/hc/en-us/articles/42702434157069-Student-Messaging-for-grades-6-12-FAQ-For-Teachers-and-School-Leaders).

## 6. Jornadas e telas comprovadas por documentação

Os nomes a seguir são rótulos funcionais reproduzidos de guias, não inspeção atual de todas as interfaces. A mesma jornada pode ter layout distinto por plataforma, idade, versão e rollout.

| Jornada | Sequência de telas/estados documentados | Resultado e dependência |
|---|---|---|
| **Professor ou funcionário inicia** | Seletor Teacher → dados → papel School Staff se aplicável → busca de escola → pedido de ingresso → primeira turma/co-professores/alunos ou dashboard/demo. | Aprovação institucional pode continuar pendente. [Cadastro](https://help.classdojo.com/hc/en-us/articles/202793835-Create-a-Teacher-or-School-Staff-Account). |
| **Líder inicia** | School Leader → email/dados/título/papel → busca da escola → Join → aprovação por líder/Admin existente ou suporte. | Não se deve liberar gestão só porque alguém escolheu “diretor”. [Guia](https://help.classdojo.com/hc/en-us/articles/207811036). |
| **Instituição valida staff** | Email verificado → convite ou pedido → autoaprovação por domínio se habilitada, aprovação interna ou suporte com comprovação. | Vínculo aprovado destrava escola/diretório/Stories escolares. [School Approval](https://help.classdojo.com/hc/en-us/articles/211889043-How-do-I-get-my-Teacher-or-School-Staff-account-School-Approved). |
| **Criação de turma** | + New Class → nome/ano → convite de co-professores → Add Students → lista importada ou pesquisa no diretório → Save. | Reutilizar aluno pode trazer conexões familiares existentes. [Criar/compartilhar](https://help.classdojo.com/hc/en-us/articles/360029166532-How-School-Leaders-Can-Create-and-Share-a-Class). |
| **Família entra** | Parent → email/Google, Apple no iOS → dados → código ou Find your teacher → pedido pendente ou conexão por convite. | Conta gratuita; relação aprovada ou convite individual sustenta acesso. [Cadastro familiar](https://help.classdojo.com/hc/en-us/articles/205417305-Create-a-Parent-Account). |
| **Família conecta criança** | Código individual de 8/9 caracteres ou link/QR/convite email/SMS/busca → confirmação → New Class Connection no feed. | Link e busca exigem aceite do professor; código e convite têm contexto próprio. [Vínculo](https://help.classdojo.com/hc/en-us/articles/360050894111-How-Do-I-Connect-to-My-Child-s-Class). |
| **Aluno pequeno acessa** | QR coletivo/individual ou código → seleção de nome quando coletivo; alternativamente Google web, link individual ou alternância da conta familiar. | Código texto expira em três horas. [Login](https://help.classdojo.com/hc/en-us/articles/115004688443-How-Students-can-Log-in-to-ClassDojo). |
| **Aluno realiza trabalho** | Home → To Do → Start → atividade → Portfolio com rascunhos/concluídos/aprovados; avatar e turmas na Home. | A entrega é diferente da aprovação e publicação à família. [Tela estudantil](https://help.classdojo.com/hc/en-us/articles/360031432991-What-Do-Students-See-When-They-Access-Their-Accounts). |
| **Professor prepara atividade** | Turma → Portfolios → Create activity → título/instruções/formato/público → Assign to class → respostas por aluno. | Guia mostra criação na web. [Atividades](https://help.classdojo.com/hc/en-us/articles/360009899492-How-to-Assign-Student-Portfolio-Activities-to-Students). |
| **Professor faz chamada/corrige** | Turma → Attendance → estados por aluno → Save; para passado, Options → View reports → Attendance report → data → Record attendance. | Registro pode ser corrigido, não limpo. [Chamada](https://help.classdojo.com/hc/en-us/articles/203969355-How-to-Take-Attendance), [Correção](https://help.classdojo.com/hc/en-us/articles/205517275-How-to-Backdate-or-Edit-Attendance). |
| **Líder acompanha escola** | Home/Insights; All Stories/School Story; Directory com Staff/Students/Classes; Chats; Points. | Cada área tem escopo institucional e ações próprias. [Visão do líder](https://help.classdojo.com/hc/en-us/articles/207813176-What-Can-School-Leaders-See-and-Do). |
| **Rede audita mensagens** | School Switcher → District Portal → Message Review → escola → pessoa/período → thread → Export → anexos opcionais → email com ZIP. | Web e Administrator; link de download expira em 24h; chats privados família-família excluídos. [Message Review](https://help.classdojo.com/hc/en-us/articles/47523441033101-How-to-View-and-Export-Message-History-for-District-Leaders). |

## 7. Segurança de acesso que afeta o produto

As barreiras visíveis incluem verificação de email, aprovação de vínculo profissional, convites/conexões familiares, controles de comentários, isolamento de portfólio e SSO institucional. São requisitos funcionais: determinam quem vê conteúdo e quem pode operar a instituição. Não substituem avaliação jurídica brasileira nem auditoria técnica. [Aprovação](https://help.classdojo.com/hc/en-us/articles/211889043-How-do-I-get-my-Teacher-or-School-Staff-account-School-Approved), [Portfólio](https://help.classdojo.com/hc/en-us/articles/360010117191-Who-Can-See-a-Student-s-Portfolio-Posts), [SSO](https://help.classdojo.com/hc/en-us/articles/46074941524749-Staff-Mandatory-SSO-FAQ-for-District-Leaders).

A própria documentação reconhece que QR/código coletivo permite que a criança escolha outro nome da lista e acesse o portfólio correspondente. QR e links individuais são alternativas para reduzir esse risco. Projetar autenticação infantil exige equilibrar autonomia, dispositivos compartilhados e privacidade; não basta copiar um seletor de avatar. [Visibilidade e risco do login coletivo](https://help.classdojo.com/hc/en-us/articles/4412479507085-What-Logged-in-Student-Users-and-Outside-School-Child-User-s-Information-Can-be-Viewed-by-Other-Logged-in-ClassDojo-Users-).

## 8. Gratuito, familiar pago e condicionado

- **Núcleo escolar:** a comunicação docente, Stories, pontos, utilidades e portfólio são apresentados como parte da oferta escolar gratuita; o portfólio e Toolkit possuem afirmações específicas de gratuidade. Isso não implica que todo produto da empresa seja gratuito. [Teachers](https://www.classdojo.com/teachers/), [Portfólio](https://help.classdojo.com/hc/en-us/articles/360010117191-Who-Can-See-a-Student-s-Portfolio-Posts), [Toolkit](https://www.classdojo.com/toolkit/).
- **Família básica versus Plus:** acesso básico a pontos compartilhados cobre duas semanas; Plus amplia a 365 dias e adiciona insights. Leitura pelo professor e urgência são outros exemplos pagos. [Visibilidade](https://help.classdojo.com/hc/en-us/articles/4412479507085-What-Logged-in-Student-Users-and-Outside-School-Child-User-s-Information-Can-be-Viewed-by-Other-Logged-in-ClassDojo-Users-), [Chats Plus](https://help.classdojo.com/hc/en-us/articles/4411779117197-How-do-Read-Statuses-and-Urgent-Messages-work-on-ClassDojo).
- **Rede/parceria:** SIS, controles centrais, Student Messaging e canais adicionais não devem ser prometidos como funções de uma conta docente recém-criada. Existem elegibilidade e negociação operacional. [Rostering](https://help.classdojo.com/hc/en-us/articles/42698608734861-Rostering-Overview), [Student Messaging](https://help.classdojo.com/hc/en-us/articles/42702434157069-Student-Messaging-for-grades-6-12-FAQ-For-Teachers-and-School-Leaders), [Districts](https://www.classdojo.com/districts/).

## 9. Lacunas, divergências e implicações para o fundador

**Divergências não resolvidas:** o guia de colaboração exclui School Story da visão estudantil, enquanto textos de privacidade mencionam comentários/likes estudantis também nesse contexto. A página comercial de Districts mantém roadmap de 2026 e páginas operacionais já mostram alguns desses fluxos. A página docente chama Student Messaging de piloto selecionado. Tradução aparece manual em um guia e automática em marketing recente. Tratar como variação de público/rollout ou desatualização possível; não escolher arbitrariamente uma única regra universal. [Colaboração](https://help.classdojo.com/hc/en-us/articles/4413208601357-What-are-ClassDojo-s-Collaboration-Features), [Visibilidade](https://help.classdojo.com/hc/en-us/articles/4412479507085-What-Logged-in-Student-Users-and-Outside-School-Child-User-s-Information-Can-be-Viewed-by-Other-Logged-in-ClassDojo-Users-), [Teachers](https://www.classdojo.com/teachers/), [Districts](https://www.classdojo.com/districts/).

**Não comprovado nesta coleta:** matriz integral de permissões de rede; paridade de todos os módulos em iOS/Android; contratos e disponibilidade do Districts no Brasil; integrações com ERPs escolares brasileiros; WhatsApp nativo; desempenho offline; esquema completo de todas as telas; operação de IA Sidekick em contas brasileiras. A página de Districts cita Sidekick, porém faltou aprofundamento operacional para mapeá-lo com o mesmo grau dos módulos acima. Falha técnica de uma URL não deve ser interpretada como ausência do produto.

**Inferências estratégicas para infantil e anos iniciais:**

1. O primeiro laço de valor é professor registra/compartilha → família acompanha/responde → criança recebe reconhecimento ou tem trabalho documentado. Rotinas curtas e retorno familiar parecem mais centrais que uma grade extensa de módulos administrativos.
2. A dificuldade subestimada está nos vínculos: dois responsáveis, irmãos, professor em várias escolas, especialistas como co-professores, saída de funcionário, avanço anual e transferência de turma. O concorrente já possui mecanismos explícitos para muitos desses casos.
3. Stories, comunicado unidirecional, conversa privada e conversa comunitária são objetos distintos. Fundi-los em um único chat cria decisões de audiência e moderação que o produto precisa resolver.
4. “Aluno” nos anos iniciais pode ser uma presença no cadastro docente antes de ser uma pessoa autenticada. Conta infantil, consentimento, dispositivo compartilhado e publicação aprovada são etapas diferentes.
5. Para comparar uma proposta brasileira, separar recurso comprovado, adequação à rotina local e oportunidade ainda não validada. Esta pesquisa mostra capacidades do ClassDojo; não prova que escolas brasileiras desejam reproduzi-las.

Evidências e catálogo de **58 fontes substantivas oficiais**: [product-evidence.md](/Users/kelviorocha/Documents/ChatGPT/classoss.app/competitor-profiles/raw/classdojo/2026-10-18/product-evidence.md). As referências de captura do usuário pertencem ao catálogo de screenshots; devem complementar, e não ser confundidas com, o retrato documental desta data.


---

Parte 3 de 9

# ClassDojo — modelo de negócios, assinaturas e preços

**Referência da pesquisa:** 18/10/2026. **Escopo:** fontes públicas, sem criar conta, iniciar teste ou comprar. Preços são observações de catálogo; disponibilidade e elegibilidade no checkout podem variar. Capturas fornecidas pelo usuário são evidência de uma versão específica, separada da consulta atual às lojas.

## Como o negócio funciona

O ClassDojo distribui gratuitamente a plataforma escolar e vende serviços adicionais às famílias. A empresa afirma que o Plus, lançado em 2019, ajuda a financiar a operação gratuita. Mensagens, Portfólios, Class Story e School Story fazem parte do núcleo gratuito. Isso não significa que todos os produtos da marca sejam gratuitos nem que exista uma única assinatura. [Carta dos fundadores](https://www.classdojo.com/en-gb/aboutplus/?redirect=true), [FAQ do Plus](https://help.classdojo.com/hc/en-us/articles/360018137732).

A central oficial afirma que o ClassDojo **não permite anunciantes terceiros e não vende informações de professores, responsáveis ou alunos**. Essa é a política declarada pela empresa para seu modelo de negócios; não é uma auditoria independente de todas as operações ou parcerias. [Como o ClassDojo se mantém gratuito](https://help.classdojo.com/hc/en-us/articles/205924206-How-is-ClassDojo-free-for-all-schools).

| Camada | Quem contrata/paga | O que monetiza | Situação observada |
|---|---|---|---|
| ClassDojo escolar | Escola/professor/família usa gratuitamente | Distribuição, relacionamento e uso recorrente | Ativo; compromisso de gratuidade do núcleo |
| Plus Basic / Scholar | Responsável familiar | Recursos adicionais de comunicação, memória, hábitos e aprendizagem | Ativo; dois níveis confirmados |
| Dojo Islands Adventure Pass | Responsável familiar | Benefícios adicionais no jogo em casa | Ativo; assinatura própria |
| Dojo Sparks | Responsável familiar | Programa de alfabetização em inglês | Ativo; assinatura independente documentada |
| Dojo Math | Responsável familiar | Prática adaptativa de matemática | Ativo na comunicação oficial; assinatura documentada, preço não confirmado |
| Dojo Tutor | Responsável familiar | Aulas online com professores/tutores | Ativo; cobrança recorrente semanal |
| Adicionais para distritos | Distrito/rede escolar | Suporte/serviços adicionais | Ofertados oficialmente; escopo comercial e preços incompletos |
| Dojo Shop | Comprador de produtos físicos | Camisetas, meias e outros itens | Loja ativa; participação na receita desconhecida |

As fontes específicas de cada linha aparecem nas seções seguintes. **Não existe divulgação pública suficiente para ordenar essas linhas por receita, margem ou lucro.**

## Plus: divisão entre Basic e Scholar

A FAQ inglesa atual identifica expressamente **Homework Helper, Magic Books e Member Perks como recursos do nível Scholar**. Os demais recursos listados são pontos/recompensas ilimitados em casa, relatórios ampliados, Memories, mensagens aprimoradas e sincronização de calendário. O documento foi atualizado em 14/08/2026 no metadado público da central. [FAQ oficial atual](https://help.classdojo.com/hc/en-us/articles/360018137732).

| Benefício | Basic | Scholar | Evidência / limite |
|---|---|---|---|
| Relatórios detalhados de feedback/progresso | Sim | Sim | FAQ e comparação visual |
| Histórico de fotos/Memories | Sim | Sim | Na captura, “Unlimited photo history” |
| Mensagens aprimoradas | Sim | Sim | Recibos de leitura, urgência e agendamento aparecem na oferta oficial |
| Sincronização de calendário pessoal | Sim | Sim | FAQ e captura |
| Pontos e recompensas em casa | Sim | Incluídos no conjunto Plus | FAQ; não afetam os pontos escolares |
| Ajuda com tarefa por foto | Cadeado na captura | Sim | FAQ chama de “Scholar tier” |
| Livros interativos Magic Books | Cadeado na captura | Sim | FAQ chama de “Scholar tier” |
| Member Perks | Comunicação divergente | FAQ atual os atribui a Scholar | Captura mostra checks esmaecidos para ambos; confirmar oferta individual |

A tabela combina a FAQ com as **telas #105, #108 e #109** do material fornecido. Na #105 a conta é descrita como Basic e os dois recursos acadêmicos estão bloqueados; a #108 compara os níveis e exibe **$99.99 cobrado anualmente** pelo Scholar. O símbolo `$` sozinho não identifica o país. A tela #146 permite ler a versão **17.44.0-12987**; isso documenta aquela interface, não a oferta brasileira de outubro de 2026. [Captura #108](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244526.jpg), [captura #146](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244573.jpg).

Há diferença de atualização entre idiomas: a FAQ em português ainda descreve o Criador de Monstrinhos entre os benefícios, enquanto a inglesa apresenta a divisão Scholar. A landing usa contagens de livros diferentes entre corpo e FAQ; por isso, “biblioteca de livros interativos” é a descrição mais estável. [FAQ em português](https://help.classdojo.com/hc/pt-br/articles/360018137732-Perguntas-Frequentes-sobre-o-ClassDojo-Plus), [oferta Plus](https://www.classdojo.com/en-us/plus/).

### Cobertura familiar

Uma assinatura Plus pode ser compartilhada com **até três outras contas de responsáveis**, e o compartilhamento disponibiliza Plus para os alunos ligados a essas contas. A cobertura não é uma licença por sala ou uma cobrança por aluno da turma. Também é possível adicionar em casa irmãos que não usam o produto na escola, após o vínculo escolar inicial exigido pela documentação. [Compartilhamento](https://help.classdojo.com/hc/en-us/articles/14784917253389-How-Can-I-Share-my-ClassDojo-Plus-Subscription), [adicionar crianças](https://help.classdojo.com/hc/en-us/articles/14784785722381-Plus-Add-Additional-Children-to-Your-ClassDojo-Plus-Account).

O catálogo Apple marca `isFamilyShareable: false`. Isso se refere ao mecanismo **Family Sharing da Apple**, e não invalida o compartilhamento familiar implementado dentro do ClassDojo. São permissões distintas, observadas nas fontes primárias.

## Preços iOS: Brasil e EUA

A lista visual da App Store contém vários itens chamados “ClassDojo Plus Basic” sem informar a duração. Para evitar adivinhação, foram consultados os dados públicos do catálogo Apple, incluindo `id`, `offerName`, moeda, preço e `recurringSubscriptionPeriod`. `P1M` significa um mês, `P1Y` um ano e `P6M` seis meses. Os arquivos JSON originais estão preservados em `competitor-profiles/raw/classdojo/2026-10-18/business-snapshots/`.

### SKUs equivalentes confirmados nos dois países

| Plano/SKU Apple | Brasil | EUA | Periodicidade confirmada | Teste no catálogo |
|---|---:|---:|---|---|
| Basic — `1330600759`, `afterschool.monthly` | **R$ 59,90** | **US$ 9,99** | Mensal | 7 dias |
| Basic — `1382870714`, `afterschool.annual` | **R$ 499,90** | **US$ 69,99** | Anual | 7 dias |
| Scholar — `6749009044`, `plus_academic.monthly` | **R$ 99,90** | **US$ 14,99** | Mensal | 7 dias |
| Scholar — `6748961394`, `plus_academic.annual` | **R$ 599,90** | **US$ 99,99** | Anual | 7 dias |

Fontes primárias: [App Store Brasil](https://apps.apple.com/br/app/classdojo/id552602056), [App Store EUA](https://apps.apple.com/us/app/classdojo/id552602056), [catálogo público Apple BR](https://apps.apple.com/api/apps/v1/catalog/br/apps/552602056?platform=web&views=top-in-app-purchasables&l=pt-br), [catálogo público Apple US](https://apps.apple.com/api/apps/v1/catalog/us/apps/552602056?platform=web&views=top-in-app-purchasables&l=en-us), [SKU Scholar mensal US](https://apps.apple.com/api/apps/v1/catalog/us/in-apps/6749009044?platform=web&l=en-us), [SKU Scholar anual US](https://apps.apple.com/api/apps/v1/catalog/us/in-apps/6748961394?platform=web&l=en-us).

Esses são preços efetivamente publicados para SKUs específicos, **não uma promessa de que todo novo usuário verá todos eles**. O ClassDojo orienta a consultar os valores no app. Não foi verificado o preço de um checkout web ou Android para uma conta brasileira.

### Outras variantes brasileiras publicadas

| SKU Apple | Nome de produto abreviado | Preço BR | Intervalo | Teste observado |
|---|---|---:|---|---|
| `1482799799` | Basic `afterschool.annual3` | R$ 249,90 | Anual | 7 dias |
| `1461346210` | Basic `afterschool.biannual` | R$ 127,90 | **6 meses** | 7 dias |
| `1363566605` | Basic `afterschool.monthly.299` | R$ 44,90 | Mensal | 7 dias |
| `1439260566` | Basic `premium.monthly.799.no_trial` | R$ 40,90 | Mensal | Sem desconto introdutório no retorno |
| `1485609891` | Basic `beyondschool.monthly.30day` | R$ 40,90 | Mensal | **7 dias**, apesar do nome interno |
| `1650436472` | Basic `afterschool.annual4` | R$ 1.499,90 | Anual | Sem desconto introdutório no retorno |

Fonte: mesmo [catálogo Apple BR](https://apps.apple.com/api/apps/v1/catalog/br/apps/552602056?platform=web&views=top-in-app-purchasables&l=pt-br). A designação `biannual` pode confundir; o campo de duração confirma semestre. O nome `30day` não prova teste de trinta dias: nesse retorno, o desconto possui `P7D`.

Nos EUA, também foram observadas variantes Basic mensais de **US$ 6,99, US$ 7,99, US$ 8,99 e US$ 10,99**, além de US$ 9,99. Alguns identificadores contêm explicitamente `us_price_test_feb2024`, sustentando a existência de SKUs de teste de preço. Isso **não prova que o experimento continue ativo**, nem permite classificar automaticamente cada SKU como “legado”, promoção ou oferta corrente universal. A disponibilidade por usuário permanece desconhecida. [Catálogo Apple US](https://apps.apple.com/api/apps/v1/catalog/us/apps/552602056?platform=web&views=top-in-app-purchasables&l=en-us).

### Preços históricos e ofertas

Em julho de 2022, a Forbes descreveu Plus a **US$ 7,99/mês ou US$ 59,99/ano**. São valores históricos publicados pela imprensa, que não substituem o catálogo atual. Um artigo oficial antigo sobre reajustes de assinantes dos EUA (`23430793537293`) hoje redireciona para acesso restrito; valores de **US$ 15,49/mês e US$ 109,99/ano** repetidos em sites de terceiros não foram revalidados na fonte original nesta pesquisa e **não são usados como preço atual**. [Forbes, 2022](https://www.forbes.com/sites/alexkonrad/2022/07/21/classdojo-tencent-backed-unicorn-launches-education-virtual-world/), [URL oficial antiga indisponível](https://help.classdojo.com/hc/en-us/articles/23430793537293-ClassDojo-Plus-Updates-for-Existing-Members-in-the-United-States).

Os termos permitem promoções com valores e recursos específicos por destinatário. Não foi encontrada uma promoção global comprovadamente aplicável a qualquer família brasileira. O catálogo comprova variantes, não a segmentação comercial de cada uma. [Termos de recursos premium](https://www.classdojo.com/premium-features-terms/).

## Teste, renovação, cancelamento e reembolso do Plus

- A oferta pública divulga **sete dias de teste**. Member Perks não podem ser resgatados durante esse período. [Landing do Plus](https://www.classdojo.com/en-us/plus/).
- A assinatura se renova automaticamente até cancelamento; alterações de preço podem valer na renovação, após notificação. Cancelar interrompe cobranças futuras e mantém o acesso pelo período pago. [Termos premium](https://www.classdojo.com/premium-features-terms/).
- A gestão depende do provedor: **Stripe/web, Apple ou Google Play**. O caminho começa em configurações da conta, ClassDojo Plus, e gestão da assinatura. A cobrança pode ocorrer até 24 horas antes da renovação; excluir a conta não cancela a assinatura. [Cancelamento oficial](https://help.classdojo.com/hc/en-us/articles/14785041088013-How-to-Cancel-your-ClassDojo-Plus-Subscription).
- Pedidos de reembolso de Stripe/Google Play são tratados pelo ClassDojo; os da App Store são solicitados à Apple. A documentação não promete reembolso automático para qualquer cancelamento. [Reembolsos](https://help.classdojo.com/hc/en-us/articles/14783950412813-Can-I-Get-a-Refund-for-My-ClassDojo-Plus-Subscription).

Nas capturas fornecidas, a #146 mostra um bloqueio de exclusão enquanto há assinatura ativa, pedindo primeiro cancelá-la. É um comportamento observado naquela versão, coerente com a separação entre apagar conta e encerrar cobrança; não foi reproduzido em conta real.

## Dojo Islands: Adventure Pass e economia do jogo

**Há monetização efetiva e documentada do jogo por uma assinatura opcional para uso em casa.** Adventure Pass acrescenta pets, Mystery Island, áreas de construção, botas-foguete e trajes especiais. O jogo básico continua gratuito. Na sala de aula, a empresa afirma que nem o conteúdo pago nem os convites à assinatura são exibidos. [Apresentação do Adventure Pass](https://www.classdojo.com/dojo-islands/adventure-pass/).

| Modalidade do Adventure Pass | Preço publicado em dólar | Teste publicado |
|---|---:|---|
| Semanal | US$ 3,99 por semana | 3 dias |
| Mensal | US$ 9,99 por mês | 7 dias |
| Anual | US$ 59,99 por ano | 7 dias |

O plano se vincula ao responsável e cobre as crianças listadas na conta. O teste converte automaticamente em cobrança se não for cancelado. O cancelamento mantém acesso até o fim do período. A criança pode usar “Ask My Parent” em casa, mas a compra exige autorização adulta. São condições oficiais do Adventure Pass; não se deve confundi-lo com Plus. [FAQ e preços](https://help.classdojo.com/hc/en-us/articles/44407090226189-Dojo-Islands-Subscription-Adventure-Pass-FAQ).

O **aplicativo separado Dojo Islands: Build & Play** publica na App Store brasileira **Adventure Pass Weekly por R$ 24,90, Monthly por R$ 59,90 e Annual por R$ 399,90**. A periodicidade aparece no próprio nome dos produtos. Esses valores de iOS Brasil são distintos dos valores em dólar da FAQ; não se deve converter uma tabela para substituir a outra. [App Store Brasil — Dojo Islands](https://apps.apple.com/br/app/dojo-islands-build-play/id6754276585).

O ClassDojo possui termos para moeda e bens virtuais. Isso demonstra uma estrutura contratual para essas transações, mas **não comprova, sozinho, venda atual de pacotes de moedas por dinheiro, marketplace aberto de criadores ou receita de microtransações**. O produto pago comprovado nesta consulta é o Pass. [Termos virtuais](https://www.classdojo.com/virtual-tos/). Não foi iniciado um checkout para confirmar elegibilidade individual das ofertas.

## Dojo Sparks: produto ativo, assinatura própria e divergência de teste

Sparks é um programa de leitura com reconhecimento de fala para crianças pequenas, usado no app móvel em casa. A FAQ confirma **assinatura independente de Plus**, acesso para até **três crianças** e disponibilidade **em inglês**. Não foi encontrada evidência de encerramento. [FAQ dos responsáveis](https://help.classdojo.com/hc/en-us/articles/36245670598541-Dojo-Sparks-FAQ-for-Parents).

O SKU Apple US `6744416183`, `com.classdojo.storekit.sparks.monthly2`, publica **US$ 9,99/mês**, com **sete dias** de teste introdutório e grupo de assinatura `Dojo Sparks`, separado de `ClassDojo Plus`. O retorno original está salvo em `apple-us-iap.json`. A landing atual, por sua vez, promete **30 dias de teste e garantia de devolução** e diz que Sparks faz parte de uma assinatura ClassDojo, sem identificar o pacote. Isso pode refletir canais/ofertas distintos ou documentação fora de sincronia; não comprova inclusão de Sparks em todo Basic ou Scholar. [Catálogo US](https://apps.apple.com/api/apps/v1/catalog/us/apps/552602056?platform=web&views=top-in-app-purchasables&l=en-us), [landing do Sparks](https://www.classdojo.com/sparks/).

O cancelamento também varia entre Stripe, Apple e Google Play; apagar o app ou a conta não substitui encerrar a assinatura. [Cancelamento Sparks](https://help.classdojo.com/hc/en-us/articles/36246607940109-How-to-Cancel-your-Dojo-Sparks-Subscription). Preço brasileiro e anual atual não confirmados por fonte primária nesta pesquisa.

## Dojo Math

A página oficial para famílias promove prática de matemática adaptativa e direciona a entrada à área de responsáveis. A busca pública da central retornou o artigo **“How to Cancel Your Dojo Math Subscription”**, atualizado em **09/07/2026**: ele documenta gestão pela Apple, cobrança até 24 horas antes da renovação e acesso até o final do período. Portanto, existe evidência primária de produto e de assinatura, mas **preço, duração dos planos, cobertura familiar e eventual bundle não foram confirmados**. [Página para famílias](https://www.classdojo.com/families/), [artigo Math](https://help.classdojo.com/hc/en-us/articles/45536743992717-How-to-Cancel-Your-Dojo-Math-Subscription).

O artigo Math não abriu pelo leitor web, mas seu conteúdo completo foi retornado, sem autenticação, pela busca pública oficial e preservado em `help-search.json` e `45536743992717.txt`. Essa limitação de acesso está registrada para reprodução.

## Dojo Tutor: aulas e recorrência semanal

Dojo Tutor aparece como programa pago ativo na oferta oficial distrital. A central publica os seguintes **intervalos em dólares por aula**, condicionados a duração, perfil do tutor, frequência e horário; não são preço único mundial. [Oferta distrital](https://www.classdojo.com/en-us/districts/), [preços oficiais Tutor](https://tutor-help.classdojo.com/hc/en-us/articles/38422325579021-Dojo-Tutor-Pricing).

| Formato | Tutor qualificado | Professor certificado de sala de aula |
|---|---:|---:|
| Individual, 25 minutos | US$ 21–25 | US$ 28–35 |
| Individual, 55 minutos | US$ 35–40 | US$ 48–58 |
| Grupo, 25 minutos | US$ 10 por sessão | Mesma faixa publicada, sem segmentação |
| Grupo, 55 minutos | US$ 20 por sessão | Mesma faixa publicada, sem segmentação |

A cobrança da assinatura ocorre **semanalmente e antecipadamente**, por aulas nos próximos sete dias. A central prevê devolução da aula experimental se a experiência não agradar, mediante pedido; isso não equivale a teste gratuito. [FAQ de cobrança](https://tutor-help.classdojo.com/hc/en-us/articles/26283441383053-Billing-FAQs).

É possível alterar frequência, duração e agenda pelo painel. A política atual permite, em geral, reembolso de aulas regulares canceladas com mais de 24 horas de antecedência; com menos de 24 horas, geralmente não há reembolso. [Gestão da assinatura](https://tutor-help.classdojo.com/hc/en-us/articles/41303150814093-How-to-manage-your-Dojo-Tutor-subscription), [diretrizes para famílias](https://tutor-help.classdojo.com/hc/en-us/articles/48745168187533-Family-Guidelines-Creating-a-Safe-Respectful-Successful-Tutoring-Experience).

Não há confirmação nesta pesquisa de operação local em português, preço em reais, participação do ClassDojo no valor pago por aula, lucro do programa ou número atual de alunos/tutores pagantes. **Não deve ser descrito como descontinuado**: documentação de preços, cobrança e operação permanece ativa.

## Receita escolar adicional e merchandising

A página distrital afirma que **5% das famílias optam por premium** e que existem **adicionais pagos para o “1 em 10” distritos que necessitam de suporte extra**. A plataforma distrital central continua sendo apresentada como gratuita. Os percentuais são declarações comerciais sem denominador/data/coorte auditados; “1 em 10” não prova que 10% de todos os distritos clientes estejam pagando. [Página oficial para distritos](https://www.classdojo.com/en-us/districts/), [one-pager oficial](https://static.classdojo.com/img/2025/08/classdojo-1pager-v3.pdf).

ClassDojo Websites é outro serviço institucional oficialmente promovido, construído sobre CatapultCMS, com alegação de custo menor que um fornecedor separado e CTA de demonstração. Não há tabela pública de preço nem evidência suficiente para afirmar exatamente quais contratos/add-ons o incluem. [Anúncio oficial, 25/06/2026](https://essential.classdojo.com/your-district-tells-a-story-every-day-is-your-website-telling-it/).

A **Dojo Shop** vende produtos de ClassDojo, Islands, Sparks e Tutor. Foram observados camiseta Mentor a **US$ 9,50** e meias Dojo Islands a **US$ 16**; também há itens de baixo valor ou gratuitos. A existência da loja comprova comércio, não sua materialidade financeira nem disponibilidade de envio ao Brasil. [Loja oficial](https://shop.classdojo.com/).

## Receitas, lucro, funding e valuation: o que é possível afirmar

| Informação | Evidência | Como interpretar |
|---|---|---|
| Monetização introduzida em 2019 | Fundadores afirmam lançamento do Plus naquele ano | Marco histórico; não mede receita atual |
| Lucratividade após introdução do serviço pago e forte crescimento em 2020 | Comunicado da própria empresa em janeiro de 2021 | Declaração histórica da empresa, sem demonstrações financeiras públicas anexas |
| Receita anualizada acima de US$ 30 milhões em 2022 | **Estimativa da Forbes**, não valor divulgado pela empresa | Não é receita auditada, receita de 2026 nem breakdown por produto |
| Rodada de US$ 125 milhões e valuation de US$ 1,25 bilhão | Reportagem Forbes publicada em julho de 2022, descrevendo fechamento no setembro anterior | Capital captado e avaliação societária; não faturamento |
| Mais de 1 milhão de famílias “upgraded” | Página oficial Plus | Sinal comercial; não informa necessariamente assinaturas ativas hoje |
| Receita, ARR/MRR e lucro em 2026 | Não encontrados em divulgação primária verificável | **Desconhecidos** |

Fontes: [fundadores](https://www.classdojo.com/en-gb/aboutplus/?redirect=true), [comunicado ClassDojo, 2021](https://www.prnewswire.com/news-releases/as-education-shifts-online-classdojo-serves-51-million-students-worldwide-announces-profitability-and-new-solo-capitalist-funding-301216471.html), [Forbes, 2022](https://www.forbes.com/sites/alexkonrad/2022/07/21/classdojo-tencent-backed-unicorn-launches-education-virtual-world/), [Plus atual](https://www.classdojo.com/en-us/plus/).

O status de lucro mudou no tempo: a mesma reportagem de 2022 registra que a empresa estava perdendo dinheiro ao investir em crescimento. Portanto, a notícia de lucratividade de 2021 não sustenta “empresa lucrativa atualmente”. Também não foi localizado um novo valuation transacional primário de 2026; repetir a marca de 2022 como avaliação atual seria impreciso.

Bases comerciais exibem totais de funding conflitantes — aproximadamente US$ 191 milhões ou US$ 221 milhões, entre outros. O total menor pode omitir a rodada de US$ 30 milhões reportada em 2021. Para este estudo, a formulação segura é **“levantou mais de US$ 200 milhões, segundo a imprensa em 2023”**, sem fabricar um total auditado. [TechCrunch, 2023](https://techcrunch.com/2023/04/19/hear-classdojo-and-signalfire-unpack-edtechs-opportunity-ahead-on-techcrunch-live/).

Estimativas de gasto em lojas não incluem necessariamente vendas web/Tutor/B2B e não são equivalentes à receita líquida contábil. Exemplo: AppCurrents publica uma faixa modelada de **US$ 1,3–7,1 milhões/mês apenas na App Store**; ela é deliberadamente excluída dos fatos financeiros confirmados. [Metodologia e estimativa de terceiros](https://appcurrents.com/apps/classdojo-ios-552602056).

**Continuam desconhecidos:** receita por produto/país/canal; receita reconhecida versus valor transacionado; comissão/repasses a tutores; margem; lucro atual; churn; CAC; LTV; assinantes ativos por plano; conversão de cada teste; divisão Basic/Scholar; faturamento do Pass, Sparks, Math, loja ou add-ons escolares.

## Distribuição professor → família e implicações para Classoss

**Fato:** a conta familiar se conecta à turma/escola e recebe comunicação, fotos e registros do dia. **Inferência de estratégia:** o professor resolve uma necessidade escolar gratuita e cria o motivo recorrente para o responsável abrir o app. A mesma conta pode então contratar memória organizada, sinais de progresso, conveniência na comunicação, ajuda acadêmica e entretenimento doméstico. O canal escolar reduz a necessidade de adquirir cada família do zero, mas não há CAC publicado que quantifique essa vantagem. [Descrição oficial do app](https://apps.apple.com/br/app/classdojo/id552602056), [proposta para famílias](https://www.classdojo.com/families/).

Os adultos pagam por três resultados distintos: **acompanhar e preservar a vida escolar** (Plus), **ajudar a aprender** (Scholar/Sparks/Math/Tutor) e **oferecer brincadeira digital com a marca conhecida** (Adventure Pass). Essa leitura deriva do portfólio e das ofertas, não de pesquisa própria de disposição a pagar. Nas capturas, a passagem de Basic para Scholar é promovida dentro do próprio painel de benefícios, demonstrando venda adicional após a primeira assinatura.

Para comparar com Classoss, convém separar produto escolar gratuito, pacote familiar e serviços opcionais. O concorrente já vai além de pontos e mensagens; inclui conteúdo, IA, jogo social, aulas e serviços institucionais. Ao mesmo tempo, preços e pacotes segmentados criam uma oportunidade para uma oferta brasileira mais simples de entender. Essa é uma hipótese competitiva, não prova de insatisfação ou superioridade do Classoss.

## Evidências e limites de reprodução

- Registro resumido: [business-evidence.md](/Users/kelviorocha/Documents/ChatGPT/classoss.app/competitor-profiles/raw/classdojo/2026-10-18/business-evidence.md).
- Catálogos Apple HTML/JSON, identificadores e resposta pública da central estão em `business-snapshots/` no mesmo diretório.
- API Apple: consulta somente leitura, sem autenticação, sem uso dos campos de compra. Houve limitação temporária HTTP 429 em algumas consultas; somente retornos bem-sucedidos foram usados.
- Nenhuma experiência autenticada, cobrança, assinatura, teste ou cancelamento foi executado. A lista pública de IAP não garante elegibilidade de compra de cada SKU.


---

Parte 4 de 9

# Brasil: concorrência, mercado e requisitos para uma proposta inspirada no ClassDojo

**Data de referência e consulta: 18 de outubro de 2026.** Recorte inicial confirmado: educação infantil e anos iniciais do ensino fundamental. Pesquisa documental; não foram realizadas entrevistas, demonstrações comerciais, testes autenticados nem contatos com terceiros. Fatos sobre funcionalidades representam o que o fornecedor publica, não uma auditoria de funcionamento. Recomendações e hipóteses estão identificadas como tal. Este documento organiza decisões de produto e questões para revisão jurídica; não constitui parecer jurídico.

## Leitura para a decisão

Existe um mercado brasileiro estabelecido de comunicação escolar. ClassApp, Agenda Edu e ClipEscola já oferecem combinações de mensagens, fotos, agenda, atendimento e serviços administrativos; a ClipEscola também descreve rotinas específicas de berçário. Portanto, conectar escola, professor, família e aluno, sozinho, não demonstra diferenciação. [ClassApp](https://www.classapp.com.br/planos-e-precos), [Agenda Edu](https://www.agendaedu.com/planos), [ClipEscola infantil](https://clipescola.com/segmentos/ensino-infantil).

**Hipótese recomendada para testar:** um registro pedagógico privado, muito rápido para o professor e claro para a família, que produza evidências de aprendizagem e próximos passos apropriados à idade. Na educação infantil, a participação da criança pode ocorrer em atividades presenciais e registros mediados pelo educador; ter quatro públicos envolvidos não exige quatro contas autônomas no primeiro lançamento. Nos anos iniciais, testar participação supervisionada do aluno em portfólios e autoavaliações simples. Essa é uma proposta a validar, não uma lacuna comprovada nos concorrentes.

**Proposta inicial de entrada:** captar professores como participantes do desenho e defensores internos, com piloto autorizado pela direção e contratação pela escola. A alternativa de adoção individual pelo professor merece teste separado, mas enfrenta a necessidade de autorização institucional, governança dos dados e migração de famílias. A compra pela escola aparece explicitamente na ClipEscola; ClassApp e Agenda Edu apresentam planos e chamadas comerciais destinados à gestão escolar. [FAQ ClipEscola](https://clipescola.com/faq), [ClassApp](https://www.classapp.com.br/planos-e-precos), [Agenda Edu](https://www.agendaedu.com/planos).

## Dimensão do recorte e limites do mercado endereçável

O Censo Escolar 2025 registra **46.018.380 matrículas** na educação básica, em aproximadamente **178,8 mil escolas**. Esses números são o universo educacional amplo, não o mercado inicial nem o número de contratos possíveis. [Inep, Notas Estatísticas 2025, p. 7](https://download.inep.gov.br/publicacoes/institucionais/estatisticas_e_indicadores/notas_estatisticas_censo_escolar_da_educacao_basica_2025.pdf).

| Recorte de matrículas, 2025 | Rede pública | Rede privada | Total |
|---|---:|---:|---:|
| Educação infantil | 6.830.674 | 2.455.508 | 9.286.182 |
| Anos iniciais do fundamental | 11.693.406 | 2.820.838 | 14.514.244 |
| Soma do recorte, cálculo desta pesquisa | 18.524.080 | 5.276.346 | 23.800.426 |

Fonte dos dois primeiros registros: [Inep, Notas Estatísticas 2025, tabelas M3–M5, p. impressa 22 / página 24 do PDF](https://download.inep.gov.br/publicacoes/institucionais/estatisticas_e_indicadores/notas_estatisticas_censo_escolar_da_educacao_basica_2025.pdf). A soma é cálculo próprio, não uma estimativa oficial de demanda por software. A rede municipal responde por **70,3%** das matrículas dos anos iniciais. [Inep, p. 9](https://download.inep.gov.br/publicacoes/institucionais/estatisticas_e_indicadores/notas_estatisticas_censo_escolar_da_educacao_basica_2025.pdf).

**Implicação comercial — inferência:** começar por escolas privadas independentes pode reduzir o número de interlocutores e permitir pilotos menores; alcançar a maior parte dos alunos exige estratégia posterior para redes públicas e municípios. Isso não prova que escolas privadas compram mais facilmente nem que a disposição a pagar é alta. As 5,28 milhões de matrículas privadas são um limite de população do recorte, não 5,28 milhões de assinantes potenciais confirmados. É necessário filtrar região, porte, orçamento, sistemas já contratados, maturidade digital e comprador antes de calcular SAM/SOM ou receita.

Em 18/10/2026, os resultados de 2026 ainda estão em conferência: o calendário do Inep prevê retificações entre 24/09 e 23/10/2026 e divulgação de sinopses em 01/02/2027. Por isso, usamos a base final de 2025 e não tratamos dados preliminares de 2026 como consolidados. [Cronograma oficial do Censo 2026](https://www.gov.br/inep/pt-br/areas-de-atuacao/pesquisas-estatisticas-e-indicadores/censo-escolar/orientacoes/matricula-inicial).

## O que a adoção digital já mostra

| Indicador | Resultado divulgado | Leitura útil, sem extrapolar a pesquisa |
|---|---|---|
| Uso de WhatsApp pela escola | 87% no total; 93% nas particulares; 86% no grupo cujo nível máximo ofertado são os anos iniciais | O hábito e a infraestrutura existente são concorrentes relevantes. O indicador não mede satisfação nem isola mensagens para responsáveis. |
| Aplicativo próprio para celular/tablet | 39% no total; 52% nas particulares; 31% no grupo cujo nível máximo são os anos iniciais | Ausência de aplicativo próprio não equivale a ausência de plataforma ou intenção de comprar. |
| Documento de política de proteção de dados e segurança | 58% no total; 74% nas particulares | Material de implantação e documentação podem fazer parte da entrega; a pesquisa não certifica adequação legal. |
| Deixou de adotar recurso digital por preocupação com privacidade/proteção de dados dos alunos | 28% no total; 41% nas particulares | Segurança e explicação do tratamento podem decidir a compra, além da interface. |

Fontes: Cetic.br/NIC.br, **TIC Educação 2025**, tabelas [F4A — mensagens](https://www.cetic.br/pt/tics/educacao/2025/escolas/F4A/), [F5 — aplicativo](https://www.cetic.br/pt/tics/educacao/2025/escolas/F5/), [H1 — política](https://www.cetic.br/pt/tics/educacao/2025/escolas/H1/) e [H6 — não adoção](https://www.cetic.br/pt/tics/educacao/2025/escolas/H6/). Base: escolas de ensino fundamental e médio; **não é uma pesquisa representativa de creches/pré-escolas isoladas**. Os percentuais são estimativas amostrais publicadas; não foram recalculados intervalos de confiança nesta pesquisa. O corte por “nível mais elevado ofertado” caracteriza a escola e não exclusivamente todos os estudantes daquele segmento.

## Comparação de seis concorrentes e substitutos

### 1. ClassApp — comunicação administrada pela instituição

**Fato público.** A página oferece planos Básico, Padrão e Avançado; destaca comunicação por turma/grupo, confirmação de leitura, fotos e documentos, autorizações, calendário, canais de atendimento, permissões e relatórios. Também apresenta financeiro, matrícula digital e integração com sistema de gestão no plano Avançado, sujeita à disponibilidade. [Planos ClassApp](https://www.classapp.com.br/planos-e-precos).

**Preço.** Não há mensalidade nominal em reais na página consultada: os três planos direcionam ao comercial. A expressão “1000 + 30 por aluno” é cota de **mensagens**, não preço. Há conteúdo inconsistente, como pagamentos marcados “em breve” em listas e descritos como recurso em outra seção; confirmar empacotamento e disponibilidade numa avaliação futura. [Mesma página](https://www.classapp.com.br/planos-e-precos).

**Implicação — análise.** Concorrer apenas com chat, mural de fotos ou confirmação de leitura significa disputar uma oferta já explícita. A comparação de um piloto deve medir tempo total do professor e utilidade pedagógica do registro, além de leitura de recados. Não foi identificado publicamente nesta pesquisa um preço comparável por aluno ou um teste que permita afirmar superioridade de usabilidade.

### 2. Agenda Edu — comunicação, rotina e serviços em um SuperApp

**Fato público.** Standard inclui mensagens, comunicados, atividades, mural de fotos, cardápio, calendário, grupos e diário. Premium acrescenta, entre outros itens, saúde, sentimentos, tickets, autorizações, mais armazenamento, suporte prioritário e IA na comunicação. A própria página usa termos parcialmente sobrepostos na lista e no FAQ; delimitações comerciais precisam ser confirmadas. [Planos Agenda Edu](https://www.agendaedu.com/planos). O produto também documenta pagamentos e organização da rotina no seu manual. [Manual de funcionalidades](https://atendimento.agendaedu.com/hc/pt-br/articles/43699100881051--Etapa-9-Conhe%C3%A7a-todas-as-funcionalidades-do-SuperApp-Agenda-Edu-Manual).

**Preço.** A página informa acréscimo de **20% sobre o valor mensal da escola** para Premium, com possibilidade de ajuste por porte/realidade institucional; não publica a base nominal em reais. Não é possível calcular o ticket a partir desse percentual. [Planos](https://www.agendaedu.com/planos).

**Implicação — análise.** Diário infantil, atividades e registros de sentimentos já aparecem na oferta. “IA para comunicação” também não seria novidade isolada. Uma proposta nova precisaria comprovar benefício específico e evitar pressupor que adicionar IA resolve trabalho ou aumenta confiança.

### 3. ClipEscola — concorrente direto, inclusive no berçário

**Fato público.** Oferece agenda digital, atendimento, diário de classe, pagamentos, matrícula, entrada/saída, loja e integrações. [Soluções ClipEscola](https://clipescola.com/). Para infantil, descreve diário de alimentação, humor, atividades e descanso, acompanhamento da adaptação, autorizações e fotos/vídeos segmentados. Também permite aplicar uma resposta à turma e alterar exceções: **preenchimento em lote já existe na oferta pública**. [Infantil](https://clipescola.com/segmentos/ensino-infantil).

**Preço e comprador.** O FAQ declara contratação pela escola, com app gratuito para responsáveis e alunos. O orçamento varia por número de alunos, módulos e segmento; condições contratuais são propostas caso a caso. Não há tabela nominal em reais na página consultada. [FAQ](https://clipescola.com/faq).

**Implicação — análise.** Um MVP centrado apenas em rotina do bebê e envio privado de fotos encontra concorrência direta. Diferenciar por poucos cliques só será defensável com comparação observada da mesma tarefa, inclusive contra o preenchimento coletivo existente. Não foi auditado o controle de acesso ou a qualidade de implantação prometidos pelo fornecedor.

### 4. Escola em Movimento / Escola App — presença pública histórica; estado comercial a confirmar

**Evidência disponível.** A descrição publicada pelo desenvolvedor no Google Play identifica Escola App como solução da Escola em Movimento e lista fotos/vídeos, eventos, atividades/provas, atendimento, lembretes, enquetes e materiais. Informa que as credenciais são liberadas pela instituição. [Listagem do desenvolvedor no Google Play](https://play.google.com/store/apps/details?hl=pt_BR&id=br.com.eteg.escolaemmovimento.escolaEmMovimentoAgendaDigital).

**Limitação material.** O mecanismo de busca ainda retorna essa descrição, mas a abertura direta da listagem devolveu 404, e o site institucional não pôde ser acessado pela ferramenta na consulta. Assim, a pesquisa confirma uma oferta real documentada, **não confirma que esteja disponível para novas contratações em outubro de 2026**. Não foram confirmados preço, base atual, eventual migração ou relação societária com outros fornecedores. Deve ser tratado como concorrente histórico a verificar, sem somar seus números antigos ao mercado atual nem presumir que Escola em Movimento e ClipEscola sejam a mesma empresa.

### 5. WhatsApp — substituto cotidiano de custo de software baixo

**Fato público.** Grupos permitem mensagens, áudio, chamadas, arquivos, enquetes e eventos com confirmação de participação. O fornecedor descreve o uso básico de grupos como gratuito, ressalvados custos de dados. [WhatsApp Grupos](https://www.whatsapp.com/groups), [Mensagens](https://www.whatsapp.com/messaging?lang=en). A adoção nas escolas é evidenciada pela TIC Educação, não apenas presumida pela popularidade geral do aplicativo. [Cetic F4A](https://www.cetic.br/pt/tics/educacao/2025/escolas/F4A/).

**Preço comparável.** Grupos comuns: sem assinatura de software segundo a página pública. Isso não inclui custos de conectividade, atendimento, mão de obra, fornecedores ou soluções de API/automação. Não usamos “WhatsApp grátis” como equivalente a custo operacional zero.

**Implicação — hipótese.** É uma barreira de mudança: a escola pode perceber mais valor em manter o canal conhecido do que instalar outro aplicativo. Testar redução de perda de informações, continuidade quando um funcionário sai, permissões e limites de atendimento. Evitar alegar que o WhatsApp não tem privacidade ou segurança: o fornecedor informa criptografia de ponta a ponta para mensagens pessoais, mas isso não substitui a governança escolar de destinatários e registros. [Mensagens WhatsApp](https://www.whatsapp.com/messaging?lang=en).

### 6. Google Classroom / Workspace for Education — substituto para atividades e colaboração

**Fato público.** O Workspace integra Sala de Aula, Drive, documentos, Meet e administração. Education Fundamentals está sem custo para instituições qualificadas; a página brasileira mostra Education Plus a **R$ 34,00 por usuário/ano** na consulta. Esse é preço de uma edição do pacote, não uma mensalidade independente do Classroom ou cotação final para qualquer escola. [Edições oficiais](https://edu.google.com/intl/ALL_br/workspace-for-education/editions/overview/).

Responsáveis podem receber resumos por e-mail de pendências, próximos trabalhos e atividades, mediante convite e conta escolar Workspace do estudante; os resumos não incluem notas. Recursos adicionais de visualização dependem de Edu Plus. [Ajuda oficial para responsáveis](https://support.google.com/edu/classroom/answer/6388136?hl=pt-BR).

**Implicação — análise.** É forte como referência de custo para tarefa, entrega e colaboração, sobretudo se já contratado. A experiência para famílias pequenas pode ser uma hipótese de oportunidade, mas não se deve afirmar que Classroom não atende responsáveis. O teste precisa verificar o fluxo real existente e se uma integração basta, em vez de exigir substituição completa.

## Professor como canal versus escola como comprador

| Dimensão | Entrada individual pelo professor | Venda para escola, com professor envolvido |
|---|---|---|
| Valor inicial proposto | Uma rotina útil em uma turma; descoberta e uso com baixa fricção | Canal oficial e registro contínuo entre turmas e anos |
| Quem precisa aderir | Professor e famílias; direção continua relevante | Direção/coordenação, professores, responsáveis e eventualmente TI/jurídico |
| Benefício comercial esperado — hipótese | Menor esforço de aquisição por indicação entre docentes | Contrato e expansão de turmas mais previsíveis |
| Obstáculo a medir | Professor pode não ter verba, poder de compra ou autorização para importar dados | Aprovação, migração, treinamento, integração e contrato podem alongar o ciclo |
| Risco de execução | Ferramenta paralela que duplica agenda oficial; perda de continuidade quando o professor sai | Produto virar projeto de implantação antes de demonstrar valor de uso |
| Teste recomendado | Protótipo com dados sintéticos; piloto com turma real somente após escola definir o fluxo autorizado | Piloto limitado com direção patrocinadora, responsável pela implantação e decisão de compra pré-combinada |

Todas as consequências comerciais da tabela são **hipóteses de estratégia**, não taxas de conversão de mercado. O padrão institucional publicado pelos fornecedores reforça a relevância da escola como comprador, mas não prova que um modelo iniciado pelo professor seja inviável. [ClassApp](https://www.classapp.com.br/planos-e-precos), [Agenda Edu](https://www.agendaedu.com/planos), [ClipEscola](https://clipescola.com/faq).

**Proposta de modelo para validar:** núcleo escolar pago, famílias com acesso incluído e funcionalidades básicas de valor claras. Separar o experimento de preço do professor do experimento de preço institucional. Não fixar um preço de lançamento com base em tabelas locais que não são públicas. No piloto, registrar o preço efetivamente proposto, todos os custos de implantação/suporte e a decisão de renovação; intenção declarada sem compromisso é evidência mais fraca.

## Hipóteses de diferenciação, com contraprovas

| Hipótese, ainda não validada | Por que pode ser relevante | O que a enfraquece | Teste observável |
|---|---|---|---|
| Registro pedagógico útil em menos tempo | Um registro pode alimentar portfólio e mensagem à família | ClipEscola já publica preenchimento coletivo; agendas já têm relatórios | Cronometrar a mesma tarefa no processo atual e no protótipo; contar retrabalho, correções e tempo fora do expediente |
| Família entende uma conquista e um próximo passo | Fotos isoladas podem não explicar o percurso de aprendizagem | Não sabemos se essa é uma dor prioritária, nem se já está resolvida na escola | Mostrar dois resumos; pedir ao responsável que explique o que a criança fez e qual ação é esperada |
| Infantil sem conta autônoma da criança; anos iniciais com participação mediada | Pode alinhar aprendizagem e menor exposição digital | Pode reduzir entusiasmo percebido; não elimina LGPD sobre os registros | Observar atividade presencial/portfólio com educador, sem depender de celular pessoal do estudante |
| Comunicação com limites claros de atendimento | Pode reduzir interrupções e expectativa de resposta imediata | Agenda Edu já publica horários de atendimento | Medir mensagens fora do horário, volume de notificações e percepção de carga; comparar também configuração correta do concorrente |
| Implantação leve com governança pronta | Pode reduzir receio de privacidade e migração | Incumbentes têm suporte e processos existentes | Medir tempo até primeira turma e família, erros de vínculo, pedidos de suporte e aceite do responsável institucional |
| Funcionar bem com conexão fraca e telefone compartilhado | Pode ampliar acesso das famílias | Não foi dimensionada a frequência desse problema no público inicial | Testar leitura, retorno posterior, sessão compartilhada e notificações discretas em aparelhos reais com rede limitada |

Base factual das contraprovas: [ClipEscola infantil](https://clipescola.com/segmentos/ensino-infantil), [Agenda Edu multicanal](https://www.agendaedu.com/comunicao-multicanal), [Cetic H6](https://www.cetic.br/pt/tics/educacao/2025/escolas/H6/). Nenhuma hipótese deve ser anunciada como exclusividade antes de teste comparativo e inspeção mais profunda dos produtos concorrentes.

## LGPD e ECA Digital: decisões que entram no produto desde o piloto

### Base legal e melhor interesse

O art. 14 da LGPD determina o melhor interesse de crianças e adolescentes. O Enunciado CD/ANPD nº 1/2023 esclarece que podem ser utilizadas as hipóteses dos arts. 7º **ou 11**, desde que esse melhor interesse prevaleça no caso concreto. Logo, não cabe resumir a regra a “todo tratamento exige consentimento” nem a “basta interesse legítimo”. É necessário mapear **cada finalidade e categoria de dados** e justificar a hipótese adequada. [Enunciado oficial](https://bibliotecadigital.mj.gov.br/bitstream/1/10215/2/Enunciado_ANPD_2023_1.html), [explicação ANPD](https://www.gov.br/anpd/pt-br/assuntos/noticias/anpd-divulga-enunciado-sobre-o-tratamento-de-dados-pessoais-de-criancas-e-adolescentes).

Quando a finalidade se apoia em consentimento para dados de crianças, a LGPD prevê consentimento específico e destacado de ao menos um dos pais/responsável legal e esforços razoáveis para verificar sua origem. Exige também informação simples, clara e acessível. Saúde, alergias e dados que revelem condições sensíveis precisam de enquadramento no art. 11; interesse legítimo do art. 7º não é uma base genérica para esses dados. [LGPD, arts. 5º, 11 e 14](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm).

**Aplicação recomendada — desenho e revisão:** separar comunicação escolar necessária, registros pedagógicos, publicação de fotos, saúde, marketing e melhoria do produto. Não incluir todos em uma autorização genérica. Documentar os papéis de escola e fornecedor conforme as decisões reais de tratamento; um contrato não resolve sozinho finalidades autônomas da plataforma. Revisar situações de guarda, múltiplos responsáveis e restrições judiciais antes de automatizar acesso. Ter dados de uma criança sem criar uma conta para ela continua sendo tratamento de dados pessoais.

### O que mudou em 2026

A Lei nº **15.211/2025**, o ECA Digital, está em vigor desde **17 de março de 2026**, segundo o art. 41-A na redação da Lei nº 15.352/2026. Seu escopo inclui produtos/serviços direcionados a menores ou de acesso provável por eles; chamar um produto de “educacional” não demonstra, por si, exclusão do escopo. A lei prevê proteção por padrão, gerenciamento de riscos, prevenção de contatos/conteúdos nocivos e restrições ao perfilamento para publicidade comercial. [Texto legal consolidado](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15211.htm).

O Decreto nº **12.880, de 18/03/2026**, detalha, entre outros temas, prevenção de uso compulsivo, sinais etários e proporcionalidade dos mecanismos de aferição ao risco. Identifica como incentivos problemáticos ocultar pontos de parada, iniciar conteúdos sem solicitação, recompensar tempo de uso e enviar notificações excessivas. Também estabelece salvaguardas para ferramentas de IA que interagem com esse público. [Decreto](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d12880.htm).

**Cuidado de interpretação.** Aferição de idade envolve diferentes agentes e obrigações; a regra de verificação robusta para conteúdo proibido não equivale a exigir selfie/documento de toda criança em todo aplicativo escolar. O método depende do risco, das funções e da regulamentação. Vínculo a responsável e supervisão precisam de avaliação específica para o desenho pretendido, inclusive se houver funções sociais; não presumir que professor substitua responsável legal. [FAQ ANPD atualizado em 30/07/2026](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/documentos-tecnicos-orientativos/perguntas_respostas_eca_digital_18032026.pdf/@@display-file/file), [Decreto, arts. 24–25](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d12880.htm).

A ANPD mantém cronograma de implantação e monitoramento para 2026–2027. Isso **não posterga a vigência da lei**: a Agência informou em setembro de 2026 que a fase de implementação não impede fiscalização ou medidas preventivas. Guias e regulamentos ainda em elaboração devem ser acompanhados antes da disponibilização pública e novamente no lançamento. [Página e cronograma ANPD](https://www.gov.br/anpd/pt-br/assuntos/eca-digital), [atualização oficial de setembro de 2026](https://www.gov.br/anpd/pt-br/assuntos/noticias/eca-digital-completa-um-ano-e-e-marco-na-protecao-de-criancas-e-adolescentes-na-internet).

### Requisitos mínimos propostos para o piloto

A tabela traduz riscos do contexto em **recomendações de implementação**, não em uma lista exaustiva de exigências legais idênticas para todos os produtos. As obrigações devem ser verificadas para a arquitetura e operação concretas.

| Risco prático | Requisito de desenho e operação proposto |
|---|---|
| Família vê dados de outra criança/turma | Vínculo aluno–responsável validado pela escola; escopo por turma/aluno; testes de isolamento; revogação imediata ao mudar vínculo ou emprego |
| Foto se espalha além da finalidade | Público explícito antes do envio, sem links públicos por padrão, tratamento das autorizações aplicáveis, remoção e prazo de retenção claros; evitar reconhecimento facial no MVP |
| Saúde ou relato íntimo aparece em recado comum | Campos separados, minimização e acesso estritamente por função; avaliar se essa categoria precisa estar no primeiro piloto |
| Professor precisa estar disponível o tempo todo | Horários e expectativa de resposta visíveis, envio programado, resumo de notificações e encaminhamento para coordenação |
| Criança é rotulada ou exposta por “pontos” | Feedback privado e contextual, sem ranking público de comportamento; revisão pedagógica e mecanismo para corrigir registro |
| Perfil infantil vira fonte de anúncio ou treinamento sem controle | Modelo sem publicidade comportamental; inventário dos SDKs; finalidades separadas; contratos e configuração de fornecedores para impedir usos incompatíveis |
| Convite vazado, conta compartilhada ou funcionário desligado | Convites expirantes, autenticação adequada ao papel, registro de acessos administrativos, encerramento de sessões e desligamento controlado |
| Assédio ou conteúdo impróprio em fotos/mensagens | Denúncia acessível, triagem com responsável e prazo, controle de quem pode escrever, moderação e fluxo de escalonamento/retirada |
| Abandono da escola deixa dados sem destino | Exportação útil para a instituição e titulares conforme direitos aplicáveis; retenção por categoria/finalidade; exclusão verificável e rotina de restauração de backup |
| Família não consegue usar o app | Linguagem simples, acessibilidade, uso em rede limitada, fluxo compatível com aparelho compartilhado e alternativa institucional para avisos essenciais |

Bases para essas recomendações: princípios, segurança e direitos da [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm); prevenção, privacidade e proteção da [Lei 15.211/2025](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15211.htm); supervisão, desenho seguro e denúncias no [FAQ ANPD de julho/2026](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/documentos-tecnicos-orientativos/perguntas_respostas_eca_digital_18032026.pdf/@@display-file/file). Antes de dados reais: produzir mapa de dados/finalidades, contrato com papéis e fornecedores, avaliação de riscos/melhor interesse, aviso acessível, matriz de permissões, política de retenção e procedimento de incidentes e solicitações. A necessidade formal e conteúdo de relatórios específicos devem ser avaliados conforme o caso.

### Uso do celular do estudante na escola

A Lei nº **15.100/2025** restringe o uso de aparelhos eletrônicos portáteis pessoais por estudantes durante aula, recreio e intervalos, com exceções legais, inclusive uso estritamente pedagógico orientado em sala e situações de acessibilidade/inclusão/saúde. [Lei oficial](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15100.htm).

**Implicação de produto — recomendação:** o fluxo central de infantil e anos iniciais deve funcionar com o professor em equipamento da escola e a família em casa, sem depender de celular pessoal da criança durante o dia. Participação digital do estudante precisa ser apropriada à idade e combinada com a orientação e política escolar.

## Barreiras de adoção a verificar no campo

1. **Mais um canal:** a nova ferramenta pode duplicar WhatsApp, agenda e ERP. Medir quantos locais precisam ser atualizados para um único acontecimento; reduzir duplicação antes de ampliar módulos. A presença de integrações nos concorrentes é fato, mas qualidade e cobertura precisam de teste. [ClassApp](https://www.classapp.com.br/planos-e-precos), [ClipEscola](https://clipescola.com/).
2. **Valor para quem preenche:** direção pode gostar de visibilidade enquanto professor ganha trabalho. Medir tempo por turma e fora do expediente, além de adesão do gestor. É hipótese a validar.
3. **Convite e identidade:** contatos desatualizados, responsáveis múltiplos, guarda e telefone compartilhado podem comprometer adoção e privacidade. Testar casos operacionais antes de escalar. É análise de risco do fluxo proposto.
4. **Troca de fornecedor:** exportação, histórico, treinamento e integração podem superar a vantagem de um recurso novo. Investigar cláusulas e operação do sistema atual; não inferir que toda escola possui fidelidade ou penalidade. O FAQ ClipEscola informa que condições são definidas na proposta. [FAQ](https://clipescola.com/faq).
5. **Confiança:** preocupação com dados já bloqueou escolhas de tecnologia na pesquisa nacional. Oferecer documentação, explicação e controles concretos, sem afirmar “100% em conformidade” apenas por usar nuvem ou obter um aceite. [Cetic H6](https://www.cetic.br/pt/tics/educacao/2025/escolas/H6/).
6. **Compra pública:** a escala municipal é relevante, mas orçamento, decisão institucional e forma de contratação exigem investigação própria; adoção informal pelo professor não substitui processo da rede. O peso municipal está demonstrado no Inep, enquanto prazo/custo de venda ainda são desconhecidos. [Inep](https://download.inep.gov.br/publicacoes/institucionais/estatisticas_e_indicadores/notas_estatisticas_censo_escolar_da_educacao_basica_2025.pdf).

## Plano de validação sugerido

As quantidades e metas abaixo são **critérios propostos para decisão**, não benchmarks do setor.

**Primeiro, problema e processo.** Entrevistar 12–15 professores, 6–8 gestores e 12–15 responsáveis, dividindo infantil/anos iniciais e escolas com agenda paga/sem agenda paga. Incluir contextos distintos de renda e acesso; não interpretar amostra de conveniência como pesquisa nacional. Observar a rotina completa de recado, registro, autorização e atendimento, com materiais anonimizados ou sintéticos. Perguntar qual tarefa foi realizada ontem, quanto demorou, quem repetiu trabalho e quem decide/tira verba.

**Depois, experiência comparável.** Testar três tarefas: registrar aprendizagem/rotina para uma turma, enviar comunicação privada ao responsável certo e produzir um resumo compreensível. Comparar com o processo efetivo, incluindo configuração correta do sistema existente. Meta exploratória: redução de pelo menos 30% no tempo mediano da tarefa escolhida, sem piorar erros ou clareza; definir o limiar antes do teste e rever se a linha de base for muito pequena. Registrar p90, erros e necessidade de ajuda, não apenas média ou preferência visual.

**Piloto institucional de 4–6 semanas.** Proposta: 3–5 escolas, 1–3 turmas por escola, autorização e responsáveis operacionais definidos, plano de dados aprovado e alternativa para recados essenciais. Começar com comunicação, evidências pedagógicas e resumo; saúde, pagamentos e IA autônoma para criança entram apenas se a validação justificar a complexidade. Esse piloto não demonstra eficácia educacional causal; serve para uso, operação e intenção de compra com compromisso.

**Métricas por escola, turma e perfil:** proporção de famílias convidadas que consegue entrar; tempo até primeira leitura; uso semanal do professor; tempo de registro e atendimento; mensagens duplicadas; compreensão do resumo; erros de permissão; suporte por 100 usuários; retenção após terminar o acompanhamento; escola que aceita um preço real e renovação. Não medir sucesso por tempo de tela da criança ou quantidade de notificações. Qualquer exposição indevida exige correção imediata e revisão de escopo antes de ampliar.

**Teste comercial.** Apresentar pacote e preço concretos ao decisor depois de demonstrar o benefício, registrando aceites e recusas. Calcular receita por escola menos suporte, implantação, armazenamento de mídia, mensagens externas e infraestrutura. Verificar se assinatura cabe no orçamento e qual sistema seria substituído. Para o canal professor, medir conversão em reunião com direção e piloto autorizado; downloads isolados não provam distribuição sustentável.

**Decisão de continuidade proposta:** avançar se houver melhoria observada numa tarefa prioritária, uso recorrente sem suporte intensivo, governança operável e escolas dispostas a pagar custo compatível com a operação. Se só houver interesse em “outro mural de fotos”, ou se a migração exigir reproduzir todo o ERP antes do primeiro valor, reavaliar o recorte e testar integração ou uma ferramenta menor.

## Limitações e evidências a obter na próxima rodada

- Preços nominais de ClassApp, Agenda Edu e ClipEscola não estão publicados nas páginas consultadas; não houve pedido de orçamento. Percentual Premium da Agenda Edu e preço público do Google não tornam essas ofertas diretamente comparáveis.
- Não foram auditadas funcionalidades, disponibilidade por plano, APIs, segurança, qualidade de suporte, acessibilidade ou contratos. Ausência em página pública não significa ausência no produto.
- Escola em Movimento possui evidência indexada histórica; disponibilidade comercial atual ficou sem confirmação. Não foi encontrada base para tratá-la como equivalente ou sucessora da ClipEscola.
- Não foram usados números promocionais de usuários/escolas para calcular participação de mercado: podem ter datas, escopos e sobreposição distintos.
- Cetic mede fundamental/médio; o segmento infantil requer entrevistas e dados próprios. Matrículas do Inep dimensionam população, não orçamento nem demanda por software.
- A regulação segue em implementação. Revisar textos consolidados e atos finais da ANPD na preparação do piloto e antes do lançamento. Não tomar consulta pública ou guia preliminar como regra final.

## Evidências de apoio

Registro resumido de fatos consultados, URLs e limitações: [brazil-evidence.md](../../competitor-profiles/raw/classdojo/2026-10-18/brazil-evidence.md).


---

Parte 5 de 9

# Mascotes, identidade e engajamento no ClassDojo

Pesquisa: 18/10/2026. Foco da adaptação: educação infantil e anos iniciais no Brasil. As propostas deste capítulo são análise de produto, não funcionalidades atribuídas ao concorrente.

## 1. O sistema tem mais de uma camada de personagens

| Camada | Evidência | Trabalho que faz no produto — interpretação |
|---|---|---|
| Personagens da marca | Mojo e Katie aparecem em materiais de histórias e atividades | Tornam a marca reconhecível e conectam escola e casa pela narrativa |
| Avatar de cada criança | Monstrinho personalizável com corpo, cor, olhos, boca e outros componentes | Dá identidade própria à criança e facilita reconhecer o próprio perfil |
| Personagem especializado | Sparky acompanha a oferta de alfabetização Dojo Sparks | Explica e personifica uma experiência específica de aprendizagem |
| Avatar em mundo virtual | O mesmo universo de monstrinhos entra nas experiências de Dojo Islands | Estende a relação com o personagem para brincar e construir com colegas |
| Companheiros do avatar | Pets como Caxolotl, Moocan, Burnny, Pebblet e Wooliwink | Adicionam coleção, companhia e uma razão para contratar conteúdo opcional |

Fontes: [personalização do aluno](https://help.classdojo.com/hc/en-us/articles/202739645-Customize-Your-Monster), [Mojo Show e mentalidade de crescimento](https://ideas-new.classdojo.com/b/growth-mindset/), [Dojo Sparks](https://www.classdojo.com/en-us/sparks/), [introdução dos pets](https://www.classdojo.com/dojo-islands/news/introducing-pets/).

Não trate “mascote” como uma imagem decorativa a ser desenhada no final. A leitura estratégica é que ele conecta identificação, conteúdo, feedback, expressão pessoal e, em algumas experiências domésticas, receita.

## 2. Primeiro contato: ovo, nascimento e personalização

A ajuda oficial documenta que o aluno começa com um ovo. Ele se transforma em avatar ao primeiro acesso ou automaticamente depois de quatro semanas. O professor também pode fazê-lo eclodir manualmente pela web. Isso cria um pequeno evento de entrada na comunidade, sem exigir compra. [Fonte: eclosão dos ovos](https://help.classdojo.com/hc/es/articles/4404675655181-C%C3%B3mo-incubar-los-huevos-de-los-alumnos).

A criança pode alterar o próprio monstrinho na web e no aplicativo. Há escolhas de partes e aparência. Separadamente, a ajuda documenta upload de conjuntos de avatares pelo professor na web, inclusive com imagens próprias, e restauração do monstrinho criado pelo aluno. Portanto, não existe apenas uma única maneira de configurar a representação visual. [Fontes: editor da criança](https://help.classdojo.com/hc/en-us/articles/202739645-Customize-Your-Monster), [avatares enviados pelo professor](https://help.classdojo.com/hc/es/articles/202027529-C%C3%B3mo-cargar-avatares-im%C3%A1genes-o-fotos-de-rostros-personalizados-para-los-alumnos).

A página brasileira de personalização promove novas partes e acessórios como benefício do Plus e relaciona o personagem a metas e pontos domésticos. A descrição comercial é evidência da proposta de valor; não é prova de que a personalização melhora resultados pedagógicos. [Fonte](https://www.classdojo.com/pt-br/homeMonsterCustomizer/).

## 3. Pontos, rotina e recompensa nas capturas fornecidas

As telas 051–067 mostram um circuito bastante concreto:

1. Um responsável escolhe uma habilidade ou rotina.
2. Atribui feedback positivo ou marca algo a melhorar.
3. A criança recebe um retorno visual associado ao próprio avatar.
4. O adulto consulta histórico, habilidades mais frequentes e resumo de feedback.
5. Pode oferecer uma recompensa e continuar a rotina.

O conjunto também mostra nome, ícone e valor configuráveis para habilidades, uma opção para subtrair pontos e uma pausa de um minuto para conversar antes de registrar feedback negativo. O nome “Reading” aparece em uma habilidade criada durante a demonstração; isso não estabelece que o ClassDojo classifica leitura como comportamento negativo por padrão. [Telas 053–057](screenshots/catalog-051-100.json).

As telas 060–064 mostram percentual positivo, sequência de dias e filtros por data e origem. São registros de feedback lançado por pessoas. Não equivalem a uma avaliação científica de desenvolvimento, diagnóstico ou nota escolar.

Para o Brasil, a proposta é começar com celebração de esforço, cooperação, participação e conquistas observáveis. Evitar um placar público de “melhores crianças”, comparações entre colegas e perda de acesso pedagógico por comportamento ou ausência. Essa é uma decisão recomendada para o novo produto, não uma alegação sobre todas as configurações do ClassDojo.

## 4. Narrativa e conteúdo

O primeiro conjunto de Growth Mindset foi feito pelo ClassDojo com o centro PERTS de Stanford. A página reúne cinco episódios e atividades de reflexão. Mojo e Katie aparecem nos guias de discussão, com perguntas para a turma e para conversar em casa. A parceria e o material são verificáveis; não se deve transformar isso em promessa de eficácia do aplicativo inteiro. [Fontes: série](https://ideas-new.classdojo.com/b/growth-mindset/), [guia do episódio 1](https://static.classdojo.com/docs/BigIdeas/BigIdeas_episode1_discussionguide.pdf).

Nas capturas, os personagens também aparecem no conteúdo de Growth Mindset e Perseverance, junto de ferramentas domésticas como sorteio de turnos, música e temporizador de escovação. Essa proximidade sugere uma estratégia de retorno frequente com pequenas utilidades, além do uso escolar. [Telas 090–100](screenshots/catalog-051-100.json).

## 5. Dojo Islands: experiência distinta da agenda escolar

A documentação separa Class Islands, controladas pelo professor, e Home Islands, controladas pela família. Para sala de aula, há configurações de acesso e atividades de construção ou colaboração. O Adventure Pass é apresentado como oferta opcional para casa, sem exigir assinatura para participar na escola. [Fonte: FAQ de professores](https://help.classdojo.com/hc/en-us/articles/8195127864717-Dojo-Islands-FAQ-for-Teachers).

No uso doméstico, a ajuda descreve construção em 3D, brincadeiras, convidados e interação por mensagens pré-definidas e emojis. Há controles para a família e experiências com jogadores fora da própria turma. As descrições de Global Playground e Camp Dojo variam entre páginas; não assumir que todos os nomes e recursos estejam liberados para toda conta brasileira. [Fonte: FAQ em português](https://help.classdojo.com/hc/pt-br/articles/25040486728973-Perguntas-frequentes-sobre-Dojo-Islands-para-Casa).

Os pets são promovidos como parte do Adventure Pass e acompanham o avatar. São uma camada adicional; não confundir o pet com o avatar escolar da criança. A participação de cada produto na receita da empresa não é pública nas fontes consultadas. [Fonte: pets](https://www.classdojo.com/dojo-islands/news/introducing-pets/).

## 6. Direção proposta para os mascotes brasileiros

Hipótese recomendada: um pequeno universo original de personagens, com um companheiro da criança e dois ou três personagens recorrentes nas histórias. Animais e biomas brasileiros podem orientar a criação — por exemplo, capivara, tamanduá e arara — desde que a arte, os nomes, as silhuetas e as personalidades sejam próprios.

| Elemento | Primeira versão proposta | Como verificar se funciona |
|---|---|---|
| Escolha do companheiro | Poucos personagens, todos disponíveis para todas as crianças | Criança reconhece seu perfil sem ajuda? |
| Personalização | Cores e acessórios simples; bom resultado em aparelhos modestos | Criança consegue escolher sem depender de leitura? |
| Conquista | Celebração curta de esforço, tarefa ou registro de aprendizagem | Família entende o motivo da celebração? |
| Histórias | Conteúdo curto em português com situação escolar e pergunta para casa | Professor consegue usar sem preparar outra aula? |
| Vínculo entre casa e escola | Mesmo personagem, contextos e dados claramente separados | Adultos entendem o que a escola consegue ver? |
| Recompensa | Experiências combinadas com a família, sem compra como condição escolar | Crianças participam em igualdade? |

Não é necessário começar com 3D, dezenas de personagens, pets colecionáveis ou mundo multiplayer. Um personagem 2D com poucas expressões e boa integração com a rotina pode validar a hipótese central com menor investimento.

## 7. Componentes que precisam de especificação antes de desenvolver

- Biblioteca original de personagens, expressões e poses, com versões pequenas para listas de turma.
- Regras sobre quem altera o avatar e como restaurar alterações.
- Compatibilidade do editor com toque, leitores de tela e crianças que ainda não leem.
- Eventos de conquista e seus motivos explícitos; nenhum diagnóstico derivado de pontos.
- Separação entre escolha estética, observação pedagógica e oferta comercial.
- Acesso de responsável, consentimentos e controles de uso por idade.
- Recursos pedagógicos desenvolvidos com professores brasileiros e contexto local.

## Limites da evidência

As capturas são material fornecido pelo usuário, com marca “screensdesign”, interface em inglês e datas internas de 2025 em algumas telas. Elas demonstram estados visuais e fluxos daquela experiência. Não provam preço atual no Brasil, cobertura de todos os papéis ou disponibilidade universal de cada recurso. A documentação pública atual complementa o material.


---

Parte 6 de 9

# Proposta de produto e negócio para o Brasil

**Base:** pesquisa ClassDojo, documentação de concorrentes brasileiros e 147 capturas fornecidas pelo usuário. **Decisão confirmada pelo usuário:** começar por educação infantil e anos iniciais. **Status:** recomendação para discussão e validação; não é um projeto aprovado para implementação nem uma estimativa de demanda comprovada.

## 1. A tese que vale testar

Uma comunidade escolar privada em que o professor registra algo uma vez, a família entende o dia e o desenvolvimento da criança, e a escola mantém a relação organizada ao longo do ano.

O ciclo principal proposto é:

**Professor registra uma vivência → família acompanha e entende → criança vê sua conquista ou participa do portfólio → professor e escola recebem um retorno útil.**

O diferencial precisa aparecer na rotina, não apenas no mascote. Comunicação, fotos, diário infantil e preenchimento coletivo já são oferecidos no mercado brasileiro. A hipótese é integrar vínculo afetivo e registro pedagógico com menos trabalho e mais clareza. Ainda precisa ser testada contra o processo real das escolas. [ClassApp](https://www.classapp.com.br/planos-e-precos), [Agenda Edu](https://www.agendaedu.com/planos), [ClipEscola infantil](https://clipescola.com/segmentos/ensino-infantil).

## 2. Quem usa, quem decide e quem paga

| Pessoa | Necessidade proposta | Papel no negócio |
|---|---|---|
| Professor | Registrar/compartilhar rápido, acompanhar devolutivas, preservar horário de trabalho | Usuário frequente e defensor interno; não presumir que compra ou autoriza adoção |
| Coordenação/direção | Organizar canal oficial, vínculos, qualidade do registro e continuidade | Patrocinador do piloto e possível comprador |
| Responsáveis | Entender o dia da criança, responder ao que importa e conversar em privado | Usuário incluído no plano escolar; possível comprador futuro de extras domésticos |
| Criança da infantil | Ser reconhecida e ter vivências documentadas | Participação mediada pelo adulto; conta autônoma não é pré-requisito |
| Aluno dos anos iniciais | Registrar trabalho e refletir com mediação | Perfil infantil supervisionado, conforme idade e política da escola |
| Secretaria/equipe de apoio | Enviar comunicados e resolver solicitações do próprio escopo | Operação institucional com acesso restrito |

O sistema deve suportar várias relações: responsável de dois filhos, dois ou mais responsáveis da mesma criança, professor em mais de uma escola, especialistas em várias turmas e profissional que também é pai/mãe. Essas relações não devem produzir herança automática de permissões.

## 3. As três alternativas de receita

| Modelo a testar | Cobrança | Vantagem potencial | Principal dificuldade |
|---|---|---|---|
| Freemium familiar, próximo do ClassDojo | Professor/família usam núcleo gratuito; uma parte dos responsáveis compra extras | Entrada facilitada por docentes e distribuição por convites | Precisa de grande base, confiança e benefício doméstico que gere conversão |
| Assinatura institucional | Escola paga por aluno, turma ou unidade; famílias têm acesso incluído | Receita ligada a um contrato e benefício operacional | Concorrentes estabelecidos, negociação, implantação e migração |
| Híbrido | Escola paga pelo núcleo; família pode comprar produtos domésticos claramente separados | Diversifica receita depois de provar valor | Dois compradores, suporte e empacotamento mais complexos |

**Recomendação inicial:** testar assinatura institucional com piloto pequeno e participação forte dos professores. Preservar acesso familiar incluído e essencial. Depois de comprovar uso e renovação, testar uma oferta doméstica opcional, com finalidade e experiência separadas.

Isso é uma escolha recomendada para o recorte brasileiro, não uma conclusão de que o freemium do ClassDojo não funciona. A documentação do concorrente mostra monetização familiar e também complementos pagos para redes. O capítulo de negócio detalha a evidência. [ClassDojo Districts](https://www.classdojo.com/en-us/districts/).

## 4. Como testar preço sem confundir hipótese com dado de mercado

Não foi encontrado preço nominal público comparável de ClassApp, Agenda Edu ou ClipEscola que permita concluir o ticket brasileiro. “Copiar o preço do ClassDojo” também não resolve a disposição a pagar da escola. [Fontes de preço](03-brasil-concorrencia.md).

Uma experiência comercial possível é apresentar pacotes equivalentes a **R$ 4, R$ 6 e R$ 8 por aluno/mês**, com mínimo por escola a definir depois dos custos de suporte. Esses valores são **pontos de teste escolhidos nesta análise**, não preços recomendados como validados, nem uma afirmação sobre quanto os concorrentes cobram. Cada escola recebe uma proposta clara e registra-se o aceite real, o motivo da recusa e a renovação.

### Exemplo de escala, somente aritmético

Assumindo, por hipótese, 10 escolas com 300 alunos cada — conquistar e cobrar essas dez escolas também é uma premissa não validada:

| Hipótese de cobrança | Cálculo | Receita mensal bruta ilustrativa |
|---|---|---:|
| Instituição paga R$ 6 por aluno | 10 × 300 × R$ 6 | R$ 18.000 |
| Núcleo gratuito; 2% de 3.000 famílias pagam R$ 19,90 | 60 × R$ 19,90 | R$ 1.194 |
| Núcleo gratuito; 5% pagam R$ 19,90 | 150 × R$ 19,90 | R$ 2.985 |
| Núcleo gratuito; 10% pagam R$ 19,90 | 300 × R$ 19,90 | R$ 5.970 |

Os modelos são alternativas, não valores a somar. A aproximação de uma família por aluno serve apenas ao exemplo: irmãos e vários responsáveis mudam a relação real. Os percentuais não são previsão de conversão, e R$ 19,90 é outro valor hipotético. O exercício mostra a sensibilidade da receita à conversão; sustentabilidade depende dos custos, da aquisição e da retenção de cada modelo.

Receita não é lucro. Antes de precificar, medir armazenamento e entrega de fotos/vídeos, infraestrutura, notificações externas, cobrança, suporte, implantação, moderação, tributos, reembolsos, cancelamentos e aquisição. Acrescentar equipe e despesas fixas ao avaliar sustentabilidade. Produtos de IA e tutoria precisam de contas de custo próprias.

## 5. O que lançar primeiro

### Blocos candidatos para um piloto institucional

O piloto deve implementar uma rotina prioritária e os controles necessários para operá-la. A tabela organiza possibilidades; não obriga lançar todos os módulos simultaneamente. Entrevistas e observação determinam se registro de rotina, portfólio ou outra tarefa abre a primeira versão.

| Bloco | Entrega inicial proposta | Critério observável |
|---|---|---|
| Escola e vínculos | Turmas, ano letivo, alunos, convites individuais, equipe e responsáveis | Ninguém vê outra criança por convite errado ou troca de contexto |
| Comunicação | Avisos por escola/turma e conversa privada; audiência explícita | Família encontra o aviso e sabe se precisa responder |
| Rotina/registro | Texto curto, foto e observação pedagógica; lançamento coletivo com exceções | Professor conclui a tarefa com menos tempo que no processo atual |
| Portfólio | Histórico individual, publicações aprovadas e organização por criança | Família entende uma conquista e consegue reencontrá-la |
| Mascotes | Universo original, identificação do aluno e celebrações simples | Ajuda a reconhecer e participar sem exigir leitura ou compra |
| Coordenação | Gestão de equipe e turmas, acompanhamento de adoção, revogação/exportação | Escola consegue operar troca de professor e encerramento do ano |
| Acesso e confiança | Permissões, retenção, denúncia, controles e avisos compreensíveis | Escola consegue explicar quem acessa o quê e atender solicitações |
| Dispositivos e acessibilidade | Web para equipe; experiência móvel adequada à família; leitura com tecnologia assistiva, contraste, tamanho de toque e linguagem simples desde o piloto | Fluxo funciona em Android/iPhone, aparelho compartilhado e nos testes de acesso dos participantes |

Para berçário e infantil, testar se alimentação/sono/rotina são prioridade maior que portfólio. A inclusão desses registros exige definir quais são necessários e como restringir dados mais delicados; não basta importar todos os campos de um concorrente.

### Depois de comprovar uso

Eventos e confirmações, biblioteca de atividades em português, relatórios pedagógicos, organização por objetivos da BNCC com revisão docente, integrações com o sistema já usado pela escola, rotinas familiares opcionais e recursos de acessibilidade aperfeiçoados a partir de testes.

### Expansões que precisam de validação própria

Mundo 3D multiplayer, marketplace de tutores, alfabetização por reconhecimento de voz, reconhecimento facial, serviços financeiros e ERP escolar completo. Cada um acrescenta uma operação e custos diferentes. A proposta inicial pode preservar o encanto dos personagens e o vínculo comunitário sem reproduzir todas essas empresas dentro de uma única primeira versão.

## 6. Mapa inicial de telas proposto

O mapa abaixo é para o novo produto e não descreve telas já implementadas.

| Contexto | Grupos de telas necessários |
|---|---|
| Comum | Entrada, recuperação de acesso, convite, seleção de contexto, permissões e ajuda |
| Professor | Hoje/turmas, turma, registro coletivo/individual, prévia de audiência, envio, portfólio, aprovação, avisos, conversa e horário de atendimento |
| Família | Hoje/filhos, recados, detalhe e resposta, conversa, portfólio da criança, responsáveis conectados e configurações; evento/confirmar em etapa posterior |
| Criança | Companheiro, conquistas, trabalho/atividade e envio mediado; modo infantil sem conta autônoma quando apropriado |
| Gestão | Escola, ano/turmas, equipe, alunos, vínculos familiares, convites pendentes, comunicados, adoção, exportação e encerramento |
| Operação do serviço | Suporte com acesso controlado, trilha de ações, solicitações de titulares, faturamento e acompanhamento de incidentes |

A captura do ClassDojo é uma referência para estados que costumam ser esquecidos: vazio sem criança/escola, pedido pendente, permissão de câmera, carregamento, erro de conexão, convite copiado, alternância de conta, cancelamento e exclusão. A nova especificação precisa incluir esses estados, além das telas principais.

## 7. Padrões a adaptar e escolhas próprias

- **Adaptar:** audiência clara, alternância entre filhos, convites por vínculo, portfólio aprovado, feedback contextual, materiais que conectem vivência escolar e conversa em casa.
- **Criar com identidade própria:** nome, personagens, arte, histórias, voz, navegação e exemplos brasileiros. Usar o concorrente como referência funcional.
- **Escolher conscientemente:** ranking de comportamento, mensagens urgentes pagas, limite de histórico, publicidade, incentivos de permanência e exposição de recursos comprados dentro da turma. A opção proposta é manter comunicação essencial acessível e evitar pressão comercial sobre a criança.

Dados infantis e recursos sociais alteram o produto desde o início. O [capítulo Brasil](03-brasil-concorrencia.md) reúne LGPD, ECA Digital e decisões práticas, com fontes oficiais atuais e limites de interpretação. O mascote não precisa depender de uso prolongado de tela para gerar vínculo.

## 8. Validação e decisão de investir

Primeira rodada proposta: observar professores, conversar com gestores e responsáveis e comparar tarefas reais com dados anonimizados/sintéticos. Depois, pilotar por quatro a seis semanas em três a cinco escolas, com uma a três turmas por escola e operação definida. Dados reais entram somente após autorização institucional, definição dos responsáveis pela operação e mapeamento de finalidades, bases legais e acessos aplicáveis.

Critérios propostos: ganho observável de tempo numa rotina prioritária; famílias conseguem entrar e entender os registros; uso continua sem acompanhamento diário do fundador; nenhum erro de escopo fica pendente; escola aceita proposta de preço concreta e renova. Downloads, satisfação com a aparência ou tempo de tela não bastam.

**Ainda depende de descoberta:** região inicial, rede pública/privada, tamanho das escolas, rotina que mais pesa para o professor, orçamento, ferramenta a substituir/integrar, equipe de desenvolvimento, prazo e capital disponível. Essas lacunas não impedem a pesquisa, mas impedem tratar esta proposta como especificação final de implementação.


---

Parte 7 de 9

# Capturas 001–050: jornada familiar, Plus e uso doméstico

Análise visual feita em 18/10/2026 sobre arquivos fornecidos pelo usuário. Foram vistas as 50 telas nos contact sheets 01/02 e ampliadas as capturas 007, 008, 021, 025, 026, 027, 038, 044, 048 e 050 para confirmar detalhes. OCR foi usado como apoio de leitura, não como substituto da inspeção visual. O catálogo possui um registro por arquivo, inclusive estados transitórios, overlays e repetições.

**Não há sessão autenticada operada pelo pesquisador.** As imagens são evidência de uma sessão capturada por outra pessoa. O nome dos arquivos não informa data nem plataforma. A plataforma Apple/iOS deste trecho é sustentada pelo sheet App Store, pelos componentes de sistema e pelo texto de configurações que identifica o app iOS; não pelo nome dos arquivos. [Captura 008](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244347.jpg), [captura 021](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244372.jpg).

As configurações exibem **17.44.0-12987**. O sheet de compra mostra uma data de início de cobrança em **15/12/2025**. Isso permite tratar valores e interface como material potencialmente histórico, sem deduzir o dia exato da gravação. A loja pública consultada nesta pesquisa mostra versão mais recente do aplicativo principal. Portanto, as imagens não devem ser chamadas de reprodução universal da versão de 18/10/2026. [Capturas 008/021](screenshots/contact-01.jpg), [App Store Brasil atual](https://apps.apple.com/br/app/classdojo/id552602056).

## O que este lote comprova

| Faixa | Fluxo visível | Evidência e limite |
|---|---|---|
| 001–006 | Abertura, adulto/aluno, papel adulto, email e cadastro familiar | Adulto e criança são separados antes da escolha Parent/Teacher/School Leader. Há Google/Apple e cadastro gratuito. Este lote só percorre o caminho familiar. |
| 007–009 | Oferta Plus, checkout Apple e confirmação | Paywall aparece antes do vínculo com turma no encadeamento recebido; possui X. Tela nativa confirma trial e renovação; a confirmação de compra pertence à sessão capturada. |
| 010–014 | Entrar em turma ou escolher intenção doméstica e adicionar criança | A entrada aceita intenção fora da escola; não depende exclusivamente de um código docente. Não se vê vínculo escolar efetivo neste trecho. |
| 015–022 | Notificações, email e configurações | Pré-prompt precede permissão nativa; após verificar email, surge incentivo à autenticação em duas etapas. Home pode permanecer vazia sem posts. |
| 023–030 | Calendário, consentimento e integração Apple | App familiar mostra Calendar sync com estrela, escolha Apple/Google, assinatura nativa e toggle ligado. Não há evento preenchido para comprovar entrega. |
| 031–038 | Crianças e relatório de progresso | Lista oferece login estudantil e relatório. Tutorial apresenta histórico, skills, atividade diária, pontos por dia e percentual positivo. Relatório vazio tem CTA para dar pontos em casa. |
| 039–050 | Pontos domésticos, recompensas, personalização e exclusão | Família pontua hábitos, recebe explicação de que professores não veem pontos de casa, troca pontos por recompensa e edita o catálogo familiar. Não se trata de saldo financeiro. |

## Monetização observada

O paywall da captura 007 oferece mensal de **$9.99** e anual de **$69.99**, apresentado como **$5.83/mês**, com valor anterior riscado, prova social de mais de um milhão de pais assinantes e teste de sete dias. O anual está selecionado. O símbolo monetário aparece como `$`; não converter em reais nem tratar como preço brasileiro atual. O sheet seguinte identifica **ClassDojo Plus Basic** e confirma teste de uma semana antes da cobrança anual. [Oferta capturada](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244344.jpg), [checkout capturado](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244347.jpg).

O valor pago é justificado por relatórios, histórico de fotos, ferramentas de mensagens e pontos domésticos. A captura 016 apresenta Member Perks com ofertas de marcas para membros. Nas configurações, Plus consta como Subscriber e Sparks aparece como entrada própria. Essas telas comprovam a exposição das propostas; não demonstram uso de todos os benefícios ou preço de Sparks. [Configurações](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244372.jpg).

**Inferência:** o funil observado pode monetizar a intenção familiar antes de resolver a conexão escolar. É preciso resistir à conclusão de que todos os responsáveis passam obrigatoriamente pelo mesmo paywall: há X visível, variações possíveis e só uma sessão no material.

## Consentimento, identidade e idioma

As telas 024/025 apresentam consentimento antes de dados educacionais, certos recursos premium e produtos fora da escola. A parte detalhada possui acordeões, duas autorizações, ação de adiar e ação de aceitar. As caixas aparecem marcadas na imagem; a captura estática não demonstra se vieram marcadas originalmente ou foram marcadas durante a sessão. A declaração de um login comum para casa/escola não deve ser transformada em alegação de que todos os dados têm finalidade idêntica. [Introdução](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244377.jpg), [detalhes](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244378.jpg).

A tela 021 distingue três configurações: idioma do app, idioma do conteúdo/traduções e idioma das comunicações por email/push. Também mostra Child lock para exigir Face ID ao voltar como responsável. A separação é relevante para dispositivos compartilhados com crianças e para famílias cujo idioma de conteúdo difere do idioma da interface. [Configurações](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244372.jpg).

## Pontos e recompensas de casa

O relatório distingue School Points, Home Points e All Points. O primeiro ponto doméstico abre explicação explícita de que professores não o veem. A grade de habilidades possui Positive e Needs Work, além de CTA para recompensas reais. Recompensa exige confirmação de custo em pontos; depois há confete. A captura celebratória ainda mostra o numeral anterior no avatar, por isso não foi inferido o saldo final exato. [Relatório](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244402.jpg), [primeiro ponto](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244406.jpg), [celebração](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244413.jpg).

É possível criar recompensa com emoji, nome e custo; o modo de edição permite excluir. A confirmação de exclusão diz que o efeito alcança crianças, pais e demais familiares. O registro de ponto tem ação de desfazer. São sinais de um objeto compartilhado pela família, não de uma configuração restrita ao aparelho atual. [Editor](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244418.jpg), [exclusão](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244422.jpg), [desfazer](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244424.jpg).

## Diferenças importantes em relação à documentação web

- O guia de calendário consultado descreve ativação web para professores/staff e diz que não está nos apps. Neste lote, uma **conta familiar** mostra fluxo no app para assinatura Apple/Google com marca visual Plus. A diferença pode ser de papel, produto, versão ou documentação; não concluir que o guia está universalmente errado. [Guia profissional](https://help.classdojo.com/hc/en-us/articles/38511323399949-Turn-on-ClassDojo-Calendar-Syncing), [captura 026](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244380.jpg).
- O lote comprova telas domésticas e familiares detalhadas. Ele não mostra aulas, feed com publicações escolares reais, permissão de co-professor, diretório, portfólio entregue nem School/District Leader operando. Esses assuntos continuam documentados por fontes web ou por outros lotes, conforme o caso.
- As telas não demonstram comportamento de conta gratuita após recusar o Plus, todos os estados de erro, todos os provedores de autenticação, Android/web, compras em reais ou a jornada completa de tutor/Sparks/Islands. Ausência neste lote não significa ausência no produto.

## Inventário individual

O JSON contém os campos exigidos para cada imagem: index, file, role, module, title, observation, monetization e confidence. Confiança alta refere-se à leitura visual da captura, não a uma garantia de disponibilidade atual para qualquer conta. [Catálogo 001–050](/Users/kelviorocha/Documents/ChatGPT/classoss.app/research/classdojo/screenshots/catalog-001-050.json).

| Índice | Arquivo / título | Módulo |
|---|---|---|
| 001 | [Welcome to ClassDojo](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244333.jpg) | abertura |
| 002 | [Seleção adulto ou aluno](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244335.jpg) | entrada |
| 003 | [Happier Classrooms](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244337.jpg) | seleção de papel |
| 004 | [Enter your email address](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244339.jpg) | autenticação |
| 005 | [Create parent account: formulário vazio](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244340.jpg) | cadastro familiar |
| 006 | [Create parent account: envio](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244342.jpg) | cadastro familiar |
| 007 | [Unlock the full ClassDojo experience](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244344.jpg) | Plus/paywall |
| 008 | [App Store: Plus Basic](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244347.jpg) | checkout de assinatura |
| 009 | [Compra confirmada](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244349.jpg) | checkout de assinatura |
| 010 | [Are you joining your kid’s class or group?](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244351.jpg) | conexão escolar |
| 011 | [Enter your invite code](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244353.jpg) | conexão escolar |
| 012 | [What brings you to ClassDojo today?](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244355.jpg) | onboarding por intenção |
| 013 | [Explore Dojo Islands](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244357.jpg) | Dojo Islands/onboarding |
| 014 | [Add child](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244359.jpg) | gestão familiar |
| 015 | [Pedido contextual de notificações](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244361.jpg) | notificações |
| 016 | [Permissão do sistema e Member Perks](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244363.jpg) | notificações/benefícios |
| 017 | [Verify your email](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244365.jpg) | segurança da conta |
| 018 | [Email sent](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244366.jpg) | segurança da conta |
| 019 | [Email verified e convite à verificação em duas etapas](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244368.jpg) | segurança da conta |
| 020 | [Try 2-step verification](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244370.jpg) | segurança da conta |
| 021 | [Account settings](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244372.jpg) | configurações |
| 022 | [Story vazio](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244374.jpg) | Home/Stories |
| 023 | [Calendar vazio e sync desligado](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244375.jpg) | calendário |
| 024 | [We need parent permission to continue](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244377.jpg) | consentimento |
| 025 | [Detalhes e duas autorizações](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244378.jpg) | consentimento |
| 026 | [Escolher Apple ou Google Calendar](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244380.jpg) | calendário/integração |
| 027 | [Add Subscription Calendar: URL](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244383.jpg) | integração do sistema |
| 028 | [Add Subscription Calendar: configuração](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244384.jpg) | integração do sistema |
| 029 | [Calendars do sistema](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244386.jpg) | integração do sistema |
| 030 | [Calendar sync ligado](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244387.jpg) | calendário |
| 031 | [Kids](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244389.jpg) | gestão familiar |
| 032 | [Introdução à nova experiência de Progress Reports](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244391.jpg) | relatórios |
| 033 | [Points History](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244393.jpg) | relatórios/tutorial |
| 034 | [Top Skills](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244395.jpg) | relatórios/tutorial |
| 035 | [Daily Activity](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244397.jpg) | relatórios/tutorial |
| 036 | [Points by Day](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244399.jpg) | relatórios/tutorial |
| 037 | [Percent Positive](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244400.jpg) | relatórios/tutorial |
| 038 | [Relatório sem pontos](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244402.jpg) | relatórios |
| 039 | [Give home points: tutorial](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244404.jpg) | pontos domésticos |
| 040 | [You gave your first point](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244406.jpg) | pontos domésticos |
| 041 | [Convite para trocar pontos por recompensa](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244408.jpg) | pontos domésticos |
| 042 | [Rewards](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244410.jpg) | recompensas domésticas |
| 043 | [Award High five?](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244412.jpg) | recompensas domésticas |
| 044 | [Celebração após recompensa](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244413.jpg) | recompensas domésticas |
| 045 | [New Reward: nome e emoji](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244415.jpg) | recompensas domésticas/edição |
| 046 | [New Reward: emoji de comida](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244416.jpg) | recompensas domésticas/edição |
| 047 | [New Reward: Taco](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244418.jpg) | recompensas domésticas/edição |
| 048 | [Rewards: modo editar](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244420.jpg) | recompensas domésticas/edição |
| 049 | [Delete reward?](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244422.jpg) | recompensas domésticas/edição |
| 050 | [Ponto concedido com desfazer](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244424.jpg) | pontos domésticos |


---

Parte 8 de 9

# Leitura das telas 051–100

Fonte: pasta de 147 imagens fornecida pelo usuário em 18/10/2026. Ordem: nomes de arquivo em ordem crescente, conforme [manifesto](screenshots/manifest.json). O [catálogo detalhado](screenshots/catalog-051-100.json) possui uma linha por captura. Índices identificam imagens, não uma sequência de navegação comprovada.

## O que este bloco mostra

| Capturas | Jornada observada | O que aprender para o novo produto |
|---|---|---|
| 051–057 | Criar habilidade a melhorar, escolher ícone/valor, habilitar subtração e registrar feedback | Configuração de feedback é um fluxo próprio e tem consequências que precisam ser compreendidas pelo adulto |
| 058–064 e 066 | Consultar eventos, filtros, totais, habilidades, percentual positivo e sequência diária | A família quer saber o que aconteceu e por quê; o resumo não deve substituir o contexto |
| 065 | Abrir login do aluno no mesmo dispositivo ou em outro | É essencial lidar com aparelho compartilhado entre adulto e criança |
| 067 | Dar pontos por rotinas domésticas | O uso doméstico é uma proposta distinta da comunicação com a escola |
| 068 | Mensagens sem uma escola conectada | O estado vazio explica a necessidade de vincular a criança para receber comunicados |
| 069–072 | Compartilhar acesso com familiares por convite | Uma criança pode ter vários adultos responsáveis; convite e escopo de acesso merecem especificação |
| 073–075 | Apresentar Dojo Sparks e convidar para teste | Conteúdo adicional é vendido dentro da experiência familiar |
| 076–086 | Fotografar dever, autorizar câmera, processar e explicar como ajudar | A oferta de IA se dirige ao adulto e inclui vários estados além da resposta final |
| 087–090 | Biblioteca e oferta de upgrade Scholar | O upgrade organiza recursos por nível de assinatura |
| 091–099 | Vídeos, pontos, sorteio, música e escovação | Pequenas utilidades promovem retorno ao app fora do horário escolar |
| 100 | Player em tela cheia | Um estado de reprodução não prova um produto independente |

## Evidências especialmente relevantes

**Telas 088–089:** oferta “Plus Scholar”, preço visual “$99.99 billed annually”, botão de desbloqueio e cancelamento pela App Store. Homework Helper e mais de 2.000 livros interativos aparecem somente no Scholar; relatórios, histórico de fotos, mensagens aprimoradas e sincronização de calendário aparecem em Basic e Scholar. Não é preço comprovado para o Brasil de hoje.

**Tela 069:** a assinatura Plus pode ser compartilhada com até três outros membros da família. A tela não demonstra se todas as assinaturas adicionais têm a mesma regra.

**Tela 078:** a captura do dever orienta enquadrar somente a atividade e evitar rostos, nomes ou informações pessoais. É um exemplo observável de orientação no momento da coleta.

**Tela 062:** o filtro inclui 2025 como “This year” e 2024 como “Last year”. Há uma referência temporal dentro do produto, sem metadados que comprovem a data em que o arquivo foi capturado.

## O que não é possível concluir apenas com essas telas

Não há demonstração de turmas do professor, painel da direção, painel de rede ou orçamento da escola neste bloco. Um botão, selo Plus ou resultado de uma ferramenta não estabelece sozinho o conjunto de permissões de todos os planos. Estados intermediários diferentes também não bastam para diagnosticar inconsistência de saldo ou defeito do produto.


---

Parte 9 de 9

# ClassDojo — análise visual das telas 101–147

**Material:** 47 capturas fornecidas pelo usuário, com marca d'água screensdesign. Inspeção visual de todas nas folhas de contato 05/06, com abertura ampliada dos originais relevantes a preço, consentimento, personalização e configurações. Catálogo estruturado: [catalog-101-147.json](/Users/kelviorocha/Documents/ChatGPT/classoss.app/research/classdojo/screenshots/catalog-101-147.json).

## Limites e contexto verificável

As próprias telas #141, #142 e #146 exibem **versão 17.44.0-12987**. A #142 menciona textualmente **ClassDojo iOS App**, e a #108 indica cancelamento na App Store. Isso permite identificar a plataforma daquela interface sem inferi-la pelo nome dos arquivos. Não houve navegação no app nem execução de compras.

Há datas internas de **8 de dezembro de 2025** no relatório #137 e **15 de dezembro de 2025** como término de teste nos Member Perks #106. Elas não comprovam a data de captura e podem pertencer a dados de demonstração. O idioma é inglês; a configuração #141 diz English (United States), o que não comprova país de faturamento. Valores com símbolo `$` ficam registrados literalmente, sem assumir conversão para reais ou validade em outubro de 2026.

## Aprendizagem e passagem para o Plus

As #101–102 mostram um player de vídeo com controle de velocidade entre 0.5x e 2x. A #103 apresenta um hub Learning com abas **Sparks, Homework Helper e Resources**, organizando vídeos, audiolivros e conteúdos curtos em carrosséis. Não há preço explícito nessas três telas; a existência do conteúdo não revela, por si, quais itens são gratuitos.

A #104 volta ao Home vazio e promove a verificação em duas etapas. A #105 apresenta o painel da assinatura Basic com navegação para benefícios: calendário, pontos em casa, mensagens e relatórios, mas exibe cadeados em **Magic Books e Homework Helper**. A #109 continua o mesmo painel com uma venda adicional para Scholar, usando a frase **“Only $1 a week more”**, selo Best Value e benefícios acadêmicos. Não é possível reconstruir, somente pela frase, o preço de referência ou a regra de arredondamento. [Painel Basic #105](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244520.jpg), [upsell #109](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244528.jpg).

## Paywall Scholar e Member Perks

Na **#108**, o paywall compara Basic e Scholar lado a lado. Ajuda instantânea com tarefa e **mais de 2.000 livros interativos** aparecem apenas no Scholar. Relatórios detalhados, histórico ilimitado de fotos, mensagens e calendário têm check nos dois. O preço mostrado é **$99.99 billed annually**, com CTA Unlock Scholar benefits e aviso de cancelamento pela App Store. Há uma linha de vantagens de parceiros no valor alegado de $250+, esmaecida nos dois níveis; ela não permite resolver a cobertura comercial atual de Member Perks. [Paywall #108](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244526.jpg).

As #106–107 mostram o benefício de parceiros com mecanismo de resgate por **código no site do parceiro**. A #106 informa que o resgate fica disponível após o término do teste do Plus e apresenta Calm com dois meses de teste estendido. A #107 explica a sequência e afirma que ClassDojo não compartilha dados com parceiros. O material **não comprova receita de afiliados, remuneração por resgate nem valor financeiro recebido pelo ClassDojo**. [Member Perks #106](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244522.jpg), [mecânica #107](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244524.jpg).

## Troca de perfil, consentimento e autenticação

As #111–112 abrem um seletor de perfis com responsável e criança, opção de adicionar filho e entrada em outra conta. A #111 usa uma dica contextual para guiar a primeira eclosão do monstrinho. As #113–114 pedem consentimento para a criança usar o produto em casa; mostram links de privacidade, COPPA/FERPA e duas caixas sobre uso de dados e compartilhamento entre escola e produtos domésticos. Há um botão Continue e a alternativa Do this later.

As #115–116 propõem Face ID para proteger o retorno ao perfil parental e então mostram a permissão do sistema. É uma barreira entre perfis dentro do mesmo app/dispositivo. A #140 demonstra a situação inversa: a criança aparece como Student (You), com o responsável disponível na lista.

## Eclosão e personalização do monstrinho

A #117 apresenta o Home infantil com ovo, entrada para Dojo Islands e relatório de pontos domésticos. As #118–120 compõem a eclosão: convite para começar, toques para quebrar o ovo e celebração com chamada para personalização.

As #121–130 passam para uma interface horizontal e percorrem o editor: chapéus, óculos, roupas, acessórios de mãos, corpo, cores, padrões, olhos e boca. Há uma prévia grande do avatar ao centro, seleção de categorias por ícones e carrossel de alternativas. A aparência muda de roxo/rosa para ciano com listras e chapéu rosa, mostrando composição cumulativa de atributos.

Os itens têm etiquetas **new**, brilhos e, em algumas categorias, miniaturas em silhueta. **Esses sinais não comprovam assinatura, moeda virtual, compra individual ou paywall**; nenhum preço aparece nas #122–130. A conta já possui Plus, portanto o acesso observado também não demonstra que todos os itens sejam gratuitos para qualquer usuário. [Editor #122](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244549.jpg), [padrões #128](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244555.jpg).

## Dojo Islands como experiência dentro do fluxo infantil

As #131–132 mostram a abertura de Dojo Islands: carregamento e botão Play. A #133 entra na **Home Island Big Wind Reef**, com cenário tridimensional, controle direcional e botões de mapa/comunicação. A #134 permite se comunicar por emojis e frases prontas, incluindo cumprimentos, pedidos de ajuda e convites para brincar. A #135 confirma a saída. A #136 mostra mapa com a ilha existente, Visit e New island.

Não há oferta visível de Adventure Pass, preço ou compra nessas seis imagens. O fluxo comprova que o jogo é apresentado a partir do contexto infantil e permite uma experiência de ilha doméstica; a monetização atual do Pass foi verificada separadamente em fontes públicas. [Comunicação pronta #134](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244561.jpg), [mapa #136](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244563.jpg).

## Relatórios domésticos e configurações

A #137 mostra **cinco pontos positivos, zero neutros e cinco Needs work** no dia, incluindo Reading -5 e cinco hábitos com +1. O relatório contém horário e autoria do responsável. A #138 mostra o dia anterior sem registros; a #139 alterna Day/Week. Como a própria autoria indica Julia, o material não deve ser descrito como punição dada pelo professor. [Relatório #137](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244564.jpg).

A #141 tem configurações infantis enxutas: idioma, ajuda, privacidade e versão. A #142 apresenta a área parental mais extensa: reset de senha, verificação em duas etapas, Plus com status Subscriber, entrada Sparks separada, gestão de família e Child lock. Há três dimensões de idioma: app, conteúdo/traduções e comunicações por email/push. As #143–144 separam notificações por canal e tipo, como mensagens, pontos, Stories e calendário. A #145 mostra o rodapé e a ação vermelha Delete account; a #147 edita nome, foto e email.

A **#146** mostra um alerta que bloqueia a exclusão por existir assinatura ativa, pedindo cancelá-la primeiro. Só há botão Okay. O alerta permite documentar a dependência e a fricção de saída daquela versão; não demonstra que cancelar seja impossível, que o cancelamento tenha sido executado ou que a conta tenha sido apagada. [Alerta de exclusão #146](/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/classdojo_244573.jpg).

## Leitura competitiva

**Inferência apoiada pelo fluxo:** a primeira assinatura não encerra a venda; o painel Basic mantém recursos acadêmicos bloqueados e oferece upgrade a Scholar. Member Perks reforça o valor percebido, mas posterga o resgate para depois do teste. Em paralelo, a mesma conta entrega histórias escolares, aprendizagem, hábitos domésticos, avatar e jogo, sustentando vários motivos para retornar ao app.

Para Classoss, o material oferece referências concretas de troca de papéis, proteção da área parental, onboarding do personagem e apresentação de planos. As capturas também mostram pontos que merecem clareza numa implementação própria: diferença entre Basic/Scholar, preço total anual, benefícios realmente disponíveis no teste, alcance do compartilhamento e relação entre exclusão da conta e encerramento da cobrança. São oportunidades de desenho de produto, não conclusões de pesquisa com usuários.
