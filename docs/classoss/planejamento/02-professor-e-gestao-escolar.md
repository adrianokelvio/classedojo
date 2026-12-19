# Classoss — professor, gestão escolar e operação entre escolas

**Versão de planejamento:** 18/10/2026. **Público confirmado:** escolas privadas pequenas e médias, com educação infantil e anos iniciais. **Cobertura:** professor titular, co-professor, substituto, direção, coordenação, secretaria e administrador escolar. **Inventário:** 63 telas reais — 31 `PRO` e 32 `ESC`. O catálogo de campos, entradas, saídas, exceções e aceite está em [escola-professor.csv](catalogos/escola-professor.csv).

Este documento especifica a experiência desejada e suas regras. A autorização posterior do fundador permite começar a construir as telas com **React Native + Expo, para uso no Expo Go, e painel web em React + Vite**. O backend fica para uma etapa posterior. O primeiro resultado pode usar dados fictícios e estado local para demonstrar jornadas. Visibilidade por perfil na interface, bloqueio visual, mensagens simuladas e recibos de demonstração **não constituem autenticação, autorização, isolamento entre escolas ou proteção de dados implementados**. Cada requisito de segurança abaixo é um requisito do produto conectado a verificar antes de usar dados reais. Hospedagem, integrações, notificações externas e qualquer provedor de backend não são considerados provisionados por este plano.

## 1. O produto que o professor e a escola precisam conseguir operar

O laço diário proposto é: **preparar a turma → registrar o que ocorreu → revisar quem pode receber → família acompanha ou responde → equipe resolve o retorno → histórico permanece compreensível**. A secretaria sustenta esse laço mantendo matrículas e vínculos corretos; a coordenação acompanha o processo pedagógico; a direção define responsabilidades e resolve exceções institucionais. Uma pessoa pode acumular funções numa escola pequena, mas o acúmulo deve ser explícito e revisável.

O Classoss deve preservar a paleta verde/menta/creme e Ossi com kimono e faixa na cintura. Ossi acolhe estados vazios, orienta ações curtas e celebra esforço sem interromper tarefas administrativas. O mascote nunca sinaliza que uma criança é inferior, perdeu valor, precisa comprar algo ou deve manter uma sequência de uso. Disciplina significa hábito positivo, respeito, cuidado e continuidade; o desenho evita ranking público, saldo negativo e comparação de comportamento.

### Evidência e escolha de produto

| Base consultada | O que sustenta nesta especificação | Limite da evidência |
|---|---|---|
| [Produto e papéis do ClassDojo](../../../research/classdojo/01-produto-papeis.md) | A pesquisa documental descreve dono/co-professor, aprovação de equipe, diretório, presença corrigível, portfólio com aprovação, avisos e conversas de intenções diferentes. | É descrição de documentação pública na data da pesquisa; não é teste autenticado de todos os papéis. Não comprova uma separação brasileira de secretaria e coordenação. |
| [Proposta para o Brasil](../../../research/classdojo/05-proposta-brasil.md) | Escola, ano letivo, convite individual, vários responsáveis, rotinas e acesso familiar essencial como conjunto de hipóteses. | São propostas a validar com escolas; não provam demanda, preço aceito ou ganho de tempo. |
| [Matriz de funcionalidades](../../../research/classdojo/06-matriz-funcionalidades.csv) | Permite separar núcleo escolar, itens condicionados e expansões. | Prioridades da pesquisa não eram compromisso de lançamento; este documento amplia as regras operacionais. |
| [Capturas 001–050](../../../research/classdojo/07-telas-001-050.md), [051–100](../../../research/classdojo/08-telas-051-100.md), [101–147](../../../research/classdojo/09-telas-101-147.md) | Estados vazios, permissões do aparelho, convite, alternância de perfis, confirmação, histórico e aparelho compartilhado. | Predominam jornadas familiares e infantis. Não demonstram painel docente, secretaria, direção ou rede funcionando. |
| [Direção visual atual](../../../design/classoss/DIRECAO-ATUAL.md) | Nome, cores, Ossi, kimono e regra de faixa na cintura. | Não equivale a aprovação individual de cada tela futura. |

**São propostas do Classoss, e não fatos sobre o concorrente:** secretaria sem acesso pedagógico amplo; administrador técnico sem leitura automática de conteúdo; substituto com vigência; ausência e justificativa como fatos separados; revisão de audiência antes de envio; isolamento de vínculos em casos de guarda; importação reversível; ausência de ranking; continuidade entre anos sem herdar chats privados. O plano não declara conformidade jurídica nem resolve decisões de guarda. A escola precisa definir seu procedimento de verificação e suas responsabilidades antes da operação real.

## 2. Arquitetura de navegação e superfícies

### Professor

No celular: navegação principal **Hoje / Turmas / Mensagens / Mais**. A turma abre **Visão geral / Crianças / Registros / Portfólio / Atividades / Comunidade / Agenda**; itens P1 podem ficar desativados ou ausentes no piloto. O cabeçalho exibe escola, turma, turno, data e indicador de conexão. O botão de ação apresenta verbos do contexto: Fazer chamada, Registrar rotina, Criar evidência, Escrever aviso.

Na web: barra lateral com as mesmas áreas e espaço de trabalho mais largo. Hoje mostra a próxima tarefa; turma mantém abas e uma coluna opcional de pendências. Alterar escola limpa seleção, busca, prévias, anexos e audiência anteriores. O sistema pede salvar ou descartar rascunho antes da troca, sem publicar por consequência da navegação.

### Gestão escolar

Prioridade de uso em desktop; celular permite consulta, alertas e decisões curtas. A navegação contém **Hoje / Estrutura escolar / Crianças e matrículas / Famílias / Equipe / Comunicação / Atendimento / Acompanhamento / Dados e políticas**. Cada função vê somente itens permitidos. Ausência de um item no menu não substitui autorização no servidor.

O contexto institucional sempre aparece: escola/unidade, ano e papel em uso. O painel de rede (`ESC-032`) é um contexto separado. A rede pode ter acesso a duas de cinco unidades, ou somente a agregados; a seleção da escola exige permissão naquela unidade. Nenhuma tela oferece busca global de crianças entre escolas.

### O que conta como tela

Cada linha do CSV corresponde a um espaço de trabalho com objetivo e estado próprios. Confirmações, escolha de arquivo, prévia de audiência, detalhe de erro, correção de campo e diálogos de desfazer são estados dessas telas. Não contam como telas adicionais. Autenticação geral, recuperação de acesso, notificações comuns e perfil pessoal podem ser fornecidos pelo módulo compartilhado e são dependências, sem duplicação neste catálogo.

