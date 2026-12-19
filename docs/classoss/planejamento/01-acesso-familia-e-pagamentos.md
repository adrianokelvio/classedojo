# Acesso, experiência da família e pagamentos Classoss

**Referência: 18/10/2026.** Recorte confirmado: educação infantil e anos iniciais em escolas privadas pequenas e médias brasileiras. Modelo proposto: **licença SaaS paga pela escola**, comunicação essencial incluída para responsáveis e alunos, premium familiar opcional em P1. **Preços, pacotes comerciais, periodicidade final e fornecedores não estão definidos.** As propostas numéricas de pesquisas anteriores são hipóteses de teste, não uma tabela aprovada.

Este documento especifica produto e jornadas. O protótipo web usa Vite/TypeScript/React/shadcn-ui/Tailwind; o mobile usa React Native/Expo para demonstração. Backend, autenticação real, gateway, lojas, RevenueCat, faturamento e emissão fiscal não estão configurados neste escopo. Dados, senhas demonstrativas, convites e pagamentos devem ser explicitamente fictícios. Não receber cartão, CPF, OTP, comprovante, documento ou credencial real.

O [catálogo de acesso, família e pagamentos](catalogos/familia-acesso-pagamentos.csv) contém **56 telas**, com as mesmas 15 colunas dos demais catálogos: **ACC-001–018, FAM-001–024 e PAG-001–014**. Regras de tenant, privacidade, consentimento por finalidade, guarda, direitos, dispositivos e operação estão no [capítulo de segurança](05-seguranca-privacidade-e-operacao.md); suas telas SEG não são duplicadas aqui.

## 1. Decisões que sustentam a experiência

- Uma identidade adulta pode ter vários papéis, escolas e dependentes. O contexto ativo sempre indica **quem usa, em qual escola, com qual papel e sobre qual criança**. Trocar o contexto limpa dados da visualização anterior.
- Infantil participa com mediação; anos iniciais podem ter experiência supervisionada conforme política e avaliação própria. A existência de uma ficha não exige e-mail, senha ou CPF da criança.
- A escola confirma matrículas, equipe e associações. Escolher “gestão” na entrada não cria privilégio de gestor; receber um convite encaminhado não prova responsabilidade legal.
- A família não paga para receber recado, conversar no canal escolar essencial, consultar a evidência escolar incluída, responder autorização, pedir ajuda, denunciar ou exercer direitos.
- Assinatura da escola, premium doméstico e eventual mensalidade escolar são produtos e obrigações diferentes. Não cobrar automaticamente da família porque a escola tem uma fatura vencida.
- As telas devem apresentar tarefas e consequências em linguagem simples. Confirmação de leitura, presença em evento, autorização de passeio e consentimento de dados não são equivalentes.
- Nenhum recurso da criança contém checkout, cobrança, pressão para comprar, ranking de assinantes ou mensagem sobre inadimplência dos adultos.

**Prioridades:** P0 = núcleo e controles antes de dados reais; P1 = expansão após validar adoção e operação; P2 = hipótese futura. Prioridade do fluxo não significa que o protótipo já possui autenticação, autorização ou cobrança em produção.

## 2. Mapa de acesso e onboarding

| Bloco | IDs | Entrega e saída |
|---|---|---|
| Entrada | ACC-001–002 | Boas-vindas e intenção de papel; não concede autorização |
| Conta adulta | ACC-003–005 | Login/cadastro e contato verificado; sem associação automática à criança |
| Convite | ACC-006–007 e ACC-017 | Resgate, revisão do vínculo e recuperação de convite indisponível |
| Contexto | ACC-008 | Escola, papel e dependente permitidos pela identidade |
| Recuperação | ACC-009–010 | Solicitação neutra e recuperação com controle de sessão |
| SSO | ACC-011–012 | Provedor institucional e resolução de conflito sem mesclar filhos |
| MFA | ACC-013–014 | Desafio, fatores e recuperação; obrigatório no console interno |
| Primeira experiência | ACC-015–016 | Primeiro valor e permissões de aparelho pedidas quando necessárias |
| Modo infantil | ACC-018 | Entrada mediada e retorno protegido à área adulta |

**Jornada da família convidada:** abrir convite → reconhecer escola → entrar/criar conta adulta → verificar contato → escola validar associação → revisar filho/papel → entrar no Hoje → ler primeiro recado → escolher notificações opcionais. Interrupção preserva etapa sem consumir novamente o convite de forma inconsistente. O deep link retoma o destino somente depois de validar sessão, vínculo e audiência.

