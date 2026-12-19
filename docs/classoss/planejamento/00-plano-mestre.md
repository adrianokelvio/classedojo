# Classoss — plano mestre de produto, telas e operação

18 de outubro de 2026. Público inicial escolhido pelo fundador: **escolas privadas pequenas e médias, educação infantil e anos iniciais**, com professores, famílias e crianças conectados.

Este documento liga a pesquisa de referência, as decisões do fundador, a especificação dos módulos e os frontends demonstrativos. O catálogo contém **214 telas planejadas**, com IDs e critérios de aceite. As páginas secundárias reaproveitam composições de lista, formulário, detalhe e configurações; a contagem não significa 214 layouts exclusivos desenhados do zero.

## 1. O que precisa acontecer no dia a dia

O Classoss aproxima as pessoas em torno de uma criança. A família consegue entender o que aconteceu, o que precisa responder e qual é o próximo encontro. O professor registra presença, reconhece atitudes, publica propostas e conversa sem repetir trabalho em vários canais. A gestão acompanha pendências e cuida de acesso, matrícula e comunicação. A criança encontra atividades e brincadeiras em um espaço curto, previsível e acolhedor.

“Disciplina” significa apoio à construção de hábitos, dedicação e respeito. Não significa pontuar valor moral, obedecer sem autonomia, expor dificuldades em público ou transformar o pet em prêmio por comportamento. A faixa branca do Ossi permanece na cintura e não sobe de graduação por pontos escolares.

As propostas de receita, escopo pedagógico e rotinas precisam de validação em escolas. Os números exibidos no protótipo são fictícios, não resultados de pesquisa ou métricas de uma escola real.

## 2. O conjunto de aplicações

| Superfície | Uso principal | Tecnologia escolhida | Nesta entrega |
| --- | --- | --- | --- |
| App mobile | Família, professor, criança e consulta à gestão | React Native, TypeScript e Expo | Frontend nativo compatível com Expo Go; prévia Expo Web para revisão |
| Painel web | Trabalho de gestão, professor e operação Classoss | Vite, React, TypeScript, shadcn/ui e Tailwind CSS | Frontend navegável e responsivo |
| Núcleo compartilhado | Catálogo, tipos, estados fictícios e lógica dos jogos | TypeScript em packages/core | Executável e testado |
| Hospedagem dos frontends | Painel e prévia do app em um mesmo serviço | Railway, build Docker e Caddy | Configuração versionada e publicação verificada separadamente |
| Backend | Identidade, autorização, dados, mídia, cobrança e sincronização | Infraestrutura Railway definida; framework e serviços ainda a decidir | Requisitos e contratos, sem implementação nesta etapa |