| Grupo | IDs | Quantidade | Conteúdo |
|---|---|---:|---|
| Contexto e turma | PRO-001–PRO-005 | 5 | Escolas, Hoje, turma, lista e ficha da criança. |
| Presença e rotina | PRO-006–PRO-010 | 5 | Chamada, correção, rotina coletiva, histórico e reconhecimento. |
| Portfólio e atividades | PRO-011–PRO-017 | 7 | Evidência, revisão, proposta, respostas e devolutiva. |
| Comunidade e comunicação | PRO-018–PRO-025 | 8 | Feed privado, publicação, moderação, conversas, avisos e programados. |
| Preparação e continuidade | PRO-026–PRO-031 | 6 | Agenda, planejamento, relatório, atendimento, projeção e sincronização. |
| Estrutura, matrícula e vínculos | ESC-001–ESC-012 | 12 | Escola, ano, grade, turma, criança, matrícula, família e convites. |
| Equipe, importação e ciclo | ESC-013–ESC-020 | 8 | Acesso profissional, substituição, CSV, transferência e virada do ano. |
| Comunicação, acompanhamento e governança | ESC-021–ESC-032 | 12 | Comunicados, eventos, casos, indicadores, presença, auditoria, políticas, dados e rede. |

## 3. Modelo funcional: identidade, vínculo, matrícula e audiência

**Identidade** identifica uma pessoa autenticada. **Vínculo profissional** autoriza capacidades em uma escola, com início, fim e escopo. **Atribuição de turma** especifica titular, co-professor, especialista ou substituto. **Cadastro de criança** não implica login infantil. **Matrícula** relaciona criança, escola, ano, turma/turno e vigência. **Vínculo familiar** relaciona um adulto verificado à criança com capacidades e restrições próprias. **Audiência** é o conjunto efetivamente elegível para aquele objeto no momento da ação.

Proposta para o Classoss: uma pessoa pode usar a mesma identidade para ser profissional e responsável, mas os contextos devem permanecer separados. Entrar como mãe/pai não libera material profissional; ser professor não abre a ficha de um filho em turma não atribuída. A pesquisa descreve uma escolha diferente de contas no ClassDojo; esta é uma decisão proposta para o Classoss, sujeita à arquitetura de autenticação.

### Estados que precisam ser representados

| Objeto | Estados e diferenças essenciais |
|---|---|
| Vínculo profissional | Convidado, pedido pendente, ativo, afastado, expirado, revogado. Cargo declarado não concede acesso. |
| Atribuição docente | Titular, co-professor ou substituto; vigência; capacidades específicas. Titular é responsável operacional, sem propriedade privada sobre dados da escola. |
| Ano letivo | Preparação, ativo, encerrando, encerrado; reabertura autorizada com motivo. Dois anos podem coexistir na virada. |
| Turma | Preparação, ativa, sem titular, encerrada, arquivada. Arquivar não apaga matrículas nem registros. |
| Matrícula | Prevista, ativa, suspensa quando a escola realmente usar esse estado, encerrada; motivo e data efetiva separados do cadastro da criança. |
| Vínculo familiar | Pedido, em verificação, convidado, ativo, limitado, contestado, expirado, revogado. Um vínculo pode receber avisos e não receber mídia. |
| Registro pedagógico | Rascunho, pendente de sincronização, em revisão, publicado, retificado, retirado da exibição. Retificar conserva autoria e histórico institucional autorizado. |
| Mensagem | Rascunho, programada, na fila local, recebida pelo serviço, entregue ao canal, aberta quando possível, falhou, cancelada antes do envio. Nenhum recibo é presumido. |
| Aviso | Rascunho, aguardando revisão, programado, enviado, parcialmente entregue, retificado, cancelado; confirmação é ação separada de abertura. |
| Importação | Preparada, simulada, confirmada, processando, concluída, parcial, falhou, reversão proposta, revertida, reversão parcial. |
| Transferência | Planejada, em revisão, efetivada, cancelada antes da vigência, retificada após vigência. Mudança de origem e destino é visível por data. |

### Matrícula, série, grade e histórico

A escola configura segmentos, nomes locais das etapas, turnos e sessões (`ESC-003/004`). Uma turma pode ser multietária; a matrícula conserva sua etapa de referência. Contraturno ou especialista não obriga duplicar a identidade da criança. Matrículas simultâneas precisam ter escopos e sessões definidos para evitar duas chamadas conflitantes da mesma sessão.

O histórico guarda turma, ano, matrícula, autoria e contexto originais. Renomear turma não reescreve o significado dos registros passados. Rematrícula propõe uma matrícula futura; não promove todo mundo sem revisão. Crianças que permanecem na mesma etapa, mudam turno, saem ou ainda não têm destino ficam em lista de exceções.

Transferência interna encerra o vínculo de origem na data efetiva e cria/ativa o destino autorizado. O professor de origem não opera registros futuros; o histórico anterior continua sob regras institucionais. Transferência para outra escola, inclusive da mesma mantenedora, requer novo vínculo e processo explícito. Não se transportam chats, documentos de guarda, mídias ou observações restritas por simples mudança de unidade. Um pacote de histórico, quando cabível, passa por seleção, minimização e aprovação (`ESC-031`).

## 4. Permissões propostas e fronteiras

Legenda: **S** = permitido no escopo atribuído; **D** = depende de capacidade/delegação; **R** = consulta restrita ou resumo mínimo; **—** = não permitido por padrão. A matriz é uma proposta de produto. A produção precisa aplicar as mesmas regras em consultas, downloads, jobs, notificações, anexos e filas offline.

| Ação | Titular | Co-professor | Substituto | Coordenação | Secretaria | Direção | Admin técnico escolar |
|---|---|---|---|---|---|---|---|
| Operar turma atribuída | S | S | S na vigência | D por segmento | R cadastral | D | — |
| Fazer chamada e registro de rotina | S | S | S na vigência | D | — | D | — |
| Corrigir chamada do próprio dia aberto | S com motivo | S com motivo | S na vigência | S | — | D | — |
| Aprovar correção de período fechado | — | — | — | S | Protocola | S | — |
| Receber comprovante de ausência | R necessário | R necessário | — por padrão | S | S restrito | D | — |
| Criar evidência/portfólio | S | S | D | D | — | D | — |
| Aprovar entrega infantil | S | S | D | D | — | D | — |
| Publicar à própria turma | S | S | D | D | — | D | — |
| Ler conversa privada de colega | — | — | Só caso designado | Só procedimento específico | — | Só procedimento específico | — |
| Aviso administrativo escolar | — | — | — | D | D | S | — |
| Aviso pedagógico de segmento | D turma | D turma | D turma | S | — | S | — |
| Cadastrar/matricular/transferir | Encaminha | Encaminha | — | D | S | S | D cadastral |
| Ver documento de guarda/restrição | — | — | — | R operacional | D restrito | D restrito | — |
| Alterar vínculo familiar | Encaminha | Encaminha | — | D sem documento amplo | D | S | — por padrão |
| Conceder acesso de profissional | — | — | — | D dentro do limite | D operacional | S com limites | D dentro do limite |
| Alterar políticas de conteúdo | — | — | — | D pedagógico | — | S | D técnico sem conteúdo |
| Consultar indicadores operacionais | Própria turma | Própria turma | Próprio período | Segmento | R administrativo | S | R técnico |
| Exportar histórico de criança | Solicita | Solicita | — | D | D cadastral | D com revisão | — por padrão |
| Consultar auditoria | Próprias ações quando cabível | Idem | Idem | D escopo | D cadastral | D | Eventos técnicos sem conteúdo |
| Encerrar ano | — | — | — | Revisa | D | S | D técnico sem decisão pedagógica |

