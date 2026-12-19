# ClassDojo: pesquisa estratégica para uma versão brasileira

**Consulta: 18 de outubro de 2026.** Site analisado: [ClassDojo Brasil](https://www.classdojo.com/pt-br/). Público inicial escolhido pelo usuário: educação infantil e anos iniciais. Material adicional: 147 capturas fornecidas pelo usuário, catalogadas individualmente.

## A conclusão que orienta o projeto

Vale estudar o ClassDojo como referência de comunidade e distribuição. Seu produto conecta trabalho diário do professor, comunicação familiar, identidade infantil e ofertas domésticas. Uma versão brasileira precisa escolher qual desses negócios começa primeiro.

O primeiro objetivo proposto é **ajudar o professor a registrar uma vivência uma vez, fazer a família entendê-la e manter a escola organizada**. O mascote reforça o vínculo. A diferenciação precisa ser demonstrada na rotina: o Brasil já tem fornecedores de comunicação e diário escolar, e o próprio ClassDojo está disponível em português. [ClassDojo](https://www.classdojo.com/pt-br/), [ClassApp](https://www.classapp.com.br/planos-e-precos), [Agenda Edu](https://www.agendaedu.com/planos), [ClipEscola infantil](https://clipescola.com/segmentos/ensino-infantil).

Esta pesquisa é uma base para decisões, não validação de disposição a pagar nem autorização de um escopo completo de desenvolvimento.

## O que foi entregue

| Material | Conteúdo |
|---|---|
| [Produto, papéis e jornadas](../research/classdojo/01-produto-papeis.md) | Matriz de papéis, permissões, módulos, plataformas, integrações e restrições |
| [Negócio e assinaturas](../research/classdojo/02-negocio-assinaturas.md) | Plus Basic/Scholar, preços BR/EUA, Pass, Sparks, Math, Tutor, adicionais institucionais e limites financeiros |
| [Brasil e concorrência](../research/classdojo/03-brasil-concorrencia.md) | Seis concorrentes/substitutos, dados do mercado, adoção, LGPD/ECA Digital e validação |
| [Mascotes e engajamento](../research/classdojo/04-mascotes-engajamento.md) | Identidade, avatar, narrativas, gamificação e proposta de universo próprio |
| [Proposta brasileira](../research/classdojo/05-proposta-brasil.md) | Modelo comercial a testar, primeira versão, telas propostas e critérios de continuidade |
| [Matriz de funcionalidades](../research/classdojo/06-matriz-funcionalidades.csv) | Comparação funcional com prioridade proposta para o novo produto |
| [Atlas de 147 capturas](../research/classdojo/atlas-telas.html) | Galeria pesquisável com leitura por tela, filtros e detalhes |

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

Fontes e limites de cada papel: [matriz completa](../research/classdojo/01-produto-papeis.md), [tipos de conta](https://help.classdojo.com/hc/en-us/articles/28976231612173-What-Account-Type-is-Right-for-Me), [Admin](https://help.classdojo.com/hc/en-us/articles/6657683767309-What-is-a-ClassDojo-Admin), [permissões distritais](https://help.classdojo.com/hc/en-us/articles/47523441033101-How-to-View-and-Export-Message-History-for-District-Leaders).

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

As fontes operacionais, diferenças de plataforma e exceções estão no [capítulo de produto](../research/classdojo/01-produto-papeis.md). Exemplos fortes: [portfólio](https://help.classdojo.com/hc/en-us/articles/360010117191-Who-Can-See-a-Student-s-Portfolio-Posts), [chats](https://help.classdojo.com/hc/en-us/articles/12218721977229-ClassDojo-Chat-FAQ-for-Teachers), [Toolkit](https://www.classdojo.com/toolkit/), [rede/SIS](https://help.classdojo.com/hc/en-us/articles/42698608734861-Rostering-Overview).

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

Há outros SKUs e ofertas no catálogo. Os valores da tabela são de produtos identificados, não promessa de que toda conta verá a mesma oferta; Android e web brasileiros não foram conferidos em checkout. O [capítulo de negócio](../research/classdojo/02-negocio-assinaturas.md) identifica periodicidade, testes, variantes e divergências.

O Plus oferece teste e renovação automática conforme provedor e oferta. O compartilhamento interno permite até três outros responsáveis. Cancelamento depende do canal de cobrança; apagar app/conta não substitui encerrar assinatura. [Compartilhamento](https://help.classdojo.com/hc/en-us/articles/14784917253389-How-Can-I-Share-my-ClassDojo-Plus-Subscription), [cancelamento](https://help.classdojo.com/hc/en-us/articles/14785041088013-How-to-Cancel-your-ClassDojo-Plus-Subscription).

**Leitura estratégica:** escola/professor geram utilidade recorrente e conexão com a família; a plataforma oferece benefícios domésticos adicionais ao adulto. Isso é uma interpretação da distribuição e das ofertas. Não há CAC/LTV públicos suficientes para quantificar a vantagem. Não há faturamento, margem ou lucro de 2026 verificados nesta pesquisa.

## 6. O que as 147 capturas acrescentam

As imagens mostram cadastro, conexão da criança, assinatura, rotinas e pontos domésticos, relatórios, convites familiares, Learning, Sparks, Homework Helper, livros, utilidades, perfil infantil, editor de avatar e configurações. Há vários estados do mesmo fluxo: teclados, permissões, rolagem, carregamento, confirmação e oferta.

**São 147 capturas, não 147 telas únicas.** O material concentra-se na experiência familiar e infantil do iOS. Não comprova o aplicativo inteiro nem cobre visualmente os painéis completos de professor, escola e rede. Esses papéis foram pesquisados pela documentação.

O conjunto contém a versão visível **17.44.0-12987**, interface inglesa, marca “screensdesign” e datas internas de dezembro de 2025 em algumas telas. Isso não estabelece a data exata da captura nem país de cobrança. O valor “$99.99 annually” no Scholar deve ser lido como preço daquela tela, não preço brasileiro atual.

O [atlas](../research/classdojo/atlas-telas.html) permite procurar cada arquivo e consultar sua interpretação. As imagens originais permanecem na pasta fornecida, e a galeria utiliza prévias locais. Não houve upload dessas capturas a serviço externo.

## 7. Como adaptar para o Brasil

**Recorte sugerido:** professor registra vivência/rotina, família entende e responde, escola administra vínculos, criança participa com mediação. Na infantil, conta autônoma da criança não precisa ser condição para criar valor. Nos anos iniciais, um portfólio simples pode ampliar sua voz.

**Primeira versão proposta:** cadastro institucional e vínculos confiáveis; avisos e conversa privada; registros com texto/foto; rotina coletiva com exceções; portfólio individual; mascotes originais; gestão de equipe/turmas e controles de acesso. Eventos, biblioteca brasileira e integrações vêm conforme validação.

**Negócio sugerido para testar:** escola paga pelo núcleo e a família tem acesso incluído. Depois, avaliar extras domésticos opcionais. O freemium familiar continua sendo alternativa; exige medir conversão e custos numa base pequena antes de apostar na escala. A [proposta brasileira](../research/classdojo/05-proposta-brasil.md) compara três modelos e traz cenários aritméticos explicitamente hipotéticos.

Existe mercado, mas não uma oportunidade demonstrada apenas pela ausência percebida de conexão. O Censo 2025 registra cerca de **23,8 milhões de matrículas** na soma de infantil e anos iniciais, das quais cerca de **5,28 milhões na rede privada**. São matrículas, não famílias pagantes nem previsão de receita. [Inep, Censo 2025](https://download.inep.gov.br/publicacoes/institucionais/estatisticas_e_indicadores/notas_estatisticas_censo_escolar_da_educacao_basica_2025.pdf).

Dados de crianças e funcionalidades sociais exigem decisões desde o piloto. O [capítulo Brasil](../research/classdojo/03-brasil-concorrencia.md) separa finalidade, vínculo, acesso e retenção à luz de fontes oficiais atuais, incluindo LGPD e ECA Digital. Um aceite genérico não resolve todos os tratamentos. [ANPD](https://www.gov.br/anpd/pt-br/assuntos/eca-digital).

## 8. Limites e próximos passos concretos

O levantamento cobre fontes públicas, lojas e as imagens enviadas. Não houve criação de conta, teste de assinatura, compra, entrevistas, solicitação de orçamento ou auditoria técnica dos produtos. Não foram confirmados todos os rollouts brasileiros, paridade de plataformas, preços web/Android, contratos de rede nem dados financeiros atuais.

O passo seguinte recomendado é validar uma rotina prioritária com professores, direção e famílias e converter os aprendizados em uma especificação de primeira versão. Critérios: tempo economizado, compreensão do responsável, adoção recorrente, vínculos seguros e escola aceitando pagar um preço concreto. A [proposta](../research/classdojo/05-proposta-brasil.md) explicita as decisões ainda abertas.

## Raw Data Sources

Evidências públicas e snapshots: [pasta da consulta de 18/10/2026](raw/classdojo/2026-10-18/). Capturas e catálogo local: [manifesto](../research/classdojo/screenshots/manifest.json). Fatos, estados visuais e sugestões estão identificados separadamente nos capítulos; a pesquisa é um retrato desta consulta.