Expo Go é a forma de executar o app em desenvolvimento. SDK54 foi escolhido para a compatibilidade publicada do Expo Go iOS no momento da consulta. A integração de módulos nativos que não estejam no Expo Go, como um futuro fluxo de compras nativas, pode exigir development build. A versão deve ser revista antes do ciclo de publicação nativa. [Documentação Expo sobre compatibilidade](https://docs.expo.dev/troubleshooting/expo-go-version-mismatch/).

## 3. Pessoas e fronteiras de acesso

| Pessoa ou capacidade | O que precisa fazer | Fronteira essencial |
| --- | --- | --- |
| Responsável | Recados, conversa, agenda, trabalhos, preferências, autorizações | Apenas dependentes e finalidades autorizados; não recebe a lista de outros adultos |
| Criança | Confirmar o próprio perfil, criar, brincar, rever descobertas, pedir ajuda e sair | Sem compra, mensagens públicas, lista livre de colegas ou painel adulto |
| Professor titular | Turma, chamada, registros, atividades, publicações e conversas designadas | Escola, turma, período e finalidade da atribuição |
| Coprofessor e substituto | Atuar com capacidades delegadas e vigência | Não herda tudo do titular nem mantém acesso após o fim |
| Coordenação | Acompanhamento e intervenções autorizadas | Não lê todo chat por ser coordenador |
| Direção | Comunicação institucional, equipe, políticas e visão operacional | Conteúdo sensível exige finalidade e capacidade próprias |
| Secretaria | Matrícula, turma, convites, vínculo e documentos necessários | Não ganha acesso pedagógico ou a conversas privadas por padrão |
| Administrador técnico escolar | Configurar a instituição e delegações permitidas | Permissão técnica não equivale a acesso a conteúdo infantil |
| Gestor de rede | Unidades explicitamente delegadas | Sem associação automática de dados entre escolas |
| Financeiro da escola | Licença e cobrança institucional | Não usa faturamento para acessar portfólios ou chats |
| Operação Classoss | Suporte, segurança, moderação, financeiro ou infraestrutura | Papéis internos separados; acesso temporário e auditado no backend futuro |

Na interface demonstrativa, as personas e seus dados são fictícios. A filtragem local representa a organização pretendida, mas a autorização real deve ser executada e testada no servidor.

## 4. Mapa das 214 telas

| Prefixo | Área | Quantidade | Onde estão os detalhes |
| --- | --- | ---: | --- |
| ACC | Boas-vindas, cadastro, login, recuperação, convite e entrada supervisionada | 18 | Capítulo01 |
| FAM | Família, dependentes, recados, mensagens, agenda, portfólio e rotina | 24 | Capítulo01 |
| PAG | Licença escolar, extras familiares e conciliação | 14 | Capítulo01 |
| PRO | Professor, contexto, chamada, atividades, portfólio e comunicação | 31 | Capítulo02 |
| ESC | Gestão da escola, equipe, crianças, turmas, convites e ano letivo | 32 | Capítulo02 |
| ALU | Acesso infantil, companheiros, ateliê, galeria, progresso e cuidado | 40 | Capítulos03 e06 |
| JOG | Biblioteca e seis jogos educativos com retomada local | 13 | Capítulos03 e06 |
| ADM | Administração da plataforma e operação | 27 | Capítulo05 |
| SEG | Dados, privacidade, permissões, sessões e proteção | 15 | Capítulo05 |

O [CSV completo](catalogos/todas-as-telas.csv) define 15 campos para cada ID: papel, superfície, módulo, nome, objetivo, entrada, ação principal, componentes/campos, regras/permissões, estados/exceções, saída, prioridade, dependências e aceite. O script scripts/build_catalog.py confere células obrigatórias, IDs únicos e prioridades antes de gerar o JSON de navegação.

Após a harmonização das atividades familiares com a oferta docente: **166 P0, 45 P1 e 3 P2**. P0 descreve o que é necessário quando aquele módulo for disponibilizado. Não significa desenvolver 153 experiências de produção em um único sprint, nem uma estimativa de custo ou prazo.

## 5. Arquitetura da informação

### Família

Cinco destinos principais: início, conversas, agenda, crianças e preferências. O contexto “criança + escola” acompanha a navegação. Um responsável pode ter vários dependentes e matrículas, mas nunca se deve misturar um trabalho de uma escola com uma conversa da outra.

O início destaca um recado importante, uma descoberta e um próximo encontro. O mural organiza publicações cronológicas de origem identificada. A confirmação de leitura é diferente de autorizar uma atividade, confirmar presença ou justificar ausência. Cada resposta tem estado próprio.

### Professor

Contextos primeiro, rotina depois: PRO-001 escolhe escola/turma; PRO-002 é “Hoje”; PRO-003 apresenta a turma. As ações recorrentes ficam perto da mão: chamada, recado, atividade, portfólio e conversa. Seleção coletiva tem prévia e exceções; uma correção preserva autoria e motivo no backend futuro.

Atividades têm formato e prazo realmente selecionados, estado de entrega e revisão. Publicar não equivale a entregar; enviar não equivale a aprovar. O reconhecimento de uma atitude fica em um registro individual, sem criar um placar público de crianças.

### Criança

Quatro destinos: meu dia, trabalhos, brincar e Ossi. Há poucas escolhas por tela, instrução curta, exemplos e alternativas à leitura. A identificação infantil não pede email, CPF ou telefone.

A criança pode pausar, pedir ajuda e sair. A área adulta exige uma passagem separada; o botão demonstrativo não é autenticação real. Em editores, sair com alteração abre “continuar”, “guardar rascunho” ou “descartar”. Na revisão, ela entende o que fez e quem verá antes de enviar.

### Gestão da escola

O painel prioriza conexões pendentes, presença, comunicação, calendário e turmas. Cadastros ficam organizados por ano letivo, segmento, turno, turma, matrícula e vigência. Importar CSV precisa de mapeamento, prévia, erros por linha, impacto, confirmação e possibilidade de correção.

Virada de ano, transferência e saída de profissional não são simples exclusões. Mudam vínculos e permissões com preservação do histórico necessário. A escola de destino não recebe automaticamente todo o histórico sensível da origem.

### Operação da plataforma

O painel Classoss acompanha instituições, suporte, moderação, notificações, importações, exportações, retenção, incidentes, backups e integrações. A operação não deve abrir uma criança para “ver o que aconteceu” sem finalidade, capacidade, vigência e registro.

## 6. Jornadas de referência, do começo ao fim

1. **Escola nova:** cadastro institucional → responsável autorizado → configuração mínima → ano/turmas → equipe → importação com prévia → convites → acompanhamento de conexões → primeira comunicação. Ativação proposta: conseguir fazer uma comunicação real alcançar uma família autorizada, não apenas concluir cadastro.
2. **Responsável convidado:** abrir convite → identificar adulto → verificar contato → conferir criança/escola/vínculo → ver primeiro recado → confirmar leitura → ajustar notificações quando entender o benefício. Outro dependente reutiliza a conta, mas tem associação própria.
3. **Manhã da professora:** escolher turma → conferir lista → registrar chamada → ajustar exceções → salvar → criar registro positivo ou nota pedagógica autorizada → acompanhar trabalhos → responder famílias em horário de atendimento.
4. **Atividade:** professora prepara instrução/formato/prazo/audiência → criança abre convite → escolhe ferramenta → cria → revê → envia → professora devolve ou aprova → família vê a evidência autorizada.
5. **Conversa:** selecionar destinatário e criança → conferir contexto no cabeçalho → escrever → revisar anexos quando houver → enviar → exibir estado e quiet-hours. Trocar destinatário não mantém texto ou histórico de outra família.
6. **Evento:** escola divulga → responsável abre detalhe → responde sim/não/talvez → escola acompanha respostas. Ler o anúncio não confirma participação.
7. **Modo criança:** adulto confere vínculo → entrega sessão infantil → criança confirma o próprio perfil → cria ou brinca → guarda/descarta rascunho quando necessário → encerra → área adulta não reaparece por voltar ou por uma âncora da página.
8. **Compra:** adulto identifica o produto correto → recebe preço/termos vigentes → confirma no canal aplicável → vê pendência → backend verifica evento/recibo → direito é atualizado. Cancelar extras familiares não encerra a licença da escola.
9. **Conta comprometida:** entrar no fluxo de proteção → revogar sessões → conferir associações → recuperar acesso → revisar ações e pedidos. Os controles precisam do backend; os frontends só mostram a jornada.

## 7. Design emocional como sistema de uso

Preservar petróleo #173F46, verde #16786F, menta #D9EFE4 e creme #FFF8EE. Cores auxiliares entram em pequenos sinais e ilustrações; não mudam a marca para azul/laranja. Ossi mantém proporções, focinho creme, kimono branco e faixa no abdômen.

Herói + Cuidador é a direção editorial: incentivar a tentar e oferecer suporte. Não há alegação de que um arquétipo provoque uma resposta subconsciente mensurável. Usar frases concretas: “Vamos experimentar outro jeito”, “Você pode pedir ajuda” e “Uma descoberta de cada vez”.

A marca de cabeça usa a cabeça limpa. Corpo inteiro pode aparecer em acolhimento, descoberta, concentração, tentativa e celebração. O pet não fica triste por abandono, não ameaça perder uma conquista e não conduz a criança a pedir uma compra.

Prioridade visual: uma ação principal por contexto; conteúdo antes de métricas; títulos curtos; botão com verbo; feedback próximo da ação. Componentes reutilizáveis precisam preservar contexto e nomes corretos, em vez de transformar todos os módulos em uma lista genérica sem intenção.

## 8. Formulários, máscaras e estados

Para cada formulário: campo obrigatório explícito, exemplo brasileiro, teclado adequado, colagem preservada, rótulo acessível, erro em texto, foco no primeiro erro e dados anteriores mantidos. Telefone e CNPJ podem ter máscara de digitação, mas a máscara não valida identidade nem protege o valor.

CPF não é requisito padrão para criança ou cadastro adulto. Informações de saúde, guarda e documentos exigem necessidade demonstrada, fluxo e acesso específicos. Mostrar iniciais, contato parcialmente oculto e informação reduzida conforme contexto; não enviar o valor completo ao cliente para apenas escondê-lo com CSS.

Estados previstos: carregamento, sucesso, vazio útil, validação, erro recuperável, sem rede, sessão expirada, vínculo revogado, convite vencido/usado, permissão de aparelho negada, conflito de versão, envio pendente e confirmação de operação sensível. Erros de demonstração podem ser explorados no menu; isso não equivale a resiliência de rede implementada.

No estado vazio, oferecer o próximo passo adequado. Sem criança selecionada, não abrir uma ficha de outra criança. Sem entrega, não fabricar uma produção. Duplicação de toque ou reenvio de partida não deve duplicar saldo no mesmo estado local.

## 9. Jogos, mascote e economia

Os seis jogos desta rodada são originais e têm três descobertas por partida:

- **Pontes de Padrões:** escolher uma peça para continuar uma regularidade.
- **Mochila de Histórias:** ordenar cartões com começo, sequência e fim.
- **Trilha do Cuidado:** experimentar soluções para situações de organização e colaboração.

Cada um tem tutorial, partida, dica, tentativa, pausa, ajustes, resultado, revisão, recomeço e saída. Não há timer punitivo, vidas pagas, ranking, vantagem comprada ou avaliação moral. A adequação pedagógica e a compreensão das instruções ainda precisam de observação com crianças e educadores.

A demonstração aplica crédito fixo por conclusão e deduplica pelo runId local. A especificação de produção propõe economia finita por marcos e validação no servidor; não confundir essa política futura com a simulação de saldo disponível no cliente. Não há prevenção de fraude real no frontend.

Mundo social 3D, chat infantil livre, tutoria por marketplace, criação de conteúdo por IA para crianças e conteúdos extensos ficam em projetos de expansão com validação e proteção próprias.

## 10. Receita e pagamentos

A prioridade comercial é licenciamento SaaS para a escola. Preço por aluno ativo, faixa de porte, mínimo institucional e serviços adicionais são hipóteses a testar com compradores; nenhum valor foi aprovado como tabela comercial.

O acesso familiar essencial, a própria informação da criança e os direitos de privacidade não dependem de extras familiares. A oferta opcional para casa é uma expansão apresentada apenas a adultos. Mensalidade escolar/taxas cobradas dos pais não são a receita SaaS do Classoss; um eventual módulo de recebíveis da escola é outro escopo.

Há dois estados independentes: schoolSubscription e familySubscription. Ler um recado usa readNoticeIds. Responder um evento usa eventResponses. Essas distinções existem nos contratos demonstrativos para impedir efeitos cruzados.

Pix, boleto e cartão do contrato B2B exigem integração de provedor e conciliação. Compras digitais familiares em apps nativos precisam seguir regras atuais da loja e do território; a especificação cita as fontes oficiais. Não exibir um Pix fictício que pareça uma cobrança utilizável nem coletar cartão real no protótipo.

No backend, assinatura, cobrança, recibo e direito de acesso não são a mesma entidade. Processar eventos repetidos e fora de ordem, vencimento, carência, cancelamento, estorno, restauração e troca de conta. Fiscal e retenção contratual precisam de validação profissional antes de vender.

## 11. Segurança e acesso antes de dados reais

O capítulo05 detalha controles e fontes oficiais. O contrato deve dizer quem é controlador/operador em cada atividade; não atribuir automaticamente a mesma base legal a todo o produto.

Antes do piloto real, exigir: vínculo adulto verificado; autorização por tenant/dependente/finalidade no servidor; MFA de acesso privilegiado; revogação efetiva; mídia privada; logs com escopo e retenção; gestão de consentimentos quando aplicáveis; resposta a solicitações; triagem de abuso; backup e restauração testados; revisão de fornecedores e regiões.

Não usar a existência das telas como prova de LGPD, ECA Digital ou WCAG atendidos. Testes negativos precisam tentar abrir outra escola/criança, reutilizar convite, continuar com acesso revogado, revelar contato reduzido, obter arquivo privado e executar uma operação sem capacidade.

## 12. Rede, qualidade e acessibilidade

O protótipo guarda exemplos localmente. Não sincroniza web com mobile nem dispositivos. Jogos carregados podem continuar como prática local. Abrir offline pela primeira vez, enviar mídia, resolver conflito e retomar fila de upload dependem de uma arquitetura posterior.

A produção precisa distinguir “rascunho neste aparelho”, “aguardando envio” e “confirmado pelo servidor”. Tentativas têm chave de idempotência e estado observável. No aparelho compartilhado, cache e rascunhos obedecem a uma política de saída; não manter sessão adulta disponível à criança.

Acessibilidade exige mais que contraste: rótulos, foco, teclado, leitor de tela, escala de texto, alvo de toque, alternativas a arrastar/som/cor e preferência por movimento reduzido. Os jogos têm escolhas por botão; o estúdio tem formas como alternativa ao gesto. A revisão visual e automatizada realizada não é uma auditoria WCAG completa.

## 13. Sequência de entrega sugerida

| Etapa | Saída verificável | Condição para avançar |
| --- | --- | --- |
| Esta rodada | Planejamento, catálogo e dois frontends demonstrativos | Builds, navegação, ações locais, jogos e revisão independente |
| Fundação de produção | Identidade, tenant, vínculos, capacidades, auditabilidade e mídia privada | Testes negativos e revisão de bases/contratos |
| Piloto de rotina | Convite, recado, confirmação, conversa, presença e suporte | Famílias realmente conectadas e rotina observada |
| Pedagogia | Atividade, estúdio, portfólio, devolutiva e jogos revisados | Educadores validam instrução, esforço e compreensão |
| Receita | Contrato SaaS, provedor, conciliação e atendimento financeiro | Ambiente de testes do provedor e direitos consistentes |
| Expansão | Rede, extras familiares, conteúdo e integrações | Evidência de utilidade, viabilidade e proteção |

Não estimar calendário com precisão sem equipe, capacidade e piloto. Uma funcionalidade pode aparecer demonstrada antes de estar pronta para produção; os critérios de liberação devem refletir essa diferença.

## 14. Como medir sem vigiar a criança

Medidas propostas: convites aceitos por famílias autorizadas, primeira comunicação lida, tempo para completar chamada, mensagens respondidas no horário combinado, retrabalho em matrícula, envio/revisão de atividade e satisfação qualitativa de professor/família. Definir denominador, janela e finalidade antes de instrumentar.

Não criar um índice de disciplina da criança nem enviar texto, foto, áudio ou conteúdo de conversa para analytics. Usar eventos operacionais mínimos com identificadores adequados, retenção e acesso definidos. A comparação de escolas precisa respeitar tamanho, contexto e supressão de grupos pequenos.

## 15. Entrega e próximas decisões

O [índice de planejamento](README.md) leva aos capítulos, CSV, revisão e documentação técnica. A especificação de frontend e o plano de execução estão em docs/superpowers. O README da raiz explica como executar, navegar, publicar e distinguir as interações verificadas dos serviços futuros.

Decisões futuras do fundador: nome comercial dos planos, preço e pacote institucional, fornecedores de identidade/cobrança/mídia, escopo jurídico por finalidade, critérios de piloto, retenção documental e eventual prioridade de expansões. Elas não impedem revisar e usar os frontends fictícios desta entrega.


## Expansão infantil funcional

A segunda rodada do mesmo dia implementou quatro companheiros, guarda-roupa em camadas, seis jogos, pintura por regiões, galeria e rascunhos por contexto. O [capítulo06](06-mundo-infantil-funcional.md) contém os percursos atuais e a [revisão da expansão](revisao-mundo-infantil.md) registra os ensaios. Backend permanece posterior.