**Adulto sem convite:** criar conta não oferece busca pública de alunos. Explicar “peça um convite à sua escola”, oferecer contato institucional verificado e permitir voltar. Não pedir nome completo/nascimento da criança para tentar adivinhar matrícula. Se a escola ainda não usa Classoss, captar somente interesse adulto no fluxo comercial separado; não simular uma escola ativa.

**Professor/gestão:** convite institucional e validação de função levam à home adequada. Cadastro interessado pode solicitar contato, mas importar turma ou convidar famílias depende da escola autorizada. Primeiro gestor, autoridade de contratação e eventual substituição precisam de comprovação operacional definida; domínio de e-mail ou CNPJ com dígito válido não bastam.

**Vários filhos/escolas:** aceitar um convite adiciona uma associação específica. A tela de escolha lista apenas contextos permitidos. Um segundo filho pode estar pendente ou ter restrições diferentes. Um professor que também é responsável troca o contexto explicitamente; uma conversa docente não aparece na caixa de mensagens da família.

### Cinco telas prioritárias de acesso

**ACC-003 — Entrar.** Campos: e-mail ou telefone com país, método de acesso disponível, senha apenas no produto futuro, mostrar/ocultar, recuperar e SSO quando habilitado. Validar formato sem bloquear colar/autofill; e-mail recebe trim, preservando significado; telefone normalizado com país no backend futuro. Resposta de credencial inválida é neutra. Estados: inicial, validando, contato incorreto, tentativa limitada, offline, sessão expirada e MFA. Saída futura é sessão validada e escolha de contexto; na demonstração, “Entrar na demonstração” dispensa segredo real e explica que os dados são fictícios.

**ACC-004 — Criar conta adulta.** Campos: nome de uso, e-mail **ou** telefone, país/DDD quando aplicável, método de acesso, versão dos termos e link do aviso. CPF, data de nascimento da criança, endereço residencial e escola por busca não são requisitos gerais. Separar aceite de termos de eventual escolha opcional de marketing e de consentimentos por finalidade. Validar contato e nome sem exigir um sobrenome como regra universal. Estados: rascunho, erro de campo, contato já usado com resposta apropriada sem enumeração, envio pendente e falha recuperável. Conta criada ainda não lê registros infantis.

**ACC-005 — Verificar contato.** Mostrar destino mascarado, campo que aceita colar código, botão verificar, reenviar com espera, corrigir contato e ajuda. Contrato futuro: segredo de uso único, validade curta, tentativas limitadas e vínculo à transação pretendida. Não mostrar nome de criança para provar que o contato existe. Estados: enviado, código incorreto, expirado, já usado, envio atrasado, limite e sucesso. Reenviar deve ter política clara para invalidação do anterior. Nunca registrar código ou link integral em telemetria.

**ACC-006 — Convite.** Entradas: deep link, QR ou código individual. Mostrar apenas origem institucional e papel de forma compatível com o risco; não colocar dados pessoais no URL/QR. Ação: verificar e ir para autenticação/revisão. Contrato: escopo único, expiração, uso único, consumo transacional e reenvio que revoga o anterior. Estados: válido, pendente, expirado, cancelado, substituído, aceito, conta incompatível e indisponível. Se o adulto não reconhecer a escola, sair com segurança; tentativa não cria associação. O tratamento completo dos vínculos segue o capítulo de segurança.

**ACC-008 — Contexto.** Cartões mostram escola/unidade, papel e dependentes autorizados com estado de vínculo. Ao selecionar, carregar o contexto antes do conteúdo, limpar cache anterior e usar cabeçalho persistente. Estados: nenhum vínculo, pendente, acesso limitado, removido, escola encerrada e atualização em curso. O cliente nunca inventa permissões pelo papel selecionado. Saída: FAM-001, PRO-001, ESC-001 ou modo supervisionado permitido. Teste negativo: alterar a URL ou ID local não pode abrir outro filho/tenant na implementação futura.

### Recuperação, SSO, MFA e aparelho

ACC-009 recebe contato e responde de forma neutra. ACC-010 consome desafio válido, atualiza o método e oferece revisar/revogar sessões, sem reativar vínculos escolares revogados. Perda do contato vai ao atendimento verificado; conhecer nome/CPF de uma criança não é prova para tomar a conta.