**Acúmulo:** direção de uma escola pequena pode também ter capacidades de secretaria e coordenação. O cadastro mostra cada concessão, quem aprovou e sua vigência. O sistema não infere capacidades a partir de título de cargo, domínio de email ou propriedade comercial da escola.

**Aprovação institucional:** primeiro gestor exige verificação da instituição; o fluxo não termina por alguém selecionar “diretor”. Profissionais entram por convite ou pedido revisto por pessoa autorizada. Domínio de email pode auxiliar a operação, sem dar acesso amplo automaticamente. Delegação nunca excede o teto do aprovador. Remover o último gestor ativo exige substituir a responsabilidade antes de concluir, com procedimento de recuperação institucional definido.

**Substituição:** início e fim obrigatórios, turma/sessões e capacidades explícitas, acesso ao mínimo para atender a rotina. Sem exportação ampla, revisão de guarda ou delegação de colegas. Conversas só quando encaminhadas como casos identificados, com trecho necessário. Expiração encerra o acesso e impede o envio de rascunhos; registros já feitos continuam com a autoria real.

### Vários responsáveis e situações de guarda

Cada adulto tem vínculo próprio por criança e escola. Relação autodeclarada, como mãe, pai, avó ou tutor, não é autorização. Direito de retirada física, recebimento de comunicados, acesso a portfólio e autorização de mídia são capacidades distintas. O app registra a decisão operacional da escola depois da verificação apropriada; não interpreta documentos para decidir guarda.

Por padrão, um responsável não vê lista, nome, telefone, email, conversa, justificativa ou documento de outro adulto ligado à criança. A indicação “acesso gerenciado pela escola” pode explicar uma limitação sem revelar quem pediu ou o motivo sensível. O professor recebe instruções operacionais mínimas, por exemplo “não incluir esta criança em publicação coletiva”, sem consultar o documento de guarda.

No P0, conversa professor–responsável é individual por vínculo. Enviar recado a todos gera entregas separadas; não cria grupo familiar. Quando a escola desejar uma conversa conjunta no futuro, precisa convidar participantes conhecidos, conferir restrições e obter a decisão apropriada; grupo não é comportamento automático. Responsável não convida outro adulto com aprovação automática.

Alterar restrição deve alcançar sessão ativa, lista de audiência, link de anexo, rascunho, mensagem agendada, exportação pendente e convite antigo. O servidor reavalia permissão ao ler ou baixar. Conteúdo efetivamente baixado fora do serviço não pode ser prometido como recuperável; a interface orienta a escola sobre esse limite sem afirmar que escondeu cópias externas.

## 5. Rotina diária e jornadas completas

### Professor: antes, durante e depois do turno

1. **Preparar o dia:** entra no contexto (`PRO-001`), confere turma, turno e dia em Hoje (`PRO-002`), vê avisos da escola, agenda e pendências de sincronização. Se for substituto, vê vigência e atribuições. Em aparelho compartilhado usa sessão temporária; em aparelho próprio autorizado pode ativar continuidade offline mínima.
2. **Receber a turma:** abre chamada (`PRO-006`), começa com todos pendentes, registra presentes, faltas e atrasos. Pode salvar parcial para atender uma criança. Concluir mostra totais e sessão; nenhum ausente recebe rotina automaticamente.
3. **Registrar a vivência:** usa rotina coletiva com exceções (`PRO-008`), confere a seleção e os recortes individuais; registra uma observação individual separada quando necessário. O sistema informa salvo localmente ou confirmado pelo serviço.
4. **Reconhecer e documentar:** registra atitude concreta (`PRO-010`) ou evidência no portfólio (`PRO-012`). Para foto coletiva verifica todas as crianças identificáveis. Ossi pode oferecer uma confirmação curta, sem cobrir botões nem exigir animação.
5. **Comunicar:** publicação coletiva vai ao feed de turma após prévia (`PRO-019`); orientação que exige resposta vira aviso (`PRO-023`); assunto individual vira conversa (`PRO-022`). Os formatos não são intercambiáveis.
6. **Revisar e responder:** se atividades estiverem habilitadas, abre a fila (`PRO-013`), devolve para ajuste ou aprova (`PRO-014`). Mensagens seguem horário de atendimento; caso administrativo é encaminhado com seleção de trecho (`ESC-026`).
7. **Fechar o turno:** conclui pendências, revisa fila (`PRO-031`), distingue confirmado de não enviado, prepara rascunho de amanhã e bloqueia/sai. O dia não precisa de um registro artificial para atingir uma meta de uso.

### Secretaria

No início, verifica matrículas futuras, pedidos familiares, convites com falha e acessos revogados pendentes de tratamento. Durante o dia, cadastra ou corrige identidade mínima, enturma, verifica vínculos, protocola justificativas sem alterar presença por conta própria e atende solicitações administrativas. No fim, revisa lotes, transferências futuras e casos sem responsável; entrega pendências claras à direção. Não consulta devolutivas pedagógicas para executar essas tarefas.

### Coordenação e direção

A coordenação verifica cobertura de chamada e registros pendentes, apoia professores com dificuldades, revisa planos/relatórios quando a política exigir e decide correções de períodos fechados. A direção mantém responsáveis institucionais, acompanha implantação, resolve mudanças de acesso e denúncias, aprova exportações e mudanças de política. Indicadores não classificam professores por quantidade de fotos nem transformam abertura de mensagem em avaliação de cuidado familiar.

### Jornadas de ponta a ponta

