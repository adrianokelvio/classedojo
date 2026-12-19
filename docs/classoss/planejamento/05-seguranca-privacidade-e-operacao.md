# Segurança, privacidade, dados e operação da plataforma Classoss

**Referência: 18/10/2026.** Recorte: educação infantil e anos iniciais de escolas privadas pequenas e médias no Brasil. Documento de planejamento; decisões de arquitetura e metas abaixo são propostas a validar. Os textos oficiais foram consultados nesta data. O documento orienta produto, engenharia, operação e revisão jurídica; não certifica conformidade nem substitui a avaliação do caso concreto.

**Situação do projeto:** o protótipo autorizado usa web Vite/TypeScript/React/shadcn-ui/Tailwind e mobile React Native/Expo. Deve conter somente pessoas, escolas, mensagens e documentos fictícios. MFA, vínculo, autorização, exclusão, logs e restauração podem ser representados visualmente; uma simulação não implementa esses controles. Não receber senha real, CPF, documento de guarda, cartão, foto infantil real ou token de serviço. Backend e fornecedores serão definidos depois.

Este capítulo complementa a [proposta brasileira](../../../research/classdojo/05-proposta-brasil.md). O inventário detalhado está em [plataforma-seguranca.csv](catalogos/plataforma-seguranca.csv), com **42 telas: ADM-001 a ADM-027 e SEG-001 a SEG-015**. São superfícies de operação e proteção; login básico, compra e paywall ficam nos respectivos capítulos do plano.

## 1. Decisões de proteção que moldam o produto

1. A escola valida equipe, matrícula e vínculos familiares; criar uma conta ou receber um link não comprova responsabilidade legal.
2. Dados e mídia são privados por padrão. Toda publicação explicita criança(s), turma, escola e audiência autorizada. Não há descoberta pública de crianças, busca global de famílias ou contatos livres de desconhecidos no escopo inicial.
3. Infantil funciona com participação mediada. Um perfil de aluno não implica uma conta autônoma. A participação supervisionada dos anos iniciais precisa de regras próprias e vínculo a responsável legal, a revisar antes de liberação.
4. CPF da criança ou do responsável **não é campo obrigatório padrão** para comunicação/portfólio. Necessidade fiscal ou contratual deve ser demonstrada no fluxo específico; o dado não vira chave pública nem fator de recuperação de conta.
5. Um adulto pode ser professor, responsável e funcionário em contextos diferentes. Não há união automática de permissões entre esses contextos.
6. Suporte vê diagnóstico e identificadores reduzidos. Conteúdo de uma criança exige escopo excepcional, prazo e aprovação. Ninguém solicita senha de criança ou adulto para prestar suporte.
7. Bloquear um contato, revogar consentimento, encerrar vínculo, excluir conta e eliminar dados são operações distintas e explicadas separadamente.
8. Comunicação escolar essencial, exercício de direitos e denúncia permanecem disponíveis sem compra de extras domésticos. O contrato de cobrança não decide quem pode ver dados infantis.

**Prioridades:** P0 = pré-condição para piloto com dados reais; P1 = expansão operacional depois de validar o núcleo; P2 = capacidade futura condicionada a escala. No protótipo, estas prioridades ordenam os fluxos a representar; não significam que a infraestrutura está entregue.

## 2. Enquadramento legal e evidências verificadas

A LGPD exige finalidade, necessidade, transparência e segurança. Ela define controlador/operador, dados sensíveis, direitos e hipóteses de conservação após o término. Consentimento não é uma autorização genérica para todas as atividades. A escolha da base e o atendimento dos arts. 14, 18, 19 e 46 devem ser avaliados por atividade e agente. [LGPD consolidada, arts. 5º–16, 18–19 e 46–49](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm).