SSO é P1 e depende da configuração institucional. Redirecionamento futuro precisa de estado, nonce e retorno permitido; não aceitar destino arbitrário. Em ACC-012, controlar a conta existente antes de ligar outro provedor; nome/e-mail semelhante não autoriza fusão. Avaliar as regras aplicáveis de login das lojas, inclusive Apple, na implementação escolhida. Nenhum provedor externo é necessário para a demonstração.

MFA é obrigatório para operadores internos; para escola e família, definir por risco e operação, com alternativa acessível e recuperação. ACC-013 identifica a ação que está confirmando; ACC-014 registra fator e alternativa de recuperação, sem segredo em logs. Reautenticação de compra, exportação, contato e guarda não deve se apoiar apenas em um papel salvo no navegador. Referência técnica consultada: [NIST SP 800-63B-4, 2025](https://pages.nist.gov/800-63-4/sp800-63b.html).

ACC-016 solicita câmera ao anexar/registrar, microfone ao gravar áudio e push após explicar utilidade. Negar mantém alternativa de arquivo/texto e inbox; não solicitar localização no núcleo. ACC-018 não oferece retorno direto da criança a checkout ou administração. Barreira adulta de interface não substitui sessão/autorização do backend nem garante verificação legal de idade.

## 3. Navegação da família e contrato de conteúdo

Navegação principal candidata: **Hoje, Mural, Mensagens, Agenda e Aprender**. Perfil reúne preferências, ajuda, privacidade e eventual assinatura opcional. O seletor de filho é persistente; “todos os meus filhos” pode agregar cards permitidos, sempre identificando origem. Conteúdo que exige ação mostra o filho de forma inequívoca antes da confirmação. O responsável consulta o seu próprio vínculo; por padrão, não recebe lista, nome, contato, conversa ou documento de outros adultos ligados à criança. A escola gerencia as associações com sigilo.

| Grupo | IDs e comportamento |
|---|---|
| Hoje e dependentes | FAM-001 início; FAM-002 seletor; FAM-003 resumo do filho |
| Comunicação | FAM-004 mural; FAM-005 recado/ciência; FAM-006 caixa; FAM-007 conversa |
| Agenda | FAM-008 calendário; FAM-009 evento; FAM-021 justificativa; FAM-022 autorização específica |
| Aprendizagem | FAM-010 atividades; FAM-011 envio mediado; FAM-012 portfólio; FAM-013 evidência; FAM-014 percurso |
| Relação em casa | FAM-015 memórias; FAM-020 rotina doméstica opcional |
| Conta e acesso | FAM-016 perfil; FAM-017 preferências; FAM-018 notificações; FAM-019 acessibilidade |
| Materiais e ajuda | FAM-023 documentos disponibilizados; FAM-024 orientação e contato |

**Regra editorial:** a publicação diferencia vivência coletiva, evidência individual e comunicação institucional. Mostrar autor, contexto, data e audiência. Fotos passam por revisão/audiência; observação interna do professor não aparece no portfólio. Criança sem autorização para certo uso não é excluída da experiência pedagógica: escola define alternativa de registro/compartilhamento apropriada.

**Leitura e ciência:** “entregue ao provedor”, “aberto”, “lido” e “confirmado” são estados distintos. A família confirma ciência com ação explícita quando o aviso pede. Mudança relevante cria versão e política de reconfirmação, sem trocar silenciosamente o texto já confirmado. Não mostrar quais outras famílias leram como lista pública.

**Mensagens:** canal oficial por escola/filho/assunto, com equipe autorizada e expectativa de horário. Não ser chat público entre todos os responsáveis. Professor afastado/substituído deixa de receber conforme regra de continuidade; histórico institucional não fica preso à conta pessoal do funcionário. Avisar que não é canal de emergência e oferecer orientação institucional real. Sem “urgência premium”.

**Sequência de implantação:** portfólio e comunicação compõem o núcleo; criação/entrega de atividades FAM-010/011 fica em P1, alinhada ao fluxo docente. Essas telas podem ser demonstradas antes, sem convertê-las em compromisso do piloto institucional.

### Cinco telas prioritárias da família

**FAM-001 — Hoje.** Componentes: contexto, saudação, pendências, próximos eventos, última vivência e atividade que requer participação. Ordenação prioriza ação/prazo e relevância, sem medir sucesso por tempo de tela. Validar audiência de cada card e origem antes de renderizar. Estados: primeiro acesso orientado, sem novidades, sem vínculo, carregando, offline e acesso removido. Ação principal abre uma pendência; primeira visita deve permitir ler um recado sem comprar ou habilitar câmera. No protótipo, exemplos claramente fictícios.

**FAM-005 — Recado.** Campos: título, autor/cargo, escola, turma/filho, publicação/versão, texto, anexo permitido, ação esperada e prazo. Ação: “Confirmar ciência”, com retorno de data e adulto responsável. Validações: vínculo ainda ativo, versão atual, capacidade de confirmar e ausência de bloqueio específico; repetição idempotente. Estados: não lido, aberto, confirmação pendente, confirmado, atualizado, prazo encerrado e anexo indisponível. Falha de rede mantém a intenção e informa que a confirmação ainda não foi recebida. Abrir sozinho não registra ciência.

**FAM-007 — Conversa.** Campos: escola/canal, filho, participantes permitidos, horário, histórico, caixa de texto, anexo e enviar. Validações: destinatário atual, texto não vazio, tamanho máximo, tipo/tamanho de anexo, quarentena e audiência. Modelo candidato: até 4.000 caracteres de texto e limites de mídia a definir por custo/aparelho; não tratá-los como decisão contratual final. Estados: rascunho, enviando, enviado tecnicamente, falha recuperável, offline, fora de horário, canal somente leitura e vínculo removido. Repetir após timeout usa a mesma intenção/idempotency key futura; não duplica. Texto é conteúdo, nunca HTML executável.

**FAM-009 — Evento.** Campos: escola, criança, título, início/fim, fuso, local restrito à audiência, orientações, prazo e resposta. Mostrar data legível em PT-BR e fuso quando necessário; não tratar calendário do aparelho como fonte de autorização. Ação: confirmar presença, recusar ou pedir informação. Estados: pendente, confirmado, recusado, alterado, cancelado e encerrado. Validações: intervalo válido, versão do evento, relação e capacidade; presença não aceita automaticamente autorização de passeio, uso de imagem ou termos novos. Se formalidade específica for necessária, abrir FAM-022.

**FAM-011 — Atividade e envio.** Mostrar enunciado, objetivo compreensível, autoria, prazo, formato, material, mediação e próximo passo. Campos: texto curto e evidência permitida com prévia. Validar vínculo, atividade vigente, arquivo e audiência; câmera/microfone somente após intenção. Estados: rascunho, enviando, arquivo inválido, quarentena, falha, enviado, em revisão, devolvido e aprovado. Entrega tem versão e retorno do professor. Não publicar automaticamente na turma. Negar câmera permite formato alternativo compatível; concluir não depende de premium familiar.

### Demais contratos essenciais da família

Portfólio FAM-012/013 contém apenas publicações aprovadas; filtro por período não concede acesso a anos/turmas vedados. Feedback fala de evidências e próximos passos, sem diagnóstico automático ou ranking. FAM-014, em P1, exige base pedagógica e revisão docente; poucos registros geram “ainda não há evidências suficientes”, não inferência de atraso.

Memórias FAM-015 são uma seleção afetiva dos itens acessíveis. Favoritar não altera retenção nem conserva acesso após revogação; exportação segue SEG-010. Em eventual premium, separar ferramentas extras do registro escolar que já pertence ao núcleo. Rotina em casa FAM-020 é opcional, curta, mediada e pode terminar fora da tela; pular não retira conquistas ou benefícios escolares.

FAM-021 envia justificativa de ausência/atraso à escola; não altera chamada oficial por ação familiar. Não pedir diagnóstico médico por padrão. FAM-022 documenta autorização específica com representante, finalidade, atividade, criança, versão, validade e decisão; consentimento LGPD por finalidade continua em SEG-002. Não usar uma autorização para passeio como licença genérica de marketing.

Preferências são individuais. FAM-018 separa push, email, resumo, categorias, horários e eventual marketing opcional; inbox essencial permanece. FAM-019 usa padrões do sistema, texto ampliado, contraste e redução de movimento; não prometer transcrição ausente. Meta de acessibilidade: [WCAG 2.2 AA, recomendação publicada em 12/12/2024](https://www.w3.org/TR/WCAG22/), com testes de fluxos completos por teclado, TalkBack e VoiceOver. FAM-024 distingue suporte escolar de suporte técnico e encaminha guarda/denúncia a fluxos protegidos, sem pedir senha ou OTP.

## 4. Modelo comercial e três circuitos de dinheiro

| Circuito | Quem compra e o que compra | Canal proposto e fase |
|---|---|---|
| **Licença SaaS escolar** | Escola privada contrata software, implantação/suporte e escopo combinado | **B2B principal/P0**, proposta e contrato próprios; gestão financeira adulta web |
| **Premium familiar** | Adulto escolhe extras domésticos claramente separados | **P1**, somente após validar valor/custos; web no canal próprio e compra nativa conforme política aplicável |
| **Mensalidade escolar/serviço da escola** | Escola cobra da família a obrigação educacional própria | **P2**; descoberta separada de ERP, conciliação, emissor, atendimento, contratação financeira e regras aplicáveis |

Não existe preço real aprovado, trial comercial definido, plano anual confirmado ou promessa de desconto. O protótipo mostra **“preço a definir”** ou valores fictícios explicitamente demonstrativos; não representa checkout válido de R$ 0,00. Um contrato B2B futuro deve definir unidade de cobrança (aluno/turma/escola), mínimo, ativos/arquivados, periodicidade, inclusão de novos alunos, implantação, armazenamento, suporte, tributos, renovação e saída. Escolher a métrica só depois de validar custo e entendimento com escolas.

Proposta inicial: um núcleo escolar simples, família incluída e sem fragmentar comunicação básica. Limites de mídia/armazenamento serão transparentes à escola; não usar o limite para cobrar da família a leitura de recado enviado pela própria instituição. Premium doméstico pode testar ferramentas de organização/seleção e vivências adicionais, sem presumir que as famílias desejam comprar. Não vender vantagem pedagógica ou visibilidade diante da turma.

**Cobrança da licença não é mensalidade escolar.** Nomes, credor, emissor, contrato, pedido, suporte e registro contábil são separados. PAG-001 deve dizer “licença Classoss da escola”. Uma futura dívida da família com a escola não vira estado do premium familiar nem é exibida ao aluno. Essa expansão precisa de plano próprio, não de uma simples troca do rótulo do checkout.

## 5. Regras atuais das lojas e canal de checkout

Na Apple, funcionalidades/conteúdo digital no app seguem IAP como regra geral; a diretriz 3.1.3(c) contempla serviços vendidos diretamente a organizações para funcionários/alunos. Vendas individuais/familiares não herdam essa exceção. O desenho institucional com acesso previamente contratado é candidato a avaliação; adicionar B2C no mesmo app exige revisar o enquadramento. Links externos e exceções variam por storefront/programa; não presumir que regra dos EUA vale no Brasil. [Apple App Review Guidelines, 3.1.1–3.1.3](https://developer.apple.com/app-store/review/guidelines/).

Google Play exige seu faturamento para compras digitais no app, salvo exceções/programas aplicáveis, e restringe encaminhamento a outros meios conforme a política. Ser um software educacional/B2B não produz, sozinho, dispensa geral de cobrança nativa. [Política oficial de pagamentos](https://support.google.com/googleplay/android-developer/answer/9858738?hl=pt-BR). O FAQ admite app de consumo de acesso comprado fora; o fluxo institucional proposto começa sem checkout digital dentro do app. [FAQ oficial, consumption-only](https://support.google.com/googleplay/android-developer/answer/10281818).

**Decisão candidata:** licença da escola contratada/gerida no portal adulto web; app acessa o serviço escolar incluído. Premium familiar vendido dentro do nativo usa StoreKit/Play Billing por padrão; nenhuma tela insere botão Pix/boleto para contornar essas regras. Alternativas regionais só depois de confirmar elegibilidade, adesão e requisitos no lançamento. Política de links “limpos” significa URL autorizada, sem PII e sem redirecionamento arbitrário; não significa que qualquer link externo de compra é permitido.

Antes de contratar premium, mostrar nome do produto, benefícios, duração, total cobrado, renovação, elegibilidade de oferta, termos, política e restauração. Total anual, se existir, tem destaque adequado; “equivalente mensal” é secundário. Restaurar e gerenciar assinatura devem ser fáceis. Essas regras e orientação de apresentação foram verificadas na [página oficial de assinaturas Apple](https://developer.apple.com/app-store/subscriptions/). Não prometer Family Sharing, trial, desconto ou compartilhamento entre contas sem decidir/configurar e verificar cada mecanismo.

## 6. Cobrança B2B e meios de pagamento adultos

Fluxo candidato: proposta aprovada → dados da contratante → revisão de produto/preço/período → pedido único → checkout do provedor → estado pendente → confirmação no servidor → ativação do direito contratado → comprovante/documento fiscal aplicável. Nenhum retorno do navegador, screenshot, botão “já paguei” ou comprovante anexado concede licença automaticamente.

**Cartão:** futuro provedor recebe PAN/CVV em componente/checkout apropriado e devolve referência tokenizada; Classoss recebe apenas os metadados necessários, como bandeira/final, sem armazenar número completo ou código de segurança. Token de pagamento não vai para URL, crash report ou chat. Trocar cartão é operação adulta autenticada; não pedir CVV por e-mail. Tokenização não substitui avaliação de responsabilidades e controles do fluxo escolhido.

**Pix:** gerar instrução por pedido, valor e expiração; mostrar favorecido e referência verificáveis. Depois de expirar, não criar novo pedido pago sem conciliar o anterior. **Boleto:** emissão, vencimento, compensação, pagamento tardio e reemissão são estados diferentes. O tempo de confirmação depende do provedor/método; a tela não inventa prazo garantido. Demonstrativo usa texto/QR sem valor de pagamento real e sem botão que copie uma cobrança válida.

**Documentos financeiros:** pedido, fatura de cobrança, comprovante, recibo de loja e documento fiscal não são sinônimos. NFS-e, emissor, município, serviço, tributos, dados obrigatórios e tratamento B2B/B2C exigem validação contábil/fiscal posterior. Não exigir CPF para todo usuário só porque um comprador pode precisar informar dado fiscal. O catálogo reserva PAG-006, mas não afirma que há emissão fiscal disponível.

### Cinco telas prioritárias de pagamentos

**PAG-001 — Licença da escola.** Campos: escola contratante, produto SaaS, escopo, período, responsável financeiro, origem, status e acesso às faturas/gestão. Valores indefinidos ficam explícitos; não apresentar como mensalidade de aluno. Validar papel comprador/financeiro e tenant. Estados: proposta, piloto, pending, active, past_due, grace, canceled e expired. Família e criança não veem dívida B2B. Alterar plano não concede papel de responsável nem amplia acesso pedagógico.

**PAG-004 — Revisar contratação.** Mostrar proposta e versão, produto, período, total, renovação, implantação, tributos conforme definição, condições, cancelamento e método permitido. Só habilitar contratação real quando houver proposta válida e backend/provedor homologados. Validar representação, moeda/valor no servidor e idempotência. Estados: preço não definido, proposta expirada, criando pedido, cancelado, falha do provedor, retorno em verificação e pedido já existente. Duplo clique/reload repete a intenção, não duas cobranças. Na demo, botão usa “Simular contratação” e não coleta cartão real.

**PAG-005 — Pagamento pendente.** Campos: produto, método, valor, favorecido, referência, vencimento, instrução de conciliação e atualizar status. QR/Pix/boleto são fictícios na demonstração. Validar que o pedido pertence ao tenant e ainda é utilizável; o servidor confirma estado. Estados: aguardando, vencido, confirmado, pagamento tardio, cancelado e verificação indisponível. “Já paguei” apenas atualiza consulta; nunca muda entitlement. Reemissão preserva relação com a obrigação original para prevenir duplicidade.

**PAG-009 — Compra familiar nativa.** Entrar somente da área adulta, com produto/valor retornado pela fonte de catálogo válida. Exibir duração, total, renovação e termos; abrir o fluxo da loja aplicável no produto futuro. Estados: carregando produto, cancelado pelo adulto, recusado, pending, confirmação de loja recebida, servidor verificando, active e falha recuperável. Compra pendente não libera recurso; callback adulterado não altera direito. Não substituir sheet de loja por formulário Pix no app. A simulação visual não testa IAP, Apple Pay/Google Pay ou compra real no Expo Go.

**PAG-013 — Cancelar/reembolso.** Mostrar produto e origem, cobrança futura, vigência restante, consequência e confirmação clara. Motivo é opcional; não exigir telefone, entrevista ou aceitar oferta. Assinatura nativa abre gestão na origem apropriada; retorno ao app reconcilia estado. Estados: solicitação em curso, canceled com acesso até data, expired, pedido de reembolso, refunded e decisão explicada. Reembolso é processo próprio e não promessa automática. Não apagar histórico escolar nem encerrar outro produto. Reembolsos parciais devem ser aplicados ao item/período afetado.

## 7. Máquina de estados financeira e direitos de acesso

**Modelo conceitual candidato:** `BillingAccount` pertence ao comprador adulto ou contratante institucional; `Contract` define produto/escopo; `Order` e `PaymentAttempt` registram obrigação/tentativas; `Subscription` define período/renovação; `ProviderEvent` guarda identificação e resultado da verificação; `EntitlementGrant` expressa recurso/escopo/validade; `InvoiceDocument` distingue cobrança de documento fiscal; `Refund` e `Dispute` têm vida própria. Não usar `subscription = school | family` como modelo financeiro final: um adulto pode ter serviço incluído pela escola e premium opcional simultaneamente.

Separar **estado financeiro**, **auto-renovação**, **período pago**, **direito de acesso** e **estado do contrato**. A mesma compra não pode ser atribuída a várias contas sem regra explícita. Compra familiar não cria vínculo escolar; vincular dois dependentes não duplica automaticamente o preço nem define cobertura do premium. Decidir se o produto cobre adulto, grupo doméstico ou dependente antes da oferta; não assumir compartilhamento entre casas ou guardas.

| Estado canônico de exibição | Comportamento candidato |
|---|---|
| `pending` | Pedido/compra ainda não confirmado; não conceder novo direito pago; manter núcleo escolar incluído |
| `active` | Direito verificado no escopo e período; mostrar renovação/origem |
| `past_due` | Cobrança falhou/atrasou; não inferir acesso apenas pelo rótulo; conferir período pago e regra do canal |
| `grace` | Manter direito somente enquanto carência válida for confirmada; mostrar data e ação adulta |
| `canceled` | Auto-renovação desligada/encerramento solicitado; pode haver acesso até o fim do período pago |
| `expired` | Direito pago terminou; voltar ao núcleo incluído sem apagar registro escolar |
| `refunded` | Reembolso verificado da transação; atualizar o direito afetado conforme revogação/escopo/período; estorno parcial não revoga tudo indiscriminadamente |

Transições não são uma sequência única: `pending → active / canceled / expired`; `active → past_due → grace → active / expired`; `active → canceled → expired`; qualquer período pode receber ajuste/reembolso verificado. Mapear account hold, pause, billing retry e estados específicos do provedor quando existirem, sem escondê-los num booleano. Datas/origem prevalecem sobre ordem de chegada de webhook. A referência de ciclo de vida do Google consultada foi atualizada em **15/10/2026**. [Google Play, ciclo de assinaturas](https://developer.android.com/google/play/billing/lifecycle/subscriptions?hl=pt-br).

**Contrato futuro do backend:** autenticar/verificar notificação; deduplicar pelo identificador apropriado do provedor; persistir evento com resultado e correlação; consultar fonte autoritativa; validar comprador/produto/ambiente/moeda/período; aplicar transação idempotente a pagamento e direito; responder/repetir de forma segura; reconciliar periodicamente eventos perdidos. Eventos fora de ordem não reativam assinatura expirada/reembolsada. Reprocessamento não cobra novamente. No Google, verificar compra no servidor e não conceder acesso no estado PENDING são recomendações explícitas; não usar orderId como chave universal de duplicidade. [Google Play, segurança de compras, atualizado em 15/10/2026](https://developer.android.com/google/play/billing/security?hl=pt-br).

**Restaurar:** PAG-010 não compra de novo. Verifica a compra da loja/conta, a associação à identidade adulta e o estado atual; conflito vai à orientação protegida. Não transfere acesso escolar entre crianças. **Gerenciar:** PAG-011 mostra origem e caminho de cancelamento. **Recuperar:** PAG-012 leva ao provedor/loja correto, sem copiar cartão nem expor inadimplência ao filho. **Conciliar:** PAG-014 é interna, separada da navegação da família e restrita ao financeiro/segurança por caso.

## 8. Estados compartilhados, acessibilidade e contratos do protótipo

Toda tela precisa de: carregamento com contexto preservado; vazio compreensível; erro por campo; falha de rede com nova tentativa; sucesso com consequência; ação em curso sem duplicidade; acesso negado; sessão expirada; vínculo revogado; arquivo em processamento e versão alterada. Offline sinaliza dado possivelmente antigo; não apresentar envio/ciência/pagamento como concluído antes de confirmação. Para piloto, não depender de armazenamento local permanente de mídia infantil.

Mensagens de validação aparecem ao lado do campo e em resumo acessível; foco vai ao erro relevante. Rótulo não desaparece quando o usuário digita. Permitir teclado, gerenciador de senha, colar OTP, ampliar texto e voltar. Estado não depende só de cor. Botão “confirmar” inclui o objeto/ação na informação acessível; leitor de tela não lê dados mascarados originais.

**Projeções futuras de API:** retornar somente recursos e campos autorizados, com tenant/contexto e versão. Modo criança recebe projeção própria. Cliente local não é fonte de verdade sobre MFA, guarda, cobrança, consentimento ou audiência. Usar identificadores opacos e correlação; sem CPF, nome infantil, token ou informação financeira em URL. Link permitido tem destino allowlisted; retorno externo precisa de validação própria.

**Demonstração agora:** escola e pessoas fictícias, seletor explícito de persona/contexto, fluxo de “verificação simulada”, recibos sem validade, preço não definido e callbacks locais. Não salvar senha/OTP ou dados de cartão em armazenamento local; dados digitados de demonstração devem ter limite e opção clara de reset. Escrever “simulação” nas ações de autenticação/contratação. Uma tela que altera o estado local não é uma implementação de identidade, pagamento ou direito de acesso.

## 9. Critérios de aceite para jornadas completas

| Jornada/ensaio | Resultado esperado |
|---|---|
| Família com convite válido | Identifica escola/filho, verifica contato, confirma vínculo e lê primeiro recado sem pagar |
| Convite expirado/repetido/encaminhado | Recuperação clara; não cria vínculo errado nem revela a criança a terceiro |
| Dois filhos em escolas diferentes | Contexto evidente; preferência e autorização independentes; nenhum conteúdo cruzado |
| Professor que é responsável | Navegação preserva papel; conversa de trabalho não aparece na conta familiar |
| Sem push/câmera e aparelho antigo | Inbox e tarefas essenciais funcionam; alternativas acessíveis onde cabíveis |
| Recado e timeout na confirmação | Não duplica ciência e não inventa sucesso; registra versão correta |
| Mensagem enviada duas vezes após timeout | Uma intenção produz uma mensagem; anexo em quarentena não publica |
| Atividade devolvida/reenvio | Histórico e versão preservados; família entende o que revisar |
| Escola contrata e família não compra extras | Comunicação/portfólio essencial permanece incluído; sem cobrança familiar herdada |
| Checkout B2B com reload/duplo clique | Uma obrigação/pedido; retorno sem verificação não ativa licença |
| Pix/boleto pending ou tardio | Não libera por screenshot; concilia sem duplicidade; mostra prazo/status real |
| Compra nativa cancelada/pending | Sem cobrança fictícia ou acesso indevido; adulto retorna ao núcleo |
| Webhook falso/repetido/fora de ordem | Não altera direito indevidamente; evento verificável e reprocessamento idempotente |
| Cancelamento com período pago | Mostra data de fim; sem nova cobrança prevista; núcleo escolar e dados preservados |
| Reembolso parcial/total | Atualiza apenas escopo afetado após verificação; não apaga matrícula/portfólio |
| Restaurar em outro aparelho/conta errada | Sem cobrança nova; valida titularidade; conflito não transfere vínculos infantis |
| Leitor de tela e texto ampliado | Consegue entrar, entender recado, confirmar, pedir ajuda e cancelar sem barreira inacessível |

Estes critérios são propostas para implementação e testes futuros. O protótipo pode demonstrar a interface e o estado local; confirmação real de cobrança, segurança de sessão e autorização exigem backend e ambiente de testes dos provedores.

## 10. Decisões a fechar antes de contratar ou publicar

1. Unidade de cobrança B2B, mínimo, periodicidade, limites, custos e escopo de implantação/suporte; preço mediante proposta real, sem converter hipótese em tabela.
2. Quais extras domésticos merecem P1, quem detém o direito e como funciona cobertura entre dependentes/casas. Adiar premium se o núcleo ainda não demonstrou valor.
3. Revisão de políticas Apple/Google do desenho efetivo por storefront, SKU e canal; não pressupor exceção regional ou institucional para B2C.
4. Provedor/IdP, MFA, SSO, recuperação, dados mínimos e operação de escola pequena sem equipe de TI; regras de primeiro gestor e troca de profissional.
5. Gateway, tokenização, métodos aceitos, conciliação, inadimplência/carência, reembolso, chargeback e capacidade de suporte; comparar custos antes de configurar qualquer serviço.
6. Tratamento fiscal/documental com contador e assessoria: emissor, NFS-e, tributos, obrigações B2B/B2C e documentos das lojas. Não apresentar comprovante como documento fiscal homologado.
7. Plano de continuidade e saída por cancelamento/inadimplência da escola, com acesso essencial e destino de dados previamente acordados; sem reter informação para pressionar família.
8. Regras de autorização de passeio/rotina, prazos, responsáveis, horário de atendimento e alternativas para famílias com barreira digital.

O catálogo está completo para orientar telas e protótipos; as decisões pendentes acima não autorizam configurar um gateway, cobrar, criar produto de loja ou coletar dados reais.