| Jornada | Sequência | Conclusão observável |
|---|---|---|
| Implantação de escola | ESC-002 → ESC-003 → ESC-004 → ESC-006 → ESC-014 → ESC-016/017/018 → ESC-010 → ESC-011/012 → PRO-002 | Turma de teste tem equipe, matrículas, calendário e convites individuais revisados. Nenhum convite é disparado por simples upload. |
| Primeiro dia do professor | Pedido/convite → aprovação ESC-014 → PRO-001 → PRO-002 → PRO-003 → PRO-006 → PRO-008 → prévia → PRO-031 | Professor completa a rotina e sabe quais dados já foram confirmados. |
| Família sem acesso digital | ESC-011/012 → falha registrada → ESC-026 → alternativa operacional → ESC-023 | Escola registra contato presencial/alternativo sem falsificar leitura digital ou expor telefone. |
| Falta com justificativa | PRO-006 ausência → pedido recebido → ESC-028 protocolo → decisão competente → PRO-007 histórico | Ausência permanece como fato; justificativa e abono aparecem como decisão separada. |
| Substituição por uma semana | ESC-013 → ESC-015 → revisão de capacidades/casos → PRO-001/002 → expiração → continuidade do titular | Substituto acessa somente o período autorizado, com autoria própria e sem herdar chat privado completo. |
| Foto com restrição de mídia | PRO-012/019 → identificar crianças → consultar elegibilidade → bloqueio de publicação coletiva → trocar/recortar mídia revisada → prévia | A criança protegida não aparece por identificação ou legenda no público indevido. |
| Atividade com devolutiva | PRO-016 → audiência/prazo → PRO-017 → entrega → PRO-013/014 → ajuste → aprovação → PRO-011 | Comentário interno continua interno; família vê somente versão explicitamente publicada. |
| Mudança de turma no meio do ano | ESC-019 → simulação → data efetiva → ESC-010 → revisão de vínculos/agenda → histórico | Lançamentos futuros usam destino; origem conserva o contexto passado autorizado. |
| Revogação de responsável | ESC-011 → revisão → aplicar → rever convites/filas/links → ESC-029 | Nenhuma nova consulta ou entrega autoriza o vínculo revogado; outros adultos mantêm capacidades próprias. |
| Saída de professor | ESC-015 → revisar rascunhos/envios/casos → transferir responsabilidade → revogar sessões → ESC-029 | Escola continua operando; dados não somem e mensagem não sai em nome de quem perdeu acesso. |
| Encerramento e rematrícula | ESC-020 → revisar exceções → matrículas previstas → reconfirmar equipe/família → encerrar origem → abrir novo ano | Não há promoção, cópia de conteúdo pessoal ou compartilhamento de chats silenciosos. |
| Duas escolas do mesmo profissional | PRO-001 → escola A → salvar rascunho → escola B → nova audiência → retorno A | Rascunhos e anexos continuam no contexto original e nenhuma permissão atravessa a troca. |

## 6. Oito telas prioritárias detalhadas

As disposições abaixo são especificações textuais de layout, sem mockups. Os números de linhas e opções de desktop devem se adaptar a teclado, leitor de tela, largura e tamanho de fonte.

### 6.1 PRO-002 — Hoje do professor

**Entrada e propósito:** após selecionar um vínculo ativo, oferecer a próxima ação real. **Celular:** cabeçalho escola/turma/turno com botão acessível de troca, data e indicador de conexão; cartão principal da chamada; lista curta de pendências; agenda; navegação inferior. **Web:** mesmos dados, lista de turmas à esquerda e pendências ao lado. Sem mosaico excessivo de indicadores.

**Campos e componentes:** data local; turma escolhida; próximo compromisso; chamada por sessão (não iniciada/parcial/concluída); rascunhos; entregas a revisar P1; mensagens; pendências técnicas; último horário de sincronização. O professor escolhe turma favorita sem ocultar a escola. Botão Bloquear fica disponível em uso compartilhado.

**Ações:** Fazer/continuar chamada, Registrar rotina, Abrir mensagens, Resolver pendência, Trocar turma. Atalho só aparece quando permitido. Se a escola configurar dia não letivo, a ação principal é consultar agenda ou preparar rascunho; não criar chamada.

**Estados e erros:** primeira entrada sem turma explica aguardar atribuição; turma vazia encaminha solicitação à secretaria; horário de substituição expirado não oferece operação; erro de mensagens não impede ler agenda já confirmada; dado antigo mostra carimbo de atualização. Permissão revogada durante sessão conduz ao seletor com mensagem neutra.

**Aceite:** (1) docente em duas escolas vê somente contadores do contexto atual; (2) chamada parcial reabre as escolhas já salvas e mantém pendentes; (3) em dia sem aula não é registrada uma falta coletiva; (4) sem rede em dispositivo confiável autorizado a tela mostra dados mínimos conhecidos e identifica que são antigos.

### 6.2 PRO-006 — Chamada do dia

**Layout:** cabeçalho fixo com escola, turma, data, sessão e estado; lista alfabética com nome de uso e identificador mínimo para homônimos; cada linha oferece Presente, Ausente, Atraso, Saída antecipada e Pendente; rodapé mostra resumo e ações Salvar parcial/Concluir. Desktop pode usar tabela; celular usa cartões compactos sem rolagem horizontal obrigatória.

**Campos:** data do dia e sessão configurada; estado por criança; hora de chegada/saída quando aplicável; observação curta restrita; autor e carimbo automático; versão. Todos começam pendentes. “Marcar selecionados presentes” requer seleção e confirmação; o total é anunciado ao leitor de tela. Justificativa é informação posterior, não opção que transforma falta em presença.

**Ações:** selecionar, aplicar estado, desfazer antes de gravar, salvar parcial, concluir com resumo. Após concluir, editar gera correção motivada (`PRO-007`). Data anterior, período fechado ou mudança no calendário pode requerer aprovação (`ESC-028`).

**Regras e erros:** não registrar antes do início da matrícula; não incluir criança já transferida; não criar sessão inexistente. Concluir com pendentes pede revisar ou assumir estado explícito “chamada parcial”; nunca converte pendente em ausência silenciosamente. Se outra pessoa gravar, apresentar diferenças e manter tentativa em rascunho, sem sobrescrever. O offline confirma apenas a fila local; falta de espaço deve interromper o salvamento com mensagem precisa.

**Aceite:** (1) turma de 20 com 17 presentes, 2 ausentes e 1 pendente continua parcial; (2) dois docentes alteram a mesma linha e recebem conciliação por versão; (3) repetição técnica da mesma operação cria um registro; (4) abono aprovado acrescenta decisão à ausência; (5) transferência efetiva hoje retira aluno da sessão posterior e preserva sessão anterior.

### 6.3 PRO-008 — Registro coletivo com exceções

**Layout:** fluxo na mesma tela em quatro etapas visíveis: **O que aconteceu / Crianças / Exceções / Revisão**. Desktop mantém resumo lateral; celular mostra progressão textual e botão Voltar, sem apagar campos. A seleção explicita turma e dia.

