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