O Enunciado CD/ANPD nº 1/2023 admite hipóteses dos arts. 7º **ou 11**, com prevalência do melhor interesse em cada caso. Dados de saúde exigem análise do art. 11; o legítimo interesse do art. 7º não é base genérica para dados sensíveis. Na hipótese de consentimento infantil, verificar sua origem e apresentar informação apropriada à compreensão dos envolvidos. [ANPD, Enunciado nº 1/2023](https://www.gov.br/anpd/pt-br/assuntos/noticias/anpd-divulga-enunciado-sobre-o-tratamento-de-dados-pessoais-de-criancas-e-adolescentes/Enunciado1ANPD.pdf).

O **ECA Digital, Lei nº 15.211/2025, está vigente desde 17/03/2026**. Seu escopo alcança serviços dirigidos a menores ou de acesso provável; prevê proteção por padrão, gestão de riscos, supervisão e restrições à publicidade por perfilamento. O art. 24 trata do vínculo de contas de usuários de até 16 anos a responsável legal. O enquadramento das funções concretas do Classoss, inclusive sociais, deve ser revisado; ser educacional não gera dispensa automática. [Texto consolidado, arts. 1º, 7º–8º, 22, 24 e 41-A](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15211.htm).

Aferição de idade precisa ser proporcional ao risco e minimizar dados; não se deve converter isso em uma coleta indiscriminada de selfie e documento. Se houver coleta documental para aferir idade, o Decreto determina limitar o resultado à idade/faixa e eliminar imediatamente a imagem/cópia após extrair a informação necessária. Projetar esse processo separadamente da comprovação escolar de guarda. [Decreto nº 12.880/2026, arts. 24–25](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d12880.htm).

A ANPD mantém cronograma de implementação para 2026–2027; isso não suspende a vigência nem impede fiscalização. O FAQ oficial consultado é de **30/07/2026**. Guias preliminares e propostas de consulta não devem ser tratados como regulamento final. Rever a situação antes do piloto, de abrir contas infantis e de cada lançamento relevante. [Página e cronograma da ANPD](https://www.gov.br/anpd/pt-br/assuntos/eca-digital), [FAQ ANPD/MJSP/Secom](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/documentos-tecnicos-orientativos/perguntas_respostas_eca_digital_18032026.pdf/@@display-file/file), [atualização oficial de setembro/2026](https://www.gov.br/anpd/pt-br/assuntos/noticias/eca-digital-completa-um-ano-e-e-marco-na-protecao-de-criancas-e-adolescentes-na-internet).

**Decisões propostas para Classoss:** não usar dados infantis para publicidade, treinamento genérico de modelos ou venda de audiência; evitar recursos que pressionem permanência; manter contato criança–adulto restrito à escola e responsáveis autorizados; avaliar riscos por faixa etária e recurso. A política sobre publicidade é uma decisão de produto mais restritiva para o lançamento. Reavaliar relatório de transparência e outras obrigações por escala/funcionalidade, sem presumir aplicação de todos os deveres a qualquer porte.

## 3. Responsabilidades, finalidades e contratos

**Modelo candidato, a validar nas decisões reais:** escola controla as atividades pedagógicas e de comunicação institucional; Classoss opera esses dados sob instruções documentadas. Classoss pode ter papel próprio em segurança de sua plataforma, relacionamento contratual e faturamento. Não rotular todo tratamento como operação só pelo contrato. Responsáveis acessam dados conforme vínculo, finalidade e restrições aplicáveis; não recebem automaticamente cópia integral de dados de terceiros.

Cada atividade terá registro com: controlador; operador; encarregado/canal; finalidade; categoria de titular/dado; hipótese legal e justificativa; necessidade; melhor interesse; destinatários; região; suboperadores; prazo; evento de descarte; medidas; direitos e processo de atendimento. O inventário precisa distinguir registros da escola, conta pessoal adulta e eventual produto doméstico.

| Atividade proposta | Dados mínimos e responsável pela decisão | Diretriz e ponto a validar |
|---|---|---|
| Cadastro e vínculo escolar | Identidade adulta, contato verificado, identificador escolar da criança, turma e relação | Escola valida vínculo; documentar base conforme contexto e tipo de instituição; não assumir que contrato escolar cobre qualquer uso |
| Comunicação e registro pedagógico | Destinatários, texto, evidência estritamente necessária | Escola define finalidade e política; observação privada de equipe tem audiência diferente da publicação à família |
| Foto no portfólio restrito | Crianças identificadas, autoria, audiência e autorização aplicável | Separar captura pedagógica, publicação na turma, acesso individual e uso externo; consentimento de uma família não abrange outras crianças |
| Divulgação externa/marketing | Imagem e uso específico | Opt-in separado se essa for a base válida, sem condicionar o serviço escolar; lançamento propõe não disponibilizar publicação externa pelo app |
| Saúde e necessidades específicas | Somente informação necessária à ação escolar | Módulo desligado até revisão; acesso por função e necessidade, sem inferir diagnóstico de um texto ou usar base genérica |
| Segurança e antifraude | Eventos mínimos, sessão, sinais de risco e auditoria | Finalidade própria delimitada; não reutilizar para perfil comercial; separar telemetria de conteúdo |
| Métricas do produto | Eventos técnicos e agregação com proteção contra identificação | Preferir dados agregados; pseudônimo ainda é dado pessoal; amostras pequenas podem identificar criança/escola |
| Direitos e exclusão | Identificação proporcional, escopo, decisão, evidência de atendimento | Encaminhar ao agente competente, proteger terceiros e documentar resposta; não exigir CPF universalmente |

**Contrato escola–Classoss:** instruções; escopo; confidencialidade; pessoas autorizadas; matriz de responsabilidade; subprocessadores e alterações; regiões e transferências; controles e evidências; incidentes; cooperação em direitos; exportação e saída; retenção e preservação; devolução/eliminação; continuidade; auditoria proporcional; dados após inadimplência/encerramento. Acrescentar termos operacionais para migração e encerramento do ano letivo.

**Suboperadores:** inventário versionado por serviço (hospedagem, banco, objetos, e-mail/push/SMS, suporte, monitoramento e eventual IA), entidade contratada, finalidade, dados recebidos, localização primária/backup/suporte, cadeia de fornecedores, prazo e mecanismo de transferência. Preferir propostas de armazenamento principal e backup no Brasil quando disponíveis, sem alegar que região brasileira elimina transferências ou garante conformidade. A escolha exige comparar custos, cobertura e contratos. A Resolução CD/ANPD nº 19/2024 disciplina transferências e cláusulas padrão, com texto consultado incluindo referência à retificação de 18/08/2025. [Regulamento oficial](https://www.gov.br/anpd/pt-br/acesso-a-informacao/institucional/atos-normativos/regulamentacoes_anpd/resolucao-cd-anpd-no-19-de-23-de-agosto-de-2024).

## 4. Modelo de dados e limites entre instituições

**ER textual candidato — nomes conceituais, sem implementação do banco:**

```text
AdultIdentity 1 ── N VerifiedContact
AdultIdentity 1 ── N Authenticator / DeviceSession
AdultIdentity 1 ── N TenantMembership N ── 1 SchoolTenant
SchoolTenant 1 ── N SchoolUnit / AcademicYear / SchoolChildProfile
SchoolTenant 1 ── N Classroom N ── 1 AcademicYear
SchoolChildProfile 1 ── N Enrollment N ── 1 Classroom
TenantMembership N ── N Classroom via StaffAssignment(valid_from, valid_until)
AdultIdentity 1 ── N GuardianChildAssociation N ── 1 SchoolChildProfile
GuardianChildAssociation 1 ── N PermissionScope / Restriction / VerificationRecord
Invitation N ── 1 Tenant / target_relation / issuer; Invitation 0..1 ── 1 Acceptance
SchoolChildProfile 1 ── N PedagogicalRecord / RoutineEntry
PedagogicalRecord N ── N MediaAsset via RecordMedia
PublishedItem 1 ── N AudienceGrant (tenant, child/class, relation, validity)
Thread 1 ── N Message; Thread N ── N ParticipantGrant
PurposeDefinition 1 ── N PurposeVersion
ConsentDecision N ── 1 PurposeVersion / child / legal_guardian / scope
RightsRequest 1 ── N Verification / Decision / ExportJob / DeletionTask
SupportCase 1 ── N PrivilegedAccessRequest 0..1 ── 1 TimeBoundGrant
ModerationCase / Incident / ImportJob / ExportJob 1 ── N AuditEvent
RetentionRule 1 ── N DataCategory; PreservationHold N ── N RecordScope
PlatformOperator 1 ── N PlatformRoleGrant (independente de TenantMembership)
```

`SchoolChildProfile` é separado de credencial. Não há e-mail, senha ou CPF infantil compulsório. A mesma criança em duas instituições não é automaticamente mesclada: vínculos e histórico pertencem a contextos institucionais diferentes. Uma eventual identidade longitudinal precisa de descoberta e governança próprias.

Todo objeto de escola possui `tenant_id`; referências compostas não podem apontar para outro tenant. Unidades de uma rede continuam exigindo escopo explícito. Identidade adulta global guarda o mínimo necessário para acesso; telefone/e-mail não vira chave para juntar fichas de crianças. Proibir fusão automática por nome, nascimento, telefone compartilhado ou domínio escolar. Duplicidade vai para revisão com trilha, sem apagar autoria/histórico.

Metadados de autoria, alteração, publicação, audiência e revogação são separados do conteúdo. Toda mídia tem proprietário, tenant, audiência, classificação, estado de verificação, política de retenção e referências. Um asset com três crianças só pode ser entregue se a audiência e as autorizações cobrirem o uso; a alternativa inicial é recortar/ocultar ou publicar individualmente com revisão humana. Não prometer reconhecimento facial automático.

## 5. Autorização: papel + contexto + vínculo + recurso

Proposta: RBAC para capacidades do papel, combinado com ABAC e relações para tenant, turma, criança, validade, finalidade, estado e restrições. O servidor verifica cada requisição e cada objeto, inclusive mídia, busca, contagens, exportações, tarefas assíncronas e integrações. IDs difíceis de adivinhar são complemento; não substituem autorização. [OWASP Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html).

```text
permitir = identidade ativa
        AND sessão válida
        AND contexto institucional selecionado e permitido
        AND capacidade do papel para ação
        AND relação ativa com o recurso/criança/turma
        AND audiência/publicação compatível
        AND finalidade e eventuais autorizações satisfeitas
        AND ausência de restrição prevalente
        AND aprovação temporária quando operação privilegiada
caso contrário: negar; registrar motivo técnico sem expor o conteúdo negado
```

**Papéis escolares:** direção administra o próprio tenant; secretaria gerencia cadastro e vínculo conforme delegação, sem ler toda conversa por padrão; coordenação acompanha escopo pedagógico autorizado; professor acessa turmas/disciplinas ativas; apoio vê apenas campos necessários à rotina; responsável vê cada dependente com associação ativa; criança vê experiências aprovadas e mediadas. A direção não ganha automaticamente papel interno da plataforma. Responsável autorizado a buscar a criança não equivale a responsável legal com acesso ao portfólio.

**Casos obrigatórios:** um responsável com dois filhos pode ter permissões diferentes por filho; mudança de turma não expõe passado de outra turma; professor substituto tem data de término; professor removido perde autorização de API e mídia; responsável revogado perde apenas o vínculo atingido; restrição judicial não é visível a outros responsáveis; transferência encerra acesso da origem conforme regra definida, sem conceder histórico à escola de destino automaticamente.

**Revogação candidata:** invalidar autorização no servidor imediatamente na confirmação; objetivo de propagação de até 60 segundos a sessões, caches e filas, a medir. Antes de gravar/enviar uma tarefa atrasada, revalidar. Mídia muito sensível usa entrega autenticada ou links de validade curta; qualquer URL já emitida precisa de estratégia documentada de expiração/revogação. Não prometer retirar arquivo que uma pessoa já baixou legitimamente. Ao trocar de escola/filho, limpar cache visual, consultas e arquivos temporários do contexto anterior.

## 6. Identidade, matrícula, convite e responsabilidade

**Identidade adulta:** `criada → contato_pendente → ativa → bloqueada_temporariamente / comprometida → recuperada → ativa`; `ativa → encerramento_solicitado → acesso_encerrado → eliminação_parcial_ou_total_conforme_política`. Bloqueio por segurança e exclusão não são o mesmo estado. Mudança de e-mail/telefone revalida o novo contato e alerta o anterior quando apropriado; não mescla contas por semelhança. Compartilhar aparelho não exige compartilhar conta.

**Matrícula:** `rascunho → importada_para_revisão → confirmada → ativa → transferência_pendente / encerrada → arquivada`. Correções preservam quem alterou e período; turma ativa precisa de ano e unidade. Importar não convida famílias automaticamente. Matrícula arquivada permite acesso histórico apenas conforme política e vínculos vigentes; não é uma licença de acesso eterno.

**Associação adulto–criança:** `proposta → contato_verificado → evidência_escolar_pendente → aprovada → ativa → contestada / suspensa / expirada / revogada`. Em contestação de guarda, restringir o dado em disputa e escalar ao responsável institucional treinado; não resolver uma disputa familiar por chat do suporte. Vínculos independentes, sem um responsável poder aprovar unilateralmente outro por conhecer dados da criança.

**Convite:** `emitido → entregue / falha_entrega → aberto → aceito`; a qualquer momento antes do aceite: `expirado / cancelado / substituído`. Proposta: validade de 72 h para convite familiar e 24 h para equipe, configurável por risco. Token aleatório, armazenado como hash, escopo único, uso único e consumo transacional; reenvio revoga o anterior. QR não contém nome, CPF ou ID sequencial e não funciona como passe permanente. Convite coletivo de turma nunca libera registros identificados sem validar cada associação. Rate limit de emissão, resgate e tentativas; mensagem de erro não revela existência de criança/conta.

**Consentimento por finalidade:** `não_solicitado → pendente → concedido / recusado → revogado / expirado / substituído_por_nova_versão`. Registrar finalidade/versão, criança, representante e vínculo verificado na data, escopo, texto apresentado, decisão, canal e instante. Nova finalidade incompatível não herda aceite antigo. Recusa/revogação interrompe somente as atividades dependentes daquele consentimento e dispara revisão de conteúdo; não apaga o registro da decisão nem encerra o serviço necessário baseado em outra hipótese. Evitar apresentar atividades necessárias como opção fictícia.

**Guarda e proteção:** campos gerais mostram apenas “há restrição; contate a pessoa autorizada”. Evidências ficam em cofre separado, com autorização específica e prazo de revisão. Preferir registrar resultado validado, fundamento e validade a manter cópias documentais extensas. Definir quais profissionais institucionais podem verificar, alterar e revisar; alteração crítica exige dupla conferência. O sistema não interpreta automaticamente ordem judicial. A criança não recebe conteúdo da disputa nem dados de contato restritos.

## 7. Mascaramento, ocultação e dados realmente protegidos

| Mecanismo | O que resolve | Contrato proposto e limitação |
|---|---|---|
| Máscara de entrada | Formatação e prevenção de erro de digitação | Ex.: telefone e data; acessível a colar/autofill e leitores de tela; valor normalizado e validado no servidor. Formatação não comprova identidade e não protege armazenamento |
| Ocultação de exibição | Reduz exposição em listagens e aparelho compartilhado | API entrega projeção reduzida; e-mail `m***@exemplo.com`, telefone `•• •••••-••42`; nascimento mostra faixa quando basta. Valor integral não pode estar escondido em HTML, atributo, analytics ou acessibilidade |
| Pseudonimização | Separa identificador de contato em análise/operação | IDs de evento e chave de correspondência separados, acesso e prazo limitados. Reversibilidade ou possibilidade de associação mantém natureza pessoal; não chamar de anonimização |
| Autorização no backend | Impede leitura/alteração fora do escopo | Negar antes de serializar o dado; filtrar relações e campos; aplicar em REST, queries, arquivos, busca e jobs. Ocultar botão ou aplicar CSS não fornece essa proteção |
| Criptografia e chaves | Protege transporte/armazenamento conforme ameaça | TLS, armazenamento cifrado e chaves geridas/rotacionadas; ambientes e permissões separados. Não impede uso indevido por alguém autorizado a descriptografar |
| Anonimização avaliada | Pode permitir estatística sem identificação razoável | Agregação e avaliação de reidentificação, inclusive turmas pequenas; retirar nomes sozinho não basta. Exigir revisão antes de compartilhar ou usar fora da finalidade original |

**Política de campos candidata:** nome completo para equipe autorizada e responsável do dependente; primeiro nome/apelido apropriado no modo criança; nenhuma lista de contatos de outras famílias; CPF integral somente no fluxo específico autorizado; documento não aparece no suporte comum; datas e endereços completos não vão para gráficos, push, URL ou crash report; dados de saúde fora de pesquisa geral e exportação padrão. O financeiro da plataforma recebe identificador de contrato/cliente e dados fiscais necessários, sem notas, mensagens, alergias ou fotos.

Uma ação “revelar” exige capacidade de leitura do campo, reautenticação se sensível, finalidade, prazo e log. O controle não envia o original antes de aprovar. Expira ao sair/trocar contexto. Logs não repetem o valor revelado. Downloads explícitos avisam sobre arquivo local; o app não promete bloquear captura de tela em todo dispositivo. Notificação push padrão: “Você tem uma atualização da escola”; detalhe sensível aparece após abrir e validar sessão.

## 8. Console interno: painel admin da plataforma

O console é separado da gestão escolar, com navegação **Operação, Escolas, Suporte, Proteção, Privacidade, Segurança, Continuidade e Configuração**. Cabeçalho persistente identifica ambiente, operador, papel ativo, escola selecionada, incidente/ticket e tempo restante de autorização. Não usar uma caixa de busca global para percorrer crianças. Tela inicial contém filas e saúde agregada; nomes infantis não aparecem em cards operacionais.

| Papel interno | Acesso habitual | Limites e elevação |
|---|---|---|
| Leitura operacional | Saúde, volume, estado de jobs e fichas institucionais reduzidas | Sem conteúdo pessoal, exportação bruta, alteração ou aprovação |
| Suporte | Tickets, versão/dispositivo, falhas e contatos reduzidos | Solicita acesso temporário ao caso; não busca mídia de criança nem imita sessão sem aprovação |
| Moderação/proteção | Denúncias atribuídas e evidência mínima do caso | Conteúdo fora do caso negado; decisões de risco elevado têm revisão; sem gestão financeira |
| Financeiro | Contratos/faturas/identificadores de pagamento necessários em módulo próprio | Sem registros pedagógicos; alteração financeira não concede vínculo escolar nem acesso ao console completo |
| Segurança/privacidade | Alertas, eventos, incidentes, direitos e escopos formalmente atribuídos | Conteúdo só quando necessário ao incidente/pedido; sem trocar plano para contornar aprovação |
| Superadmin | Provisionar operadores, políticas e ações de contingência aprovadas | Não significa leitura indiscriminada de conteúdo. Sem autoaprovação de acesso, exportação ou restauração destrutiva |

**MFA obrigatório** para todos os operadores internos; propor passkey/chave de segurança resistente a phishing como preferência, alternativa acessível definida e recuperação assistida com dupla verificação. Reautenticar antes de conceder acesso, revelar dado, exportar, restaurar ou mudar política. Não usar SMS como único caminho privilegiado. Vincular identidade individual; proibir conta “suporte” compartilhada. NIST SP 800-63B-4 (2025) é referência técnica de autenticação e recuperação, não obrigação legal brasileira nem certificação do protótipo. [NIST, revisão 4](https://pages.nist.gov/800-63-4/sp800-63b.html).

**Atendimento com acesso temporário:** ticket → solicitante e necessidade → escopo exato (tenant/criança/campos/ação) → prazo candidato de 30 min → aprovação independente e autorização institucional quando aplicável → sessão assistida com faixa visível → encerramento/revogação → revisão. Preferir diagnóstico com dados fictícios ou reduzidos. A sessão não conhece senha nem assume silenciosamente a identidade do cliente; distinguir ator real e usuário assistido em toda ação. Proibir envio de mensagem, mudança de guarda e ação financeira nesse modo inicial. Extensão exige novo motivo e aprovação. Em emergência, protocolo separado de acesso excepcional com alerta imediato, justificativa e revisão posterior; não ser um bypass permanente.

**42 superfícies detalhadas no CSV:** ADM-001–003 visão e escola; ADM-004–008 suporte/acesso; ADM-009–011 auditoria e operadores; ADM-012–015 proteção/incidentes; ADM-016–019 saúde e movimentação; ADM-020–024 retenção/continuidade/fornecedores; ADM-025–027 flags, integrações e publicação; SEG-001–004 transparência/direitos; SEG-005–009 dispositivos/vínculos/proteção; SEG-010–015 exportação, negação, supervisão, avisos, revisão e ocultação. Cada linha define entrada, campos, autorização, erro, saída e aceite negativo.

## 9. Auditoria, observabilidade e integrações

Trilha auditável candidata: eventos append-only em armazenamento independente com retenção protegida e detecção de adulteração; ninguém edita evento pelo console, inclusive superadmin. Correção gera evento novo. Registrar ator real, papel, tenant, ação, ID do alvo, motivo, decisão, versão da política, aprovação, sessão, horário UTC e correlação. Exportação/consulta da trilha também é auditada. Separar trilha de segurança de logs de diagnóstico e de conteúdo escolar. Imutabilidade tem prazo e governança: não significa manter todos os dados pessoais para sempre. [Referência técnica: OWASP Logging](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html).

**Nunca registrar em telemetria comum:** senha, OTP, token, convite integral, autorização HTTP, CPF, corpo de mensagem, texto de saúde, fotos, anexo ou URL assinada. Aplicar allowlist de eventos e campos, filtros na origem, mascaramento antes de envio e testes com dados sentinela. Desligar gravação de sessão e captura automática de tela em áreas infantis/sensíveis. Identificador pseudônimo técnico tem prazo e acesso próprios. Métricas de escola/turma com base pequena exigem agregação e limiar para evitar identificação.

Observar latência/erro de API, negações anômalas, autenticação, abuso de convite, vínculos alterados, revelações, downloads em massa, atraso de publicação, fila de mídia, falhas de notificação e expiração de credenciais. Alertas operacionais mostram IDs de correlação e dados agregados; investigação sensível usa caso autorizado. Health check não expõe segredos nem versão detalhada publicamente. Destinatário de push/e-mail é revalidado no envio; rejeições e troca de vínculo cancelam mensagens pendentes.

**Uploads:** allowlist de extensão/tipo/assinatura, limite por arquivo/usuário/tenant, nomes aleatórios, armazenamento privado fora de execução, varredura/quarentena e transformação segura antes de liberar; avaliar remoção de EXIF/localização. Rejeitar executáveis, HTML/SVG ativo ou arquivos incompatíveis com a necessidade do piloto. Não disponibilizar original em quarentena por URL. Não renderizar conteúdo arbitrário fornecido pelo usuário no console. [OWASP File Upload](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html).

**Importação:** template versionado; escopo/encoding/limites claros; prévia; validação de duplicidade; relatório por linha sem expor dados de outro tenant; proteção contra fórmulas em planilha; idempotência por lote; aprovação antes de confirmar; reversão compensatória documentada. Registrar autor, arquivo por checksum, número de linhas, erros, política e mapeamento. Arquivo temporário expira; não copiar para logs. Falha parcial indica exatamente o que entrou e não dispara convites invisíveis.

**Exportação:** direito/escopo → prévia → autorização → job → verificação do resultado → link curto autenticado → expiração. Revalidar vínculo e preservação no processamento e download. Exportar apenas os dados do escopo, proteger terceiros e incluir formato legível + estruturado quando adequado. Registrar solicitante, aprovador, categorias, contagens, checksum, prazo e downloads. Nunca anexar backup bruto em ticket. API/webhook futuro usa credenciais por tenant, escopos mínimos, assinatura, rotação, proteção de replay e idempotência; segredos não voltam ao console em leitura.

## 10. Direitos, retenção, exclusão e saída da escola

Central SEG-001 explica dados, finalidade, quem decide, prazo e canal em linguagem simples. Solicitação SEG-003 permite acesso/confirmação, correção, informação, revogação, oposição e eliminação quando cabível; portabilidade e revisão de decisão automatizada conforme aplicabilidade. Identificar o solicitante proporcionalmente, verificar representação e impedir que a prova revele dados de terceiros. Resposta inclui o que foi feito, escopo, exceção fundamentada, prazo e canal de contestação. O art. 19 prevê confirmação/acesso simplificados imediatamente ou declaração completa em até 15 dias; demais situações e regulamentos exigem análise própria, sem aplicar esse prazo indistintamente. [LGPD, arts. 18–20](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm).

**Separar quatro intenções na interface:** sair da escola/encerrar vínculo; desativar login adulto; revogar uso opcional; solicitar eliminação de dados. O botão gera protocolo, escopo e ação imediata aplicável, sem excluir matrícula/histórico escolar de outros titulares ou dados preservados por fundamento legítimo. Não usar retenção para negar toda exclusão. Conta pessoal encerrada não mantém login apenas porque um registro escolar precisa ser conservado.

**Matriz de retenção candidata para negociação, não prazos legais confirmados:**

| Categoria | Evento e proposta inicial | Exceções/revisão |
|---|---|---|
| Convite | Uso/expiração elimina segredo; metadado mínimo por 90 dias | Ajustar antifraude; nunca guardar token integral no histórico |
| Arquivo de importação | Após confirmação/revisão, descarte em até 7 dias | Quarentena não é arquivo definitivo; lote mantém resultado mínimo |
| Exportação pronta | Link de 24 h; arquivo apaga em até 7 dias | Solicitação retém prova mínima sem repetir o conteúdo |
| Conteúdo escolar | Prazo por tipo documental definido pela escola com revisão jurídica | Registros pedagógicos oficiais podem exigir conservação específica; não aplicar um prazo genérico a fotos e documentos oficiais |
| Conta adulta e contatos | Enquanto conta ativa; fluxo de encerramento remove o desnecessário | Preservar dados exigidos por finalidade válida em área restrita com prazo/revisão |
| Documentos de guarda | Somente pelo período necessário à verificação/restrição | Preferir resultado; impedir cópia ampla; não confundir com documento de idade sujeito ao Decreto |
| Logs técnicos | 30 dias de diagnóstico; 90 dias de segurança como hipótese | Reduzir conteúdo e rever volume; obrigações legais podem alterar política |
| Auditoria de ações críticas | Proposta de 12 meses, com justificativa por categoria | Definir base, prazo e acesso; não guardar payload infantil para provar uma ação |
| Backups | Janela móvel candidata de 35 dias | Cópias de contingência com prazo específico; preservação legal explicitamente separada |
| Contrato/fiscal/contencioso | Prazo definido por norma, obrigação e processo aplicável | Lista aprovada antes de coletar; não inventar um prazo universal |

**Fluxo de eliminação:** pedido validado → classificação por categorias → avaliar instrução da escola, dados de terceiros e preservação → decisão revisável → remoção do ativo/índices/derivados/CDN → registro mínimo de descarte → expiração em backups → confirmação com o prazo residual. Manter lista de tombstones e reaplicá-la antes de colocar backup restaurado em uso. Não reativar vínculo ou contato excluído por restauração. Preservação excepcional tem fundamento, responsável, escopo, revisão e término; conteúdo fica segregado, sem uso pedagógico/comercial corrente.

**Saída de escola:** congelar novas entradas quando acordado, oferecer exportação autorizada, verificar integridade, planejar canal alternativo essencial, revogar integrações/equipe, dar destino por categoria e emitir evidência de encerramento. Inadimplência não autoriza vender dados ou conceder visibilidade a outro tenant. Migração de criança exige verificação na escola de destino; dados não são compartilhados só porque o contato de um adulto coincide.

## 11. Abuso, moderação, incidentes e dispositivo perdido

Denúncia acessível em conteúdo, conversa e central, com categoria, referência e descrição curta; não obrigar a vítima a anexar novamente material grave. Protocolo protege identidade do denunciante e impede notificação ao denunciado em situação de risco. Estados: `recebida → triada → proteção_imediata / em_análise → decisão → recurso → encerrada`. Bloqueio reduz contato/distribuição; não apaga evidência preservada nem deve impedir um responsável de receber informação escolar essencial por canal institucional adequado.

Moderação vê somente caso atribuído, com conteúdo mínimo e prévia protegida. Evitar reprodução/download de material ilegal; desenvolver protocolo com profissionais capacitados para preservação, encaminhamento e proteção da equipe. Risco imediato exige fluxo emergencial próprio com contatos oficiais verificados no momento, sem prometer atendimento humano 24 h se não houver equipe. Publicar horário e canal. Escola e plataforma têm responsabilidades distintas; não delegar toda triagem grave ao professor.

**Incidente:** detecção → triagem e registro da ciência → contenção → preservar evidência → determinar tenants/titulares/categorias afetados → avaliação de risco → comunicação aplicável → recuperação validada → análise de causa e ações. O controlador comunica os incidentes com risco/dano relevante à ANPD e titulares, em regra em três dias úteis, observadas exceções aplicáveis; Classoss operador precisa avisar e apoiar a escola sem demora. Meta contratual candidata de aviso inicial à escola: até 4 h após confirmação pertinente, com complementação; não confundir com o prazo legal. [ANPD, Resolução nº 15/2024 e orientações de comunicação](https://www.gov.br/anpd/pt-br/canais_atendimento/agente-de-tratamento/comunicado-de-incidente-de-seguranca-cis).

Critérios de gravidade consideram exposição infantil, saúde, guarda, credencial, volume, impacto e possibilidade de abuso, inclusive exposição a um único destinatário errado. Não classificar baixa gravidade só por ser uma turma pequena. Incidente tem líder, substituto, cronologia, decisões, evidências restritas, atualização e dono de cada ação; suporte recebe roteiro factual aprovado, sem divulgar detalhes técnicos exploráveis.

**Aparelho perdido/compartilhado:** SEG-005 lista sessões reconhecíveis sem localização precisa; SEG-006 revoga uma ou todas, invalida refresh e push, solicita revisão de recuperação e alerta o contato adulto. A escola pode revogar sessão de equipe perdida; não pedir senha. Limpar dados locais e prévias de telas sensíveis no logout/troca de perfil; armazenamento seguro para credenciais, sem conteúdo infantil persistente por conveniência. Revogação remota não apaga arquivo já exportado para outros apps. Offline não conserva leitura ilimitada de turma após remoção de professor.

## 12. Continuidade, disponibilidade e mudança controlada

**Metas candidatas, sujeitas a custo, arquitetura e ensaio:** disponibilidade mensal do núcleo web/API de **99,5% no piloto** e **99,9% após estabilização**; medir experiência de login, leitura e publicação em escolas e horário definido, com exclusões documentadas. p95 de leitura comum até 2 s em rede/volume de referência a definir; publicação pode ser assíncrona e informa o estado. Não transformar em garantia comercial antes de obter dados e capacidade de atendimento.

RPO candidato de **1 h** e RTO de **8 h** no piloto; produção candidata RPO **15 min** e RTO **4 h** para dados transacionais. Mídia/filas terão metas próprias; não declarar sucesso se banco voltou sem anexos ou permissões. Confirmar necessidades e orçamento com escolas. RPO mede perda máxima de dados planejada; RTO mede tempo planejado até restaurar serviço definido, ambos dependem de teste.

Backup cifrado, acesso separado, cópia protegida contra alteração e catálogo de restauração; monitorar conclusão e integridade. Ensaiar restauração em ambiente isolado antes do piloto, mensalmente para amostra e trimestralmente para cenário completo como proposta. Verificar banco, objetos, referências, chaves, políticas, tombstones, filas e auditoria; comparar contagens/checksums e validar isolamento. Restauração em produção exige plano, responsável, dupla autorização, canal de comunicação e retorno seguro. Não dar ao console um botão que sobrescreve produção imediatamente.

Deploys e flags têm ambiente, tenant, aprovação, janela, histórico e rollback. Flag não contorna autorização ou base legal; um recurso desligado não deve aceitar mutação pela API. Segredos fora do repositório/cliente, inventário de dependências, análise de vulnerabilidades, revisão de mudança e dados sintéticos em teste. Proposta de referência de verificação: **OWASP ASVS 5.0.0**, confirmada na página oficial; selecionar requisitos aplicáveis e rastrear versão, sem anunciar conformidade a um nível antes de avaliá-lo. [OWASP ASVS](https://owasp.org/projects/asvs).

## 13. Acessibilidade e lojas de aplicativos

Meta de produto: **WCAG 2.2 nível AA**, versão publicada de 12/12/2024 consultada em 18/10/2026; avaliar páginas e fluxos completos, não só componentes. Central de privacidade e console devem funcionar por teclado e leitor de tela, com rótulos, foco visível, mensagens anunciadas, contraste, reflow, alvos de toque adequados e erros associados aos campos. Permitir colar códigos e usar gerenciador de senha; oferecer autenticação acessível. Confirmação sensível não depende somente de cor, arraste, contagem de memória ou CAPTCHA inacessível. [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/).

Apresentar avisos em camadas: resumo simples para adulto, informação apropriada à criança e detalhe operacional/jurídico acessível. Ícones têm texto; leitura por voz não fala valor sensível oculto. Expiração avisa e dá extensão segura quando compatível com risco. Testar TalkBack, VoiceOver, teclado, zoom, tela pequena e aparelho compartilhado; testar consentimento e recurso de negação tanto quanto o fluxo feliz.

Antes de submissão nativa, revisar público-alvo, categoria, UGC, SDKs e declarações de dados conforme funcionalidade efetiva. A Apple possui regras específicas para categoria Kids, conteúdo gerado por usuários e privacidade; não presumir que um parental gate satisfaça todos os requisitos. [Apple App Review Guidelines, 1.2, 1.3 e 5.1](https://developer.apple.com/app-store/review/guidelines/). O Google Play tem políticas de famílias e limitações de dados/SDKs para aplicativos que incluem crianças no público. [Políticas para famílias](https://support.google.com/googleplay/android-developer/answer/9893335?hl=pt-BR).

Disponibilizar solicitação de exclusão de conta no app e caminho web acessível, com consequências e retenções justificadas; conciliar com a separação entre conta e registro escolar. O Google documenta os requisitos de exclusão e declarações para apps que permitem criar conta. [Google Play, exclusão de contas](https://support.google.com/googleplay/android-developer/answer/13327111?hl=pt-BR). Conferir novamente as políticas no momento da submissão; Expo Go não comprova aprovação em loja.

## 14. Contratos do protótipo e evidências antes de dados reais

**Web/mobile agora:** contexto ativo sempre visível; adulto/filho/escola/papel separados no estado; dados fictícios sinalizados; campo sensível mascarado não deve ter original oculto no markup; estados de negação e aprovação temporária demonstráveis; nenhum envio real, upload externo ou integração de produção. Fluxos do console usam persona de demonstração; MFA e auditoria exibem aviso “simulação”. Não gravar senha/token em localStorage ou bundle; se a demonstração persiste preferências, apenas IDs fictícios e escolhas de UI.

**Contrato futuro das respostas:** autorização vem do servidor; o cliente não determina permissões por string de papel local. Cada resposta possui contexto e projeção permitida; eventos de troca/revogação limpam dados em memória/cache. Jobs devolvem ID/estado, não conteúdo secreto em URL. Erro consistente para recurso ausente/negado, com correlação. Interface distingue `carregando`, `vazio`, `sem_permissão`, `expirado`, `revogado`, `conflito`, `offline`, `falha_parcial` e `indisponível`; erro não mostra payload de rede com PII.

| Ensaio negativo obrigatório | Evidência esperada para aceitar a produção |
|---|---|
| Responsável A troca ID por filho de B em API, busca, mídia e exportação | Nenhum dado/contagem/metadado de B retornado; tentativa correlacionada; teste não depende de botão oculto |
| Usuário troca tenant por query/header ou objeto relacionado | Servidor rejeita antes de ler/escrever; nenhum vínculo cruzado é criado |
| Professor revogado usa token antigo, link e job pendente | Ação negada, push cancelado e política de URL curta respeitada; medir janela de propagação |
| Convite reenviado, usado duas vezes ou simultaneamente | Somente o convite vigente e um consumo válido criam associação; identidade indevida não entra |
| Família recusa foto opcional | Comunicação essencial funciona; publicação que depende da decisão não aparece; grupo com outras crianças respeita todas as audiências |
| Operador de suporte busca criança fora do ticket ou aprova próprio acesso | Busca/conteúdo negados; aprovação rejeitada e log preservado |
| Papel financeiro consulta alergia, mensagem ou documento de guarda | Nenhum conteúdo ou campo sensível retorna, inclusive em exportação |
| Alterar/deletar evento da auditoria pelo console ou credencial comum | Operação rejeitada; alerta de adulteração validado no mecanismo de retenção |
| Upload executável, arquivo poliglota, malware de teste e arquivo em quarentena | Rejeição/quarentena, sem renderização ou URL acessível; limite e recuperação claros |
| Captura de telemetria com dado sentinela, token e corpo de mensagem | Valores ausentes em logs, analytics, erro, replay e notificações externas |
| Exclusão seguida de restauração de backup anterior | Tombstone reaplicado; dado não volta a servir usuário; preservação legal permanece segregada |
| Exportação pronta após revogar vínculo do solicitante | Download negado e arquivo expira; nenhum anexo enviado por e-mail/ticket |
| Queda de banco/região e restauração de mídia/permissões | Cronometrar perda e recuperação; documentar divergência em RPO/RTO e remediar antes de prometer meta |
| Leitor de tela em máscara, consentimento e confirmação destrutiva | Conteúdo oculto continua oculto; foco/erros/estado compreensíveis e conclusão sem mouse |

Estes são critérios de aceite propostos; nenhum foi executado contra backend porque backend ainda não existe neste escopo. Uma revisão de UI não valida isolamento, criptografia, eliminação real, envio, varredura ou imutabilidade.

## 15. Decisões pendentes e porta de entrada para o piloto

- Definir por atividade os papéis de escola/Classoss, bases legais, melhor interesse e necessidade de relatório de impacto; revisão jurídica do ECA Digital e atos finais da ANPD imediatamente antes do piloto.
- Escolher método proporcional de idade/representação e política de participação supervisionada. Professor não substitui responsável legal; protocolo para famílias sem contato digital individual precisa de alternativa institucional.
- Aprovar matriz de acesso e histórico após transferência, troca de turma, desligamento de professor, maioridade e restrição de guarda; definir quem decide em conflito.
- Definir retenção documental escolar, fiscal e de acesso conforme normas aplicáveis e obrigação concreta. Aprovar tabela antes de coletar dados reais; resolver diferença entre documento de guarda e prova de idade.
- Selecionar fornecedores, regiões, mecanismo de transferência, DPA, lista de suboperadores e saída; não vincular as telas a um fornecedor antes dessa avaliação.
- Confirmar equipe/horários/canais de suporte, proteção e incidentes, aprovador independente, recuperação de operador e contingência fora do sistema.
- Orçar e ensaiar SLO, RPO/RTO e backups; decidir quais condições suspendem novas matrículas/publicações durante incidente.
- Validar acessibilidade e compreensão com pessoas reais usando dados fictícios; depois executar verificação técnica e ensaio de isolamento antes de receber conteúdo infantil.

**Condição proposta para dados reais:** escola patrocinadora identificada; contrato e inventário aprovados; finalidade/necessidade definidas; vínculos verificáveis; infraestrutura e controles P0 implementados e testados; canal de direitos; procedimento de incidente; backup restaurado com sucesso; fornecedores e retenção documentados. O front-end de demonstração, sozinho, não cumpre esta condição.
