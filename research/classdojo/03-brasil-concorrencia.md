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