**Campos:** tipo habilitado pela escola; momento; data/hora do fato; valor coletivo adequado ao tipo; crianças selecionadas; exceções por criança; observação; compartilhamento com família ou nota interna quando permitido; anexos opcionais. Exemplos: refeição com participação registrada, sono com intervalo de descanso, higiene com registro objetivo, vivência com descrição curta. Não há campos de diagnóstico ou medicação neste núcleo.

**Regras:** valores coletivos preenchem somente selecionados; ausência não presume consumo, sono ou participação. Exceção substitui o campo daquela criança; texto de uma exceção nunca entra na publicação coletiva. A prévia permite alternar “o que a família de cada criança verá”. Campos restritos permanecem em seção interna e não migram por padrão ao recorte familiar. Vídeo e áudio são expansão, não condição do registro diário.

**Erros e recuperação:** criança saiu da turma durante edição; tipo de rotina foi desativado; horário final anterior ao inicial; observação incompleta quando necessária; mídia inelegível; conexão caiu; parte dos registros entrou em conflito. O sistema informa quantidade confirmada, pendente e recusada, preservando os demais rascunhos. Reenviar usa identificador da operação e das linhas.

**Aceite:** (1) 18 crianças com duas exceções geram 18 recortes corretos; (2) a família de Ana nunca recebe o texto escrito sobre Bruno; (3) desmarcar criança remove sua prévia e não preserva um envio oculto; (4) falha em duas linhas permite revisar apenas essas duas sem duplicar as 16 confirmadas.

### 6.4 PRO-019 — Compor publicação e revisar audiência

**Layout:** editor com legenda e anexos; identificação das crianças na mídia; destino; comentários; prévia final. Cabeçalho e botão Publicar mostram turma. Na web pode haver coluna “Quem recebe”; no celular a prévia final é etapa obrigatória antes de publicar, sem contar como nova tela do inventário.

**Campos:** texto, imagem/PDF permitido, descrição da imagem, autoria, data do fato opcional, crianças identificáveis, turma, configuração de comentários herdada da escola, enviar agora/agendar P1. No P0 uma turma; multiturma P1 cria distribuição e interações isoladas por turma e torna edições/cancelamentos por destino compreensíveis.

**Audiência:** resumo informa crianças e vínculos elegíveis, exclusões e casos sem canal. Um post de comunidade pode ser visto por todas as famílias elegíveis da turma; não tem a mesma audiência de portfólio individual. Se existe criança identificável sem elegibilidade para esse público, bloqueia publicação e oferece substituir mídia, produzir recorte revisto ou salvar rascunho. Desfoque automático não é tratado como garantia de anonimização.

**Erros e recuperação:** upload em progresso não habilita publicação; mídia em quarentena exige aguardar; legenda com informação individual sensível pede revisão; troca de escola não reaproveita destinatários; agendamento pausa se matrícula/restrição/política mudar. Cancelar um programado é diferente de retirar conteúdo já entregue. Retificação versiona e avisa quando necessário.

**Aceite:** (1) restrição adicionada após o rascunho é reavaliada antes de enviar; (2) publicação coletiva não apresenta observação interna do aluno; (3) falha de upload mantém legenda e seleção; (4) em multiturma futura, comentário de uma turma não aparece na outra.

### 6.5 PRO-022 — Conversa privada

**Layout:** lista de conversas à esquerda na web; no celular uma conversa ocupa a tela com retorno à caixa. Cabeçalho fixo identifica escola, criança, adulto destinatário e profissionais participantes. O aviso de horário fica próximo ao compositor. Anexos mostram estado e possibilidade de retentar. Botão Encaminhar caso exige selecionar o que será enviado.

**Campos:** texto; anexo; resposta vinculada a mensagem; data de agendamento P1; assunto/categoria opcional; autor; recibos disponíveis. O conteúdo não é emergência; não existe botão pago para atravessar horário de silêncio. A escola informa seu canal presencial/telefônico apropriado para situações imediatas, sem prometer monitoramento permanente.

**Regras:** P0 um vínculo familiar por conversa. Outro adulto da mesma criança tem conversa separada. Co-professor não lê automaticamente a conversa privada do titular. Caso designado pode acrescentar profissional autorizado com aviso claro de participantes; encaminhamento não copia a thread inteira por padrão. A gestão não recebe acesso irrestrito por ser gestão; revisão excepcional exige procedimento, justificativa, escopo e auditoria.

**Estados:** enviando, recebido pelo serviço, entregue, aberto quando disponível, falha, anexo recusado, destinatário sem vínculo, conversa encerrada, fora do atendimento. Push recusado não significa mensagem não entregue ao app; recibo de abertura não significa compreensão. Fora do horário a mensagem continua acessível sem despertar docente. Edição/retirada preserva a trilha segundo política definida.

**Aceite:** (1) enviar ao adulto A não revela existência, contato ou mensagens do B; (2) substituto sem caso designado não abre conversa do titular; (3) no horário silencioso não há push sonoro e a interface informa o próximo atendimento; (4) encaminhar apenas duas mensagens envia essas duas com anexos explicitamente selecionados; (5) destinatário revogado antes do envio faz a operação ser recusada, mantendo texto recuperável para revisão apropriada.

### 6.6 ESC-010 — Matrícula, rematrícula e enturmação

**Layout:** identificação da criança à esquerda/topo, formulário da nova matrícula no centro, histórico e resumo de impacto à direita/aba. A ação final é Confirmar matrícula, acompanhada de data efetiva e turma. Não há botão genérico Salvar que misture alterar cadastro, transferir e enviar convites.

**Campos:** criança existente ou cadastro mínimo; ano; turma; etapa; turno/sessões; início/fim; estado; motivo; matrícula anterior; contraturno; identificador externo se importado. O histórico exibe períodos sem oferecer apagar registros usados. A prévia informa quem passa a operar o cadastro e quais conexões familiares precisam de revisão.

**Regras:** o mesmo cadastro local pode ter mais de uma matrícula compatível; sobreposição de sessões exige resolver conflito. Capacidade da turma é alerta operacional, não barreira financeira automática. Rematricular cria proposta futura e não copia avaliações ou chats. A transferência entre escolas é fluxo específico, mesmo sob uma rede. Vínculo familiar acompanha somente conforme decisão revisada, vigência e política; não se recria pelo sobrenome.

**Erros e recuperação:** turma em ano diferente, data fora do ano, código duplicado, provável cadastro duplicado, sobreposição, destino não autorizado, outro usuário alterou o vínculo. Nenhum convite é disparado pela tentativa de salvar que falhou. Alteração que afeta sessão já concluída exige procedimento de correção, sem apagar presença.

**Aceite:** (1) matrícula futura não entra na chamada de hoje; (2) troca de turma na data efetiva encerra origem e ativa destino em uma operação consistente; (3) rematrícula mantém histórico anterior identificável; (4) selecionar profissional ou turma de outra escola é impedido; (5) irmãos com o mesmo responsável continuam cadastros distintos, com capacidades por criança.

### 6.7 ESC-011 — Vínculos familiares e restrições

**Layout:** ficha da criança com abas Vínculos / Pedidos / Histórico. Cada adulto ocupa cartão independente com nome verificado, capacidades e vigência. Área restrita de comprovação só aparece a quem pode verificá-la. Resumo de impacto antecede Conceder/Restringir/Revogar. Para professor, uma versão de consulta mostra somente orientação operacional.

**Campos:** pessoa verificada; relação autodeclarada; criança/matrícula; comunicação; portfólio; mídia; logística/retirada; período; escopo de histórico; método de verificação; referência da comprovação; justificativa; revisor; data efetiva. Documento delicado não vai em observação livre e não é anexado ao feed. Vínculo contestado tem responsável pela resolução e prazo interno, sem decisão automática.

**Regras:** conceder retirada física não concede acesso ao app; receber aviso não concede portfólio. Somente o adulto verificado recebe o convite do seu vínculo. Não se mostra a outro familiar a existência de restrição, documento, endereço ou contato de terceiro. Restrições precisam ser aplicadas a links e filas já existentes, não só ao próximo post. Decisão emergencial de acesso deve gerar registro e revisão pelo procedimento da escola.

**Erros e recuperação:** adulto duplicado, pedido sem evidência suficiente, token expirado, contato errado, restrição com datas contraditórias, disputa, indisponibilidade de aprovador, efeito em envio já iniciado. A interface informa o que ainda pode ser interrompido e o que já foi entregue; não promete apagar cópias externas.

**Aceite:** (1) revogar mídia de A conserva avisos de A se permitidos e não altera B; (2) convite antigo revogado não volta a conceder acesso; (3) professor vê “não publicar imagem” e não o documento de guarda; (4) sessão de A perde autorização de nova leitura/arquivo imediatamente no produto conectado; (5) histórico mostra quem tomou a decisão sem expor a evidência ao papel sem acesso.

### 6.8 ESC-017 — Prévia, erros e impacto da importação CSV

**Layout:** fluxo **Arquivo e mapeamento (`ESC-016`) → Prévia (`ESC-017`) → Resultado (`ESC-018`)**. A prévia mostra resumo por situação e tabela com número da linha, objeto, ação prevista, antes/depois e erro. Filtro separa Válidas / Alertas / Bloqueadas. Barra final mostra o número exato de linhas a confirmar e mantém envio de convites desligado.

**Campos e limites iniciais propostos:** arquivo CSV UTF-8; cabeçalho; separador vírgula ou ponto e vírgula detectado com confirmação; identificador externo estável; código escolar; nome; ano; turma; datas; modo criar/atualizar. Proposta para piloto: até 2.000 linhas e 5 MB por arquivo, com mensagem antes de enviar; limites devem ser revistos na medição real. Importação de alunos/matrículas é P0; equipe e vínculos em lote precisam da revisão de acesso apropriada. Não importar senhas, diagnóstico, documento de guarda ou aprovação familiar automática.

**Validações:** obrigatórios, formato de data, ano/turma existentes, referência cruzada, identificador repetido, provável duplicata, matrícula incompatível, datas fora da vigência, responsável não verificado. Valores que possam executar fórmula em planilha são tratados como texto seguro na exportação de erros. CSV de erro minimiza dados; não repete documentos desnecessários.

**Confirmar:** nenhum dado muda até uma confirmação explícita após a simulação. A escola pode corrigir o arquivo ou escolher subconjunto válido; ignorar linhas é registrado. No momento de aplicar, conferir novamente versões e permissões. Mesmo lote/linha não cria duplicação ao retentar; resumo distingue aplicadas, recusadas e pendentes.

**Desfazer:** `ESC-018` primeiro simula compensação. Cadastro novo ainda não usado pode ser desativado/revertido; matrícula que já recebeu presença não pode ser apagada. Edição posterior, vínculo verificado ou registro publicado gera conflito para decisão individual. Desfazer não é apagar auditoria. Arquivo original temporário tem retenção operacional curta definida pela escola/serviço; o protocolo do lote permanece minimizado.

**Aceite:** (1) simular 100 linhas, com 7 bloqueadas, não muda cadastro; (2) confirmar exatamente as 93 selecionadas mostra resultado por linha e zero convites enviados; (3) repetir arquivo não duplica matrículas; (4) desfazer lote com uma matrícula já usada reverte o elegível e explica esse conflito; (5) mudar o mapeamento invalida a prévia anterior e exige nova validação.

## 7. Comunicação, anexos, moderação e atendimento

### Quatro objetos diferentes

**Conversa privada** trata de uma criança e adulto conhecido. **Aviso** orienta e pode pedir confirmação, com entregas individuais. **Publicação da turma** compartilha vivência com audiência coletiva privada. **Caso institucional** organiza uma solicitação por categoria e equipe responsável. A interface explica destinatários e comportamento antes do envio. Uma publicação não vira grupo de chat por receber comentário; um aviso para todos não revela participantes entre si.

Recibos distinguem recebido pelo serviço, entregue ao canal, aberto quando tecnicamente disponível e confirmado por ação. O prazo de resposta é informado. Confirmação pode ser por adulto ou por criança conforme o objetivo, declarado no aviso; autorização formal específica é outro objeto futuro, sem inferir concordância por leitura. Novos vínculos não recebem automaticamente todo aviso histórico; a escola escolhe reapresentar um conteúdo depois de verificar sua pertinência.

Agendamentos P1 guardam hora local e fuso; horário silencioso não impede salvar mensagem nem garante resposta. Antes do envio, reavaliam autor, vínculo, matrícula, destinatários, mídia e política. Se algo importante mudou, o job pausa e solicita revisão. Editar programado cria nova versão; cancelar depois do início informa o subconjunto já enviado. Notificações de retificação devem alcançar quem recebeu a versão anterior ainda elegível, sem reabrir acesso revogado.

### Anexos

Proposta de limite inicial, não capacidade já medida: no P0 até cinco anexos por registro, imagens e PDF, até 20 MB por arquivo; validar tipo real, não só extensão. HEIC precisa de caminho de visualização/alternativa; erro não pode apagar legenda. Vídeo e áudio são P1, com referência inicial de vídeo de até 60 segundos/100 MB e áudio de até 60 segundos/10 MB; custos e acessibilidade precisam de medição antes de ativar.

Estado de arquivo: selecionado → validando → enviando → processando/verificação → disponível ou recusado. Exibir progresso e retentativa individual; proteger contra publicação de arquivo ainda não processado. Anexos têm autorização na leitura e link temporário, sem URL pública permanente. Fotos pedem descrição útil; áudio/vídeo precisam de alternativa textual antes de virar conteúdo essencial. O produto não promete reconhecimento automático de crianças ou validação infalível de autorização de imagem.

### Moderação

`ESC-025` recebe denúncias, retirada por exposição e encaminhamentos. Prioridade considera risco de exposição, segurança e necessidade de resposta; não é placar de comportamento. O revisor vê somente evidências necessárias e fica identificado na trilha. Quem denuncia não é exposto à comunidade. Ocultar é reversível quando cabível; recurso ou contestação tem registro. A escola mantém seu protocolo presencial para proteção e casos urgentes; a moderação digital não o substitui.

Comentários podem estar desativados no P0 por política da escola. Quando ativos, são limitados à comunidade autorizada e podem ser ocultados com motivo. Grupos familiares amplos, mensagens entre crianças e conversa privada entre famílias ficam fora do núcleo inicial, exigindo operação de moderação própria antes de habilitar.

## 8. Portfólio, atividades, planejamento e relatórios

Portfólio é história individual de evidências, com data do fato, autoria, objetivo opcional, mídia e audiência. A família vê o que foi publicado para seu vínculo, não o rascunho ou observação interna. A criança pode participar por mediação docente; não precisa ter conta autônoma para o professor registrar uma vivência. Nome de quem produziu e de quem enviou/revisou são preservados separadamente.

Atividade P1 informa instrução, formato, prazo e acessibilidade. Uma devolutiva tem campos explicitamente distintos: orientação para a criança, comentário interno da equipe e texto a compartilhar com a família. Aprovar uma entrega não transforma comentários internos em públicos. Versão nova reabre revisão. Ausência de entrega pode refletir falta de acesso, ausência ou ajuste individual; não é rótulo de falta de disciplina.

Planejamento P1 organiza semana/aula, objetivos, proposta, materiais e vínculo opcional com atividade. Objetivos curriculares podem ser adicionados com revisão docente; o sistema não afirma que o plano foi certificado. Adaptar planejamento para outra turma remove nomes, anexos identificáveis e observações pessoais. Compartilhar modelos entre escolas exige operação consciente, sem transportar dados da origem.

Relatório individual P1 usa conquistas, interesses, apoios e próximos passos, com evidências selecionadas. O professor revisa texto e audiência, a coordenação pode aprovar conforme política e a família recebe uma versão publicada. Não há diagnóstico automático, classificação pública ou comparação de comportamento. Geração de texto por IA, se investigada no futuro, precisa de proposta separada, revisão humana e decisões explícitas sobre dados; não é dependência do núcleo.

## 9. Acessibilidade, conexão fraca e aparelho compartilhado

### Acessibilidade como requisito de operação

Os fluxos principais precisam funcionar com teclado e leitor de tela: ordem de foco previsível; rótulos reais; título da tela anunciado; erro associado ao campo; resumo de erro com foco; estado de sincronização comunicado sem depender de cor. Presença e status usam texto/ícone além do verde. Interações de seleção têm área de toque confortável e não exigem gesto preciso, arrastar ou segurar.

Fonte ampliada não pode esconder Publicar/Cancelar ou a audiência. Tabelas oferecem alternativa de lista. Data e hora seguem convenção local e explicam fuso quando necessário. Conteúdo usa linguagem simples e frases curtas; foto tem descrição, vídeo tem legenda/alternativa, áudio tem alternativa textual. Preferência de movimento reduzido elimina confetes e animação não essencial. Ossi nunca segura informação crítica só em uma expressão visual.

### Conexão e sincronização

A interface distingue **salvo neste aparelho**, **enviando** e **confirmado pelo serviço**. Em dispositivo próprio confiável autorizado, offline P0 pode permitir lista mínima da turma, chamada e rascunho de rotina. Conteúdo é localmente protegido, separado por conta/escola, com expiração e limpeza ao sair/revogar; o mecanismo precisa de projeto e teste no backend e nos aplicativos reais. Não há promessa de offline seguro baseada apenas no estado React do protótipo.

Cada operação tem identificador estável e versão do objeto. Retentativas não duplicam. Conflito não sobrescreve silenciosamente outra pessoa; mostra diferenças e caminho de revisão. Mudança de matrícula, restrição ou vínculo antes da confirmação pode recusar o envio. Arquivo interrompido retoma ou reinicia de forma explícita, sem reabrir permissão expirada.

No modo compartilhado, não persistir lista, mídia ou texto sensível após bloqueio/saída. Evitar prévias em notificações e no seletor do sistema; proibir exportação indiscriminada; usar bloqueio por inatividade e retorno protegido ao contexto docente. O tempo exato de bloqueio deve ser configurado pela escola e testado na rotina. Se o aparelho não permite armazenamento temporário seguro, oferecer modo conectado com rascunho somente durante a sessão e explicar a limitação antes de trabalhar offline.

## 10. Multi-escola e continuidade institucional

1. **Chave de contexto:** toda matrícula, turma, caso, registro, mídia, recibo e política pertence a uma escola. Filtros e identificadores técnicos precisam carregar esse contexto. Possuir um identificador de outra unidade não autoriza consultar seu conteúdo.
2. **Capacidades por unidade:** profissional pode ser professor na A, coordenador na B e responsável na C. Nada é herdado pela troca. Cargo de rede é concessão adicional; propriedade da mantenedora não basta.
3. **Tempo e fuso:** cada escola define calendário e fuso. Data escolar de presença difere do carimbo técnico de gravação. Agendamento de uma unidade não assume o fuso de outra.
4. **Diretório e fontes:** P0 cadastro institucional e importação assistida. Se houver integração futura, explicitar fonte oficial dos campos, identificador externo, precedência, conflitos e quais campos locais continuam editáveis. Não prometer compatibilidade universal com ERP brasileiro.
5. **Políticas:** rede pode propor padrão; a implantação precisa resolver conflitos e aplicar o acesso mais restrito enquanto não houver decisão. Não ampliar direitos silenciosamente. P1 não precisa centralizar conteúdo pedagógico individual para oferecer agregados operacionais úteis.
6. **Unidade que sai da rede:** interromper delegações da rede, preservar operação local conforme contrato/processo, rever jobs, downloads, fontes externas e titularidade administrativa. Não remover automaticamente registros históricos da escola.
7. **Duplicatas e transferências:** evitar busca global de crianças. Intercâmbio entre escolas exige identidade verificada, finalidade e conjunto aprovado. Mesmo nome ou documento coincidente não faz fusão automática.
8. **Rede no piloto:** o mesmo professor pode ter dois vínculos desde P0; o painel agregado `ESC-032` é P1. Isso permite isolamento correto antes de vender gestão de rede.

## 11. Alertas, indicadores e governança de dados

Alertas acionáveis: turma sem titular; convite expirado; responsável sem canal; chamada parcial; rascunho não sincronizado; alteração de audiência; programado pausado; matrícula sobreposta; acesso expirando; importação parcial; caso sem responsável; anexo recusado; risco de exposição. Cada alerta tem contexto, motivo, próximo passo, responsável e estado resolvido/adiado. Não usar alerta vermelho para pressionar família a abrir foto ou professor a postar por frequência artificial.

`ESC-027` mostra cobertura operacional com denominador, período e última atualização: matrículas com vínculo ativo, turmas com chamada concluída, entregas a revisar, envios com falha. Não compara valor pedagógico pelo número de mensagens/fotos. Recortes com poucos participantes e informação sensível devem ser suprimidos ou reunidos; referência inicial de menos de cinco pessoas pode orientar esse desenho, sujeita à análise de risco e utilidade. Não exibir tabela de “piores crianças”, “famílias ausentes” ou “melhores professores”.

`ESC-029` registra concessão/revogação, matrícula/transferência, importação, correção de presença, publicação/retificação, acesso excepcional, exportação e mudança de política. Campos mínimos: quem, capacidade em uso, escola, objeto, ação, momento, motivo, antes/depois minimizado e referência de aprovação. A trilha não é editável por quem opera o fato e sua consulta também é registrada. Não conservar cópia integral de toda conversa em logs técnicos.

`ESC-031` atende solicitações verificadas e exportações: finalidade, pessoa, escopo, período, seleção, revisão, aprovação, pacote, prazo de acesso, revogação e protocolo. Exportação individual remove dados de outras crianças e adultos. Download precisa de autorização e expiração; não enviar arquivo sensível como anexo livre de email por padrão. Retenção, descarte, correção, oposição/restrição quando aplicáveis e tratamento de pedidos precisam de política institucional específica; este documento não escolhe uma base jurídica nem afirma atendimento legal automático.

## 12. Prioridade e limites de escopo

A prioridade se refere à **capacidade inicial de cada tela**; estados de expansão estão identificados no catálogo. O conjunto tem **49 telas P0, 13 P1 e 1 P2**. Isso é cobertura da visão de produto, não uma estimativa de que todas devem ser construídas integralmente numa única sprint. Muitos controles P0 são pequenos espaços administrativos ou tarefas assistidas que tornam a rotina de piloto operável.

| Faixa | Núcleo da entrega | O que pode ser simplificado sem eliminar controle |
|---|---|---|
| P0 — piloto operacional | Vínculos, estrutura mínima, matrículas, equipe, chamada, rotina, reconhecimento contextual, evidência docente, publicação privada, conversa individual, avisos, horário, importação assistida, transferência, moderação, auditoria e exportação controlada. | Importação pode ser assistida; exportação pode exigir revisão humana; políticas podem usar poucos padrões seguros; comentários podem começar desativados. Permanecem prévia, escopo, vigência, autoria e correção. |
| P1 — expansão | Revisão de entregas infantis, atividades, programados, agenda/eventos, planejamento, relatório individual, encerramento com rematrícula em lote, indicadores ampliados e painel de rede. | Ativação por módulo e escola, com treinamento; multiturma e mídias ricas só depois de medir custo e compreender audiência. |
| P2 — opcional | Projeção e ferramentas de sala (`PRO-030`). | Timer e instrução podem preceder sorteio/grupos. Não é dependência da comunicação escolar. |

### Corte recomendado para a primeira demonstração local

Demonstrar com dados fictícios: selecionar contexto → Hoje → chamada → rotina com exceções → prévia/publicação → mensagem → gestão de matrícula/vínculo → importação com erros → correção/histórico. Portfólio, atividade, relatório, virada de ano e rede podem ser navegáveis com estados de exemplo, claramente identificados. Esse corte é demonstração da experiência e não comprovação de entrega de mensagens, execução de importação real, sincronização segura ou aplicação efetiva de permissões.

Antes de dados reais, verificar no produto conectado: isolamento entre escolas e perfis; vigência e revogação; links de anexos; alterações de audiência; fila offline; operações idempotentes; conflito concorrente; trilha de alterações; restauração/continuidade; seleção e minimização de exportações; processo institucional de solicitações. Os cenários de aceite do CSV são requisitos de verificação, sem alegar que já passaram.

### Fora do núcleo desta especificação

ERP financeiro, mensalidades, emissão fiscal, boletim oficial, diário oficial, prontuário, prescrição/administração de medicamentos, decisão de guarda, controle físico de retirada, biometria/reconhecimento facial, rede social pública, chat aberto entre crianças, marketplace de tutores, mundo 3D, pontuação punitiva e campanhas comerciais para crianças. Integrações de WhatsApp/SMS, SSO institucional, ERP, calendário externo e IA exigem desenho, custos, disponibilidade e autorização próprios antes de prometer funcionamento.

### Questões a validar em escolas pequenas e médias

Escolher qual rotina abre o piloto por etapa: alimentação/sono, chamada, comunicado ou portfólio; medir tempo antes/depois sem inventar um ganho; descobrir quem acumula secretaria/coordenação e quais delegações são necessárias; observar aparelhos compartilhados e sinal real; entender como a escola verifica responsáveis e mudanças de guarda; testar nomes locais de etapas, turnos e contraturno; confirmar política de comentários, revisão pedagógica e atendimento; medir taxa de convites concluídos e motivos de falha; validar como a escola encerra o ano e entrega histórico. Essas decisões refinam o produto; não são validações de mercado já realizadas.

## 13. Critério de pronto deste planejamento

- Catálogo UTF-8 com 63 IDs únicos, uma linha por tela e quinze colunas preenchidas.
- As jornadas conectam cadastro/matrícula a uso diário, correção, comunicação, transferência e encerramento.
- Cada papel tem fronteiras, inclusive co-professor, substituto, secretaria e administrador técnico.
- Há estados de rede, aparelho compartilhado, concorrência, expiração e restrição de audiência.
- Oito telas prioritárias descrevem layout, ações, campos, erros e cenários observáveis.
- Requisitos futuros e estado de protótipo local ficam separados; evidência ClassDojo e proposta Classoss não são confundidas.

O arquivo CSV é o inventário operacional deste capítulo. Se uma decisão futura mudar a quantidade de telas, o documento e o catálogo devem ser atualizados juntos, preservando IDs publicados sempre que o objetivo da tela permanecer o mesmo.
