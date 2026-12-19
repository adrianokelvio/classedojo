# Classoss — aluno, Ossi e minijogos

Data: 18/10/2026. Público: educação infantil e anos iniciais, com entrada institucional por escolas privadas pequenas e médias. Este capítulo especifica uma proposta de produto; objetivos pedagógicos, tempos de sessão e valores de recompensa são hipóteses de projeto para validar com educadores, crianças e responsáveis.

O [catálogo de 40 telas](catalogos/aluno-jogos.csv) é parte desta especificação: **30 ALU e 10 JOG**. Cada linha representa uma superfície com tarefa e conteúdo próprios. Tutorial, pausa, erro, confirmação e acessibilidade aparecem como estados vinculados, sem aumentar artificialmente a contagem.

## 1. Decisões e limites

- O primeiro mundo do mascote é **2D, individual e privado**. Ossi acompanha atividades e jogos; a criança também encontra uma construção cooperativa assíncrona da própria turma. Não há exploração pública, descoberta de desconhecidos ou chat livre infantil.
- Para crianças de 4–5 anos, participação com mediação é a proposta padrão. Para 6–10, oferecer autonomia progressiva configurada pelo adulto. Idade não determina automaticamente competência; leitura, motor, visão, audição e preferência de mediação precisam ser considerados separadamente.
- Ossi é o personagem da marca, não uma representação do caráter da criança. Cada perfil tem nome de uso, símbolo de reconhecimento e um canto pessoal do Ossi. Não será necessário fotografar o rosto para identificar o perfil.
- Preservar verde-petróleo `#173F46`, verde `#16786F`, menta `#D9EFE4` e creme `#FFF8EE`, conforme a [direção aprovada](../../../design/classoss/DIRECAO-ATUAL.md). São cores de referência, ainda sujeitas a medição de contraste em cada combinação real.
- Corpo inteiro: Ossi verde, focinho creme, **kimono branco, faixa branca na cintura, nó frontal e duas pontas**, com lapelas e espaço entre peito e faixa. Cabeça isolada: recorte v6 limpo, sem faixa, nó ou lapela deslocados para o pescoço. A prancha v7 complementa a v6; novas poses ainda precisam de revisão visual.
- A faixa branca representa o aprendiz. Não muda por pontuação, docilidade, personalidade, dificuldade, diagnóstico ou avaliação adulta. Não há cores de faixa como escala psicológica nem animação de combate como recompensa.
- Respeito significa ouvir, pedir ajuda, combinar, reparar e reconhecer limites. Disciplina aparece em pequenos passos e em finalizar ou guardar uma atividade; nunca em humilhação, obediência cega, placar moral ou exposição de quem precisou de apoio.
- Progresso é pessoal. Cooperação é uma construção do grupo sem ranking, comparação por criança ou obrigação de contribuir para merecer a recompensa coletiva.
- Não há anúncio, checkout, promoção, moeda comprável, pedido de assinatura ao adulto, escassez comercial, compra aleatória, troca de itens ou pay-to-win na área infantil. Cosméticos disponíveis nela não exibem marca de plano familiar.
- Não há sequência de dias que se perde, energia que acaba, animal triste por ausência, fome virtual, notificações culpabilizantes ou tarefa escolar bloqueada porque a criança parou de jogar.

### Demonstração autorizada e produto futuro

A implementação inicial autorizada usa React Native com Expo/Expo Go e reaproveitamento para Expo Web, com **dados integralmente fictícios**. Login por código, escolha de perfil, moeda e gate de adulto locais devem exibir uma identificação persistente de demonstração na área adulta e no primeiro acesso. São simulações de navegação: **não autenticam pessoas, não comprovam consentimento e não protegem dados reais**. Nenhuma criança real deve ser cadastrada nessa demonstração.

As regras de servidor abaixo são requisitos para um produto posterior. Não significam que backend, sincronização, armazenamento seguro, moderação, câmera em todas as plataformas ou qualquer SDK já existam. Onde a demonstração não puder executar uma capacidade, mostrar um estado honesto de simulação ou indisponibilidade. Não enviar mídia, credenciais ou resultados para serviços externos nesta fase.

## 2. Entrada infantil e fronteira com o adulto

### Identidade e concessão de acesso

O perfil escolar da criança existe independentemente de um login autônomo. Professor autorizado prepara o acesso escolar; responsável com vínculo aprovado prepara o doméstico. O produto precisa registrar finalidade e autorizações aplicáveis antes de habilitar cada recurso; um QR, um checkbox ou uma conta adulta aberta não substituem essa definição. A escolha de bases legais pertence à especificação jurídica e de privacidade geral, não é presumida por este capítulo.

A criança **não informa email, CPF, telefone, data de nascimento completa ou senha adulta**. Pode entrar de três formas:

1. **Cartão individual com QR**: código opaco, de uso restrito e revogável, emitido pelo adulto. Antes de abrir qualquer trabalho, apresentar nome de uso e símbolo para a criança conferir. Um QR de turma pode abrir apenas a etapa de preparação supervisionada; nunca liberar uma lista navegável com portfólios de colegas.
2. **Código individual de oito caracteres em dois grupos**, como proposta de projeto: alfabeto sem caracteres visualmente ambíguos, colagem permitida e leitura do grupo por áudio opcional. Comprimento, expiração e limites de tentativa precisam ser revistos na modelagem de ameaça; não copiar validade do concorrente como regra do Classoss.
3. **Entrega de sessão por adulto autenticado**: adulto escolhe uma criança com vínculo válido, confirma contexto e entrega o dispositivo. O servidor emite uma sessão infantil de escopo mínimo. A sessão adulta não permanece acessível pelo botão voltar.

O servidor futuro deve resolver o código para um perfil autorizado, controlar validade, tentativas e revogação, e evitar respostas que enumerem crianças. Uma fotografia de um QR pode permitir seu uso: prever revogação e substituição. Não prometer que o cartão é segredo inviolável. Código incorreto ou vencido leva a “Esse cartão não abriu. Vamos pedir outro a um adulto”, sem nome, turma ou escola de outra pessoa.

### Troca de papel, irmãos e escola

| Ação | Regra proposta de produto | Resultado observável |
|---|---|---|
| Adulto entrega o app à criança | Confirmar criança, escola/finalidade e recursos habilitados; emitir token infantil próprio | API infantil não aceita endpoints de mensagens adultas, cobrança ou diretório |
| Criança toca “Área dos adultos” | Abrir `ALU-030.G1`; autenticação adulta recente e validação no servidor | Fechar modal ou voltar mantém o app infantil; gesto longo e conta de matemática não abrem a área adulta |
| Criança troca para irmão/colega | Encerrar sessão atual e limpar sua superfície; requer nova entrega adulta ou cartão individual válido | A segunda criança não encontra miniaturas, busca, rascunhos, notificações ou histórico da primeira |
| Criança tem duas escolas | `ALU-006` mostra somente contextos autorizados ao próprio perfil | Troca invalida consultas antigas, limpa conteúdo e refaz autorização; dados das turmas não se misturam |
| Adulto é professor e responsável | Escolher explicitamente papel e vínculo na área adulta | Ser professor não abre dados domésticos e ser responsável não abre gestão da escola |
| Transferência/ano letivo | Preservar identidade pessoal autorizada; revisar matrículas, audiência e vínculos | Ossi não some por mudar de turma; o conteúdo da escola anterior não aparece à nova turma por herança |

O gate futuro é uma autorização no backend para a ação pedida, associada a adulto, perfil, dispositivo, contexto, prazo curto e finalidade. O servidor confere novamente a operação. Alterar a rota, editar armazenamento local, reutilizar uma autorização antiga ou chamar a API diretamente não pode conceder acesso. Fora de conexão, configurações adultas protegidas ficam indisponíveis. A simulação local só demonstra a sequência de telas.

### Dispositivo compartilhado, sair e desvincular

`ALU-030` oferece **“Terminei — sair”** sem exigir ajuda adulta. A confirmação só aparece quando há trabalho ainda não enviado. “Pedir ajuda para guardar” volta ao trabalho; “Sair e apagar este rascunho do aparelho” explica a consequência com desenho e áudio opcional. Nenhum desenho é prometido como salvo antes da confirmação real do armazenamento.

No modo escolar compartilhado P0, não há portfólio multimídia persistente offline. Uma queda de rede durante a criação mantém apenas o rascunho em memória enquanto a sessão permanece aberta; fechar, sair ou limpar o app pode perdê-lo, e isso deve ser informado. Jogos offline nesse modo são treino sem promessa de saldo. Essa limitação evita deixar trabalhos e conquistas pendentes acessíveis ao próximo usuário.

Sair encerra a sessão, cancela gravação e uploads da identidade anterior e limpa tokens, cache privado, miniaturas, histórico de navegação e conteúdo em memória. O servidor revoga a sessão quando alcançável. Em logout offline, as credenciais locais são inutilizadas imediatamente; a revogação remota e sua limitação de prazo devem ser previstas na política de sessão. Captura de tela e armazenamento do próprio sistema operacional exigem avaliação específica; limpar cache do app não equivale a apagamento do dispositivo inteiro.

**“Esquecer este perfil neste aparelho”** remove também o atalho de entrada local; pede gate quando executado por gestão adulta, mas uma criança pode sempre sair da sessão atual. **“Revogar este dispositivo”**, em área adulta, revoga sessões e futuras sincronizações do aparelho perdido. **“Desvincular responsável da criança”** é outra operação, com autoridade e consequências próprias; não exclui automaticamente perfil escolar nem produção pedagógica. Exclusão de conta, retenção e direitos são fluxos adultos específicos. A criança não precisa receber esses termos técnicos.

## 3. Navegação, comunicação e participação

No telefone, quatro destinos persistentes com ícone e texto: **Meu dia**, **Trabalhos**, **Ossi** e **Brincar**. No tablet e web, a mesma ordem em barra lateral; não depender de passar o dedo. Ajuda e saída permanecem acessíveis em todo destino. Em uma partida ou editor, mostrar só voltar, ajuda e pausa, com confirmação de rascunho quando necessária.

| Jornada | Caminho e desfecho | Exceção decisiva |
|---|---|---|
| Primeiro encontro | `ALU-001 → 002/003/004 → 005 → 007 → 008` | Conferência errada volta ao acesso sem abrir conteúdo; acolhimento pode ser pulado e retomado |
| Fazer um trabalho | `008 → 009 → 010 → 011 → 012/013/014/015 → 016 → 017` | Sem rede: informar rascunho e não chamar de enviado; duplo toque não cria duas entregas |
| Receber devolutiva | `017 → 019 → retomar editor → 016` | “Vamos experimentar outro jeito” preserva a versão anterior e a mensagem docente; sem selo de fracasso |
| Reencontrar produção | `018 → 019` | Filtrar só a própria produção; publicação depende de revisão e audiência adulta explícita |
| Cuidar do canto | `008 → 023 → 024/025/026` | Sem saldo não abre oferta comercial; há objetos gratuitos suficientes e nenhuma dívida |
| Brincar | `008/023 → JOG-001 → preparação → partida → resultado` | Pode pausar, ajustar acesso, sair e tentar novamente sem perder carinho ou acesso escolar |
| Contribuir com a turma | `027 → escolher uma peça → confirmar → jardim coletivo` | Total sem nomes e sem dívida coletiva; offline mostra tentativa pendente no aparelho privado autorizado |
| Pedir ajuda | Qualquer tela → `ALU-030` | Ajuda é presencial: não abre chat público, contato com desconhecido ou promessa de resposta imediata |
| Encerrar | Qualquer tela → `ALU-030 → confirmação se necessária → ALU-001` | Logout não depende de completar jogo, gastar saldo ou assistir conteúdo |

`ALU-020` é mural de turma **somente de leitura**, com itens selecionados pelo professor para audiência infantil. Conteúdo destinado só aos responsáveis não entra nele. Nada de conversa direta entre crianças, comentários abertos, busca por pessoas, links externos ativos ou contadores sociais. Reações infantis, se testadas depois, usam poucas opções previamente revisadas, com controle docente, limitação de frequência e sem mensagens privadas.

O estúdio oferece desenho e foto no P0; voz e texto no P1. Vídeo e upload livre de arquivo ficam para descoberta posterior: não criar atalhos mortos no P0. Permissões de câmera e microfone são solicitadas apenas ao abrir a ferramenta. Negar acesso preserva desenho/texto como alternativa. Não prometer ditado ou reconhecimento de fala; o áudio P1 é uma gravação curta voluntária para a atividade, com revisão e descarte antes de enviar.

## 4. Ossi: vínculo, linguagem e movimento

### Biblioteca funcional de expressões

Os nomes abaixo descrevem funções, não aprovam desenhos adicionais. Reutilizar a arte v6/v7 existente onde ela servir; qualquer lacuna precisa de arte original revisada.

| Função | Expressão/pose proposta | Frase e limite |
|---|---|---|
| Acolher | Sereno, mão aberta, postura à altura da criança | “Vamos descobrir juntos?”; reencontro depois de meses igual ao de ontem |
| Observar | Curioso, olhar para a ação, sem apontar acusatoriamente | “O que você percebeu?”; não mede tempo de resposta |
| Apoiar tentativa | Atento e tranquilo | “Podemos tentar de outro jeito”; não associa erro a choro ou raiva do mascote |
| Celebrar | Sorriso e gesto curto de saudação | “Você encontrou um caminho”; mesma intensidade para modos acessíveis e ajuda |
| Oferecer pausa | Sentado/sereno, sem cara doente ou cansada por abandono | “Podemos guardar e continuar depois”; nunca “senti sua falta, volte” |
| Explicar indisponibilidade | Neutro acolhedor com ícone de conexão separado | “A internet não chegou aqui. Vamos brincar de treino?”; não culpa criança |

Emoção não é nota. A criança pode escolher “Quero companhia”, “Quero uma pausa” ou “Quero brincar” sem enviar um diagnóstico ao professor. Nenhum detector facial, inferência de emoção por toque ou perfil de personalidade. Um registro emocional deliberado para adultos, se um dia proposto, exige escopo e consentimentos próprios; não faz parte desses jogos.

O Ossi não fala o tempo todo. Áudio vem de botão claro, pode ser interrompido e tem equivalente textual/simbólico. Movimento de confirmação curto, proposto em torno de 180–300 ms; celebração única de até um segundo, dispensável, sem confete intermitente. Estes são parâmetros iniciais de design, não medidas de eficácia. Em movimento reduzido: arte estática, realce de borda, texto de resultado e nenhuma câmera que se desloca sozinha. Sem autoplay sonoro, telas piscando, sacudir aparelho, arrasto obrigatório ou vibração como único feedback.

## 5. Economia e responsabilidades

**XP** representa marcos de participação no conteúdo; não é nota, inteligência, bondade ou diagnóstico. **Moedas**, apresentadas como sementes ilustradas, servem apenas para escolher cosméticos do canto. **Conquistas escolares** registradas pelo professor são outra entidade. Uma observação adulta, sua correção, uma falta ou a recusa de jogar não reduz XP, saldo ou acesso. Esses sistemas não são convertidos automaticamente entre si.

Regra inicial de teste: cada conjunto autoral de desafios concede **5 XP e 2 sementes uma única vez na primeira conclusão voluntária**. Os valores são decisão proposta, sem alegação de equilíbrio validado. A conclusão pode incluir dicas, ajuda de adulto e modos de acesso. Não depende de acerto perfeito ou tempo. A mesma criança pode refazer o conjunto livremente sem novos créditos. Novos conjuntos chegam como conteúdo planejado, sem janela de disponibilidade ou bônus por voltar hoje.

O catálogo inicial de teste pode ter dez conjuntos por jogo, totalizando trinta marcos possíveis. O limite nasce do conteúdo elegível finito e da chave única do marco; não de uma sequência diária, energia ou cronômetro. A quantidade de conjuntos e seus custos editoriais ainda precisam de validação. Itens básicos de identificação e roupa aprovada são gratuitos; acessórios opcionais propostos custam uma ou duas sementes. Não é necessário comprar nem jogar para manter kimono, faixa, acessibilidade, conteúdo escolar ou itens que já se possui. Não exibir silhuetas de itens premium de colegas.

| Responsabilidade | Regra de produto futuro |
|---|---|
| Servidor | Define catálogo/versionamento, conteúdo elegível, saldo e concessão; transação atômica e idempotência por criança + marco. Cliente nunca decide saldo final |
| Cliente | Mostra saldo confirmado e, separadamente, “conquista para guardar”; não permite gastar saldo pendente; não oculta erro sob celebração falsa |
| Resgate | Confirmar item, custo e saldo resultante; adquirir e equipar são ações distintas. Repetir requisição devolve o mesmo resgate, sem cobrar de novo |
| Cosmético | Não altera velocidade, dificuldade, dicas, pontos, visibilidade social, acesso pedagógico ou contribuição coletiva |
| Replay | Reabrir resultado ou repetir um conjunto mantém o marco original; não duplica crédito nem a contribuição da turma |
| Correção | Devolução de trabalho ou edição de ponto adulto não alcança a carteira do jogo. Evento inválido pendente não é creditado; a criança recebe explicação neutra e pode seguir brincando |
| Inconsistência | Não produzir saldo negativo ou confisco automático de item na interface infantil. Conter novas transações afetadas e resolver com adulto/operação, com trilha de auditoria |
| Cooperação | Uma peça por marco elegível, sem gastar moedas pessoais; meta/arte coletiva definida pelo professor, sem nomes ou contribuições mínimas por criança |
| Limites | Conteúdo e catálogo finitos, limite de tamanho de replay e frequência de requisições configuráveis, uma sessão ativa de recompensa por contexto. Nenhuma coleta de biometria para impedir fraude |

O jardim deve ficar completo por ação docente/atividade coletiva alternativa mesmo se parte da turma não joga ou não tem internet. Quando se conclui, todos participam da celebração, inclusive quem entrou depois. Não tirar recreio, acesso a brinquedo, refeição, afeto ou participação escolar se a meta não for atingida. Recompensas reais domésticas ficam fora desta economia e não aparecem como dívida no app infantil.

## 6. Três minijogos originais

Todos têm começo e fim claros, resultado pessoal, prática sem limite de tentativas e uma saída tão visível quanto continuar. As faixas de duração são intenção editorial, não obrigação para a criança nem promessa de ganho pedagógico. Não há cronômetro classificatório ou perda por ultrapassar a duração.

### Jogo 1 — Pontes de Padrões (`JOG-002` a `004`)

**Situação:** Ossi prepara uma passagem sobre um pequeno riacho para levar materiais ao espaço de leitura. A criança completa trechos de uma ponte com peças de formas e texturas. Não há personagem se afogando, queda assustadora ou ameaça por errar.

**Hipótese pedagógica:** reconhecer regularidades, explicar uma escolha e planejar uma pequena sequência. Revisão docente deverá distinguir tarefas de correspondência, seriação e padrões; completar o jogo não comprova domínio matemático.

**Mecânica:** observar uma sequência modelo, selecionar uma peça e tocar no encaixe. Arrastar é opcional. Uma faixa de ensaio permite organizar antes de confirmar. “Conferir meu caminho” percorre a sequência devagar, evidencia a regra e permite trocar peças. Dica mostra uma relação concreta, sem dar rótulo de capacidade. Erro: peça fica no local, contorno indica o ponto para rever e Ossi pergunta “O que vem depois desta?”. Sem buzina negativa, vidas ou punição.

**Graduação editorial proposta:** 4–5: duas formas, padrão AB, duas lacunas com ajuda disponível; 6–7: AAB/ABB e três lacunas; 8–10: trecho com regra crescente ou duas propriedades, comparação de duas soluções. O adulto escolhe o conjunto; a criança pode optar por um mais simples a qualquer momento. Não inferir idade cognitiva pelo desempenho.

**Duração:** conjunto de três pequenos trechos, cerca de 2–4 minutos de conteúdo, extensível sem prejuízo. Terminar um trecho permite guardar um ponto de retomada; o marco do conjunto exige a conclusão voluntária dos três, sem exigir dias consecutivos.

**Telas/subestados:** `002` preparação com exemplo e preferências; `003` tutorial interativo de uma peça → observar → selecionar → encaixar → conferir → dica opcional → trecho concluído; `004` resultado mostra a ponte construída, uma regra trabalhada em linguagem concreta e “Outra ponte”, “Ver meu caminho” e “Voltar ao Ossi”. “Tentar de novo” é replay do mesmo conjunto, sem promessa de moeda repetida. Pausa e ajustes pertencem a `003.P`/`003.A` e mantêm as peças.

**Alternativas:** motor: peça e destino por dois toques, teclado com foco por região e varredura a testar com tecnologia assistiva; visual: formas com contorno/textura, descrição “círculo liso, quadrado pontilhado”, lista linear e anúncio de posição; auditiva: instruções e feedback visuais completos. O leitor de tela descreve as propriedades disponíveis sem anunciar automaticamente a resposta. Modo reduzido mostra a passagem final estática.

### Jogo 2 — Mochila de Histórias (`JOG-005` a `007`)

**Situação:** Ossi leva uma mochila com cartões de uma vivência cotidiana, como plantar, preparar uma roda de leitura ou devolver um livro. A criança organiza cartões e conta o caminho com imagem, escolha de uma frase pronta, texto opcional ou relato ao adulto. A fala nunca é requisito.

**Hipótese pedagógica:** compreender relações de antes/depois, recontar e reconhecer que uma história pode ter mais de um encadeamento coerente. Não apresentar organização de imagens como teste de alfabetização ou compreensão verbal validado.

**Mecânica:** explorar cada cartão com descrição opcional; tocar em um cartão e no espaço “começo”, “depois” ou “fim”. Depois de montar, ouvir/ler/ver a história sequencialmente. Conjuntos fechados trabalham uma dependência explícita (“a semente foi plantada antes de aparecer a muda”), e conjuntos abertos aceitam alternativas definidas pelo editor. Quando o caminho não corresponde às relações previstas, fazer uma pergunta sobre um par de cartões e permitir mudar; não corrigir criativamente uma resposta aberta por simples igualdade de sequência.

**Graduação editorial proposta:** 4–5: três cartões de uma rotina conhecida, nomes curtos e apoio adulto; 6–7: quatro cartões e conectivos; 8–10: cinco/seis cartões, escolha de final e relação de causa. Evitar exigir vivências de consumo, família nuclear, viagem ou datas comemorativas específicas para “acertar”. Criança pode pedir uma história diferente.

**Duração:** uma história por conjunto, aproximadamente 3–5 minutos. Não gravar narração por padrão. Se o professor usar voz como entrega, isso ocorre no estúdio com autorização e prévia de audiência, fora do replay do jogo.

**Telas/subestados:** `005` seleção de história, prévia dos cartões, exemplo e ajustes; `006` explorar cartões → ordenar → rever relato → conversa opcional → finalizar; `007` resultado é a própria história paginada, com “Ver de novo”, “Outro final” e “Guardar e sair”. Tutorial usa só dois cartões fora do conjunto elegível; pausa preserva a ordem. Recomeçar pergunta se deseja conservar a versão anterior no aparelho privado autorizado.

**Alternativas:** motor: selecionar e “mover antes/depois”, sem precisão espacial; visual: descrições editoriais e posições numeradas em lista, sem depender da ilustração; auditiva: toda narração tem texto curto e símbolos, nenhum alvo depende de som; comunicação: escolher imagens ou apenas organizar, sem microfone, câmera ou escrita obrigatória. A descrição deve permitir resolver o mesmo objetivo narrativo, sem introduzir uma resposta escondida no rótulo.

### Jogo 3 — Trilha do Cuidado (`JOG-008` a `010`)

**Situação:** Ossi e personagens figurantes sem identidade de colegas organizam um cantinho de leitura, uma horta ou uma mesa de materiais. A criança combina turnos e recursos para atender pedidos explícitos. Exemplo: há dois regadores; uma planta precisa de pouca água e outra de mais; o grupo combina uma ordem. O cenário não simula emergência, violência ou avaliação de colegas.

**Hipótese pedagógica:** planejamento de ações, alternância de turnos e discussão de combinados. A experiência oferece situações para conversar sobre cuidado; não mede empatia, disciplina, respeito, autorregulação ou condição emocional da criança.

**Mecânica:** ouvir/ler os pedidos, distribuir fichas de ação e tocar “Vamos experimentar”. O cenário mostra consequências descritivas (“o livro ainda está longe do tapete”), e a criança pode ajustar. Não há um personagem “mau”, punição por uma emoção escolhida ou nota moral. Opções como “pedir ajuda”, “combinar de novo” e “não quero continuar” são caminhos válidos. As condições objetivas de organização são separadas da conversa sobre sentimentos, que não tem gabarito.

**Graduação editorial proposta:** 4–5: uma ação por vez com adulto, dois pedidos e dois materiais; 6–7: três personagens e turnos; 8–10: duas formas válidas de organizar, restrições explicadas e justificativa opcional. Dificuldade escolhida explicitamente. Variação em dupla é local, no mesmo dispositivo e sem nomes ou contas de convidados: um decide a ação e outro confere, trocando por convite, não por tempo obrigatório.

**Duração:** um cenário com três decisões, cerca de 3–6 minutos, sem limite de resposta. Saída antecipada fecha com “Podemos continuar outra hora”, sem marca de fracasso.

**Telas/subestados:** `008` contexto e combinados do jogo; `009` tutorial de uma ficha → pedidos → montar plano → experimentar → revisar → encerramento; `010` resultado mostra os pedidos atendidos e uma pergunta aberta (“Como vocês combinaram?”), sem percentuais sociais. Pausa e acessibilidade mantêm plano; “Outro jeito” reutiliza cenário sem novo crédito. Contribuição opcional ao jardim só aparece após conclusão confirmada, sem comparar jogadores.

**Alternativas:** motor: fichas por toque sequencial e opção “próximo pedido”; visual: lista de pedidos/recursos com relações descritas, não leitura de expressões faciais; auditiva: balões, símbolos e legenda integral; social/comunicação: jogo solo possível, conversa dispensável e adulto pode ler. Não obrigar contato visual, fala, toque em outra criança ou imitação de expressão.

### Máquina comum dos jogos

`disponível → preparação → tutorial opcional → em andamento → revisão do caminho → conclusão local → validação pendente → conclusão confirmada`.

De “em andamento”, abrir pausa, ajustes de acesso ou pedir ajuda; todos retornam ao mesmo checkpoint. Sair passa por “guardar e sair” em aparelho privado habilitado ou “sair do treino” no compartilhado offline. Aplicativo em segundo plano pausa automaticamente sem exigir pontuação. Erro de recursos oferece repetir download ou escolher conjunto já disponível. Fechar tutorial nunca exige completá-lo para acessar ajustes. Não fazer início automático da próxima partida.

Na conclusão offline, mostrar o resultado do jogo imediatamente, mas dizer **“Seu caminho está neste aparelho; a conquista será guardada quando conectar”** apenas quando armazenamento privado autorizado estiver disponível. “XP confirmado” só após confirmação do servidor futuro. Na demonstração, dizer “Resultado de demonstração” e manter saldo fictício claramente identificado.

## 7. Offline, sincronização, replay e abuso

| Situação | Proposta de comportamento | Limite explícito |
|---|---|---|
| Primeiro acesso offline | Tela de entrada explica necessidade de preparar com adulto online | Não revelar perfis anteriores a quem ainda não se autenticou |
| Aparelho privado preparado | Pacote de conteúdo versionado, preferências e checkpoints do perfil autorizado, com prazo/política definidos pelo servidor | Não baixar fotos da turma ou histórico adulto para viabilizar jogos |
| Aparelho compartilhado offline P0 | Conjuntos genéricos locais em modo treino, sem identidade ou promessa de crédito | Progresso termina ao sair; não há fila de trabalho infantil de outro usuário |
| Queda no meio da partida | Continuar conteúdo disponível; manter checkpoint e mostrar estado de conexão fora do tabuleiro | Se o pacote estiver incompleto, pausar sem apagar e oferecer outro conjunto disponível |
| Retorno de conexão | Enviar fila do mesmo perfil/contexto; validar autorização vigente e versão | Revogação não permite enviar como outra criança; manter mensagem neutra e pedir ajuda |
| Duas conclusões iguais | Chave idempotente do marco retorna o mesmo crédito | Replay não multiplica XP, moedas ou peças coletivas |
| Duas sessões/aparelhos | Servidor serializa concessão e gasto; versão de carteira resolve conflito | Não somar cegamente saldos locais nem mostrar dívida à criança |
| Item equipado offline | Permitir prévia de itens já possuídos; fila de equipar com revisão de versão | Novos resgates exigem saldo e transação online confirmados |
| Conteúdo alterado | Guardar versão da regra e do conjunto que foi jogado | Conteúdo retirado por segurança não continua sendo distribuído; a resposta adulta explica alternativas |
| Limpeza/reinstalação | Servidor reconstitui conquistas confirmadas após novo acesso autorizado | Checkpoints só locais podem se perder; não prometer restauração de dado nunca enviado |

O replay é um registro mínimo de ações semânticas: identificador do conjunto e versão, semente do cenário quando aplicável, escolhas/posições, dicas usadas, modo de acesso e checkpoint. Não gravar vídeo da tela, trilha bruta de toque, microfone, rosto ou perfil comportamental. Dicas e modos de acesso não reduzem recompensa e não viram ranking de dependência. O prazo de retenção do replay precisa ser definido na matriz de dados antes de um piloto real; usar dados sintéticos na demonstração.

No produto futuro, servidor emite sessões de jogo e elegibilidade limitadas ao perfil/conteúdo. Confere estrutura, limites, versão e transições possíveis, e reexecuta regras determinísticas quando fizer sentido. Eventos fora de ordem, payload excessivo, sessão revogada e repetição de recibo não geram crédito. Rate limiting e trilha de auditoria pertencem ao servidor, não a um contador manipulável no cliente. Um replay coerente **não prova que uma criança realizou a atividade** em aparelho comprometido; não é detector de fraude pedagógica. Não bloquear acesso escolar, rotular a criança de trapaceira ou usar prova biométrica para proteger moedas cosméticas.

## 8. Oito telas principais com layout concreto

As medidas a seguir são propostas de composição, não exportações já aprovadas. Base móvel: largura de referência de 390 px, margens de 20 px e espaços de 8/16/24 px. Alvo infantil preferencial de 56 × 56 unidades de interface, sem considerar isso uma declaração de conformidade universal. Tipografia arredondada legível, título em torno de 28, corpo 18 e rótulo 16; respeitar escala de fonte do sistema. Em telas estreitas, empilhar; não encolher controles para caber.

### 1 — Conferir quem vai brincar (`ALU-005`)

Topo creme com marca cabeça v6 à esquerda e “Ajuda” à direita. Título “Este é você?”. Centro: um único cartão menta, símbolo escolhido, nome de uso em texto grande e contexto “Turma Girassol” — nome fictício na demo. Não listar colegas. Abaixo, botões amplos “Sou eu” e “Esse não sou eu”. Rodapé informa “Você pode sair quando quiser”. Se houver irmãos preparados, somente o adulto abre o seletor de vínculos antes da entrega; a criança não navega entre eles daqui.

Componentes: `ChildShell`, `IdentityConfirmationCard`, `ContextLabel`, `PrimaryAction`, `HelpExitEntry`. Movimento: entrada sem zoom; confirmar troca por fade curto. Movimento reduzido: corte direto com foco no título. Vazio: “Um adulto vai preparar seu acesso” e caminho ao gate. Erro: cartão não confirmado/expirado volta a acesso sem revelar trabalho; leitor de tela anuncia a mensagem uma vez. Modal vinculado `ALU-005.M1`: confirmação de perfil incorreto, sem dados adicionais.

### 2 — Meu dia (`ALU-008`)

Topo: saudação de uma linha “Oi, Lia” e contexto discreto; ajuda/saída como botão rotulado. Terço superior: Ossi corpo inteiro em área menta de altura inicial de cerca de 190 px, kimono e cintura inteiros, botão “Ouvir” e frase “Por onde vamos começar?”. Meio: no máximo um convite pedagógico destacado (“Um desenho para contar”) e dois atalhos “Meus trabalhos” e “Brincar”. Rodapé: navegação de quatro destinos. Não há feed infinito, sino vermelho de urgência, saldo gigante ou contador de atraso.

Componentes: `OssiScene`, `TodayActivityCard`, `DestinationTile`, `ChildTabBar`, `ConnectionStatus`. Movimento: saudação uma vez; sem personagem repetindo para chamar atenção. Reduzido: Ossi estático. Vazio: “Hoje você pode escolher” com desenhar e brincar disponíveis. Carregando: preservar navegação e estrutura, sem shimmer obrigatório. Erro: “Não conseguimos buscar as atividades” e tentar novamente; conjuntos locais são identificados como treino. Conexão não substitui o título nem bloqueia saída.

### 3 — Uma atividade (`ALU-010`)

Topo: voltar, título curto e ajuda. Corpo: cartão creme com imagem do exemplo; abaixo, instrução em até três passos numerados, cada um com símbolo e botão “Ouvir este passo”. Linha “Seu professor vai ver antes de compartilhar com sua família” adaptada à audiência real configurada. Abaixo, materiais necessários e botão “Quero começar”. Nenhum marcador vermelho por prazo passado; data, se indispensável, é neutra e lida como informação.

Componentes: `ActivityInstruction`, `StepList`, `AudiencePreview`, `ResponseFormatCard`. Movimento: só ao expandir passo solicitado. Reduzido: expansão direta. Vazio de material: texto de que nenhum material extra é necessário, sem área vazia. Atividade encerrada: explica que não recebe novos envios e permite ver o próprio trabalho. Instrução indisponível: não abrir tarefa sem objetivo; tentar buscar ou voltar. Formato restrito exige alternativa aprovada pelo educador ou pedir ajuda; não inventar aceitação de mídia.

### 4 — Meu desenho (`ALU-012`)

Topo fixo: “Meu desenho”, voltar e ajuda. Centro: folha clara com borda verde-petróleo, ocupando o maior retângulo possível sem cortar ações. Abaixo, paleta de seis cores com nome e padrão de seleção; segunda linha com pincel grosso, fino, formas e borracha. “Desfazer” e “Refazer” sempre rotulados. Rodapé fixo: “Ver meu trabalho”. Ferramentas recolhem em painel no telefone e ficam ao lado no tablet. A folha não é confundida com uma imagem já salva.

Componentes: `DrawingCanvas`, `ToolPalette`, `ColorSwatch`, `UndoRedo`, `DraftStatus`. Alternativa motora: tocar formas prontas e posicionar com botões; teclado e tecnologia assistiva para as ferramentas, sem afirmar que desenho livre é plenamente equivalente a todas as modalidades. Oferecer texto/foto quando o objetivo permitir. Movimento: traço segue entrada, sem partículas. Reduzido: sem transições de ferramentas. Vazio: “Você pode desenhar aqui” sai após primeiro traço; nada escrito no conteúdo final. Erro de salvar permanece visível; sair abre `ALU-012.M1` com opção de voltar ao trabalho. Não chamar salvamento em memória de cópia segura.

### 5 — Antes de enviar (`ALU-016`)

Topo: voltar para editar. Centro: prévia grande do trabalho, botão de ampliar e título opcional com exemplo simples. Logo abaixo, faixa com ícone de professor e nomes de audiência adulta pertinentes: “Primeiro, seu professor. Sua família verá depois da aprovação”, ou mensagem correspondente à regra real. Dois botões: primário “Enviar para o professor”, secundário “Continuar fazendo”. Ossi pequeno observando, sem pressionar.

Componentes: `WorkPreview`, `AudiencePreview`, `SubmissionAction`, `UploadState`. Movimento: nenhuma celebração antes do recibo; sucesso após confirmação é breve. Reduzido: ícone e “Enviado” estáticos. Vazio: se mídia inexistente, voltar ao editor e explicar o que falta. Upload: progresso textual, cancelar quando seguro, saída protegida contra perda e reenvio idempotente. Erro: manter trabalho; “Não foi enviado ainda”. Sem rede no compartilhado: avisar limitação de rascunho; não enfileirar silenciosamente para a próxima criança. Modal `ALU-016.M1` descarta só a cópia indicada, sem excluir trabalho já enviado.

### 6 — O canto do Ossi (`ALU-023`)

Topo: título “Meu Ossi” e botão “Meu jeito de usar”. Centro: cena 2D do tamanho de um cartão amplo, Ossi de corpo inteiro em pé sobre tapete creme, planta e estante sem grades de evolução. Três ações abaixo: “Escolher detalhes”, “Meus objetos” e “Brincar”. Saldo pequeno e rotulado “Sementes para enfeitar”; sem brilho, roleta ou botão “ganhe mais agora”. Atalho “Meu caminho” abre marcos pessoais.

Componentes: `PersonalOssiScene`, `CosmeticInventoryEntry`, `WalletSummary`, `PersonalMilestoneEntry`. Movimento: reação curta ao toque com alternativa de botão; nunca depende de cutucar repetidamente. Reduzido: balão de texto. Vazio: cena básica bonita e completa, com roupa aprovada já disponível. Sem saldo: mostrar objetos gratuitos e os que já possui, sem tristeza ou venda. Erro de inventário: preservar última aparência confirmada e indicar que novas mudanças não foram guardadas. Mudanças de roupa não permitem recolorir a faixa.

### 7 — Nosso jardim (`ALU-027`)

Topo: “Nosso jardim”, contexto de turma e ajuda. Centro: ilustração 2D de horta coletiva com caminho definido pelo professor. À esquerda ou abaixo no telefone, uma legenda simples de estágios: preparar, plantar, cuidar, celebrar. Não há lista de crianças, vencedor ou comparação de número de peças. Painel inferior mostra uma peça disponível do próprio marco e botão “Colocar uma peça”; após confirmar, “Sua peça chegou ao jardim”. A posição pode ser sugerida pelo jogo e escolhida em áreas discretas para evitar arrasto preciso.

Componentes: `CooperativeScene`, `CollectiveStageList`, `ContributionCard`, `ContributionStatus`. Movimento: uma inserção breve, sem zoom global; reduzido: peça aparece com borda e texto. Vazio: jardim em preparação, convite para atividade coletiva presencial, sem cobrar quem ainda não participou. Meta concluída: todos celebram e podem explorar a arte sem novas moedas. Erro/replay: chave de contribuição preservada, mensagem “Essa peça já estava aqui”. Offline privado: prévia pendente diferenciada; offline compartilhado: só observar pacote local sem publicação prometida.

### 8 — Tabuleiro de Pontes de Padrões (`JOG-003`)

Topo: voltar, “Ponte 1 de 3”, “Pausar” e ajuda; nenhuma nota ou tempo. Centro: ponte horizontal com cinco posições largas, de preferência no eixo principal; em telefone estreito, lista vertical equivalente selecionável. Exemplo do padrão acima da ponte, com formas e textura. Abaixo: bandeja com até quatro peças, botão “Ouvir a sequência”, “Uma dica” e primário “Conferir meu caminho”. A posição selecionada tem contorno e rótulo, nunca somente verde/vermelho. Ossi ocupa margem sem encobrir resposta.

Componentes: `GameShell`, `PatternModel`, `AccessibleSlotBoard`, `PieceTray`, `HintPanel`, `CheckpointStatus`, `PauseSheet`. Movimento: apenas peça solicitada; fluxo de conferência pode ser parado. Reduzido: estados finais e anúncio de relações. Vazio: tutorial sobreposto a um exemplo distinto do desafio. Erro de pacote: pausa mantendo escolhas, repetir ou voltar. Resposta a rever: texto “Observe estas duas peças”, não tela de derrota. `JOG-003.P` abre pausa com continuar, ajustes e guardar/sair; `JOG-003.A` altera toque/teclado, leitura e movimento sem reiniciar partida. Resultado em `JOG-004`, não em um anúncio que dispara outra partida sozinho.

## 9. Componentes e acessibilidade transversal

Kit proposto: `ChildShell`, `ChildTabBar`, `OssiPortrait` v6, `OssiFullBody` v7, `PrimaryAction`, `AudioInstructionButton`, `HelpExitEntry`, `ContextLabel`, `AudiencePreview`, `ConnectionStatus`, `DraftStatus`, `IdentityConfirmationCard`, `AccessibleChoiceGrid`, `SelectableSequence`, `GameShell`, `PauseSheet`, `ResultSummary`, `WalletSummary` e `AdultHandoffGate`. Componentes de jogos recebem conteúdo/estado e emitem ações; não conhecem mensagens familiares, cobrança ou diretório escolar. A versão demonstrativa usa repositórios locais fictícios; o futuro adaptador de servidor terá contratos explícitos.

A [WCAG 2.2 do W3C](https://www.w3.org/TR/WCAG22/) fornece critérios verificáveis para teclado, contraste, nomes/estados de controles, alternativas a arrastar e feedback que não depende só de cor. Usá-la como referência de avaliação, sem declarar conformidade antes de testar processos completos. Para apps nativos, testar também as tecnologias assistivas das plataformas escolhidas; aderir a tokens de uma biblioteca não comprova acessibilidade.

Critérios de projeto: texto em contraste medido, foco visível, ordem previsível, alvos espaçados, leitor de tela com rótulos úteis, fonte ampliada, navegação sem gesto oculto, ícone sempre acompanhado de texto/áudio quando necessário, indicação visual de todo som informativo e ausência de flashes. Áudio instrucional separado de música; música desligada por padrão e preferência persistente por perfil autorizado. Ajustes de acesso ficam disponíveis antes e durante o jogo. Sem cronômetro para memória, leitura ou execução motora.

Mediar não significa a criança falhou. Todos os resultados permitem “Fiz com ajuda” como relato opcional sem reduzir crédito ou expor isso a colegas. Não coletar preferência de acesso para segmentação comercial. Dados de preferência que revelem necessidade pessoal só seguem para o servidor se necessários e devidamente definidos no inventário de dados; no protótipo, são locais e fictícios.

## 10. Inventário e prioridades

O CSV contém objetivo, entrada, ação, componentes/campos, regras de acesso, exceções, saída, dependências e aceite de cada tela. Telas de resultado são diferentes porque mostram artefatos pedagógicos próprios: ponte/regra, história montada e plano de cuidado; elas compartilham o componente de recibo de recompensa.

| Grupo | IDs e telas |
|---|---|
| Acesso | `ALU-001` entrada; `002` leitor de cartão; `003` código; `004` preparar com adulto; `005` conferir perfil; `006` contexto; `007` primeiro encontro |
| Rotina/produção | `ALU-008` meu dia; `009` atividades; `010` detalhe; `011` escolher ferramenta; `012` desenho; `013` câmera; `014` voz; `015` texto; `016` prévia/envio; `017` acompanhar entrega |
| Memória/participação | `ALU-018` portfólio; `019` trabalho e devolutiva; `020` mural infantil; `021` minhas conquistas; `022` meu caminho |
| Mundo Ossi | `ALU-023` canto; `024` detalhes do companheiro; `025` decorar canto; `026` meus objetos; `027` jardim coletivo; `028` histórias do Ossi |
| Controles | `ALU-029` meu jeito de usar; `030` ajuda, saída e entrega ao adulto |
| Jogos | `JOG-001` biblioteca; `002–004` pontes; `005–007` mochila; `008–010` cuidado |

- **P0 — uma jornada segura e utilizável:** acesso individual mediado, contexto sem vazamento, início, atividade, desenho/foto, revisão/envio, devolutiva, portfólio próprio, celebrações simples, canto básico, ajustes e saída; biblioteca e Pontes de Padrões completos. No protótipo, a segurança é apenas indicada como requisito e todos os dados são fictícios.
- **P1 — ampliação com operação definida:** contexto de múltiplas escolas, áudio/texto, mural infantil curado, caminho pessoal, objetos/cosméticos, jardim cooperativo e os jogos Mochila de Histórias e Trilha do Cuidado. Habilitar publicação, recompensas e cooperação reais depende de autorização, armazenamento, sincronização e auditoria de servidor.
- **P2 — profundidade após validação:** editor de cenário do canto e histórias autorais do Ossi. Multiplayer em tempo real, mundo 3D, encontros com desconhecidos, chat infantil e marketplace não são compromissos de lançamento; qualquer exploração futura exigirá descoberta e especificação próprias. As duas telas P2 catalogadas já têm função e limites descritos.

### Estados e modais vinculados, sem novas linhas de tela

| Vínculo | Estado/modal e saída |
|---|---|
| `ALU-002.P` / `013.P` / `014.P` | Permissão negada: explicar recurso, oferecer alternativa e caminho adulto para configurações; não repetir prompt em loop |
| `ALU-004.G` / `030.G1` | Gate adulto futuro ou simulação identificada: autenticar, cancelar, falha, expirou; nenhuma concessão só por fechar modal |
| `ALU-005.M1` | Perfil incorreto: sair da conferência e pedir novo acesso; nenhum trabalho é carregado |
| `ALU-012.M1` / `013.M1` / `014.M1` / `015.M1` | Sair com rascunho: continuar, descartar cópia local ou guardar se essa capacidade estiver realmente habilitada |
| `ALU-016.U` / `017.U` | Enviando, recibo recebido, falhou, cancelado e replay de envio; manter autoria e idempotência |
| `ALU-024.M` / `025.M` / `026.M` | Prévia de item, confirmar custo, não possuído, sem saldo, conflito e sucesso; nenhuma oferta de dinheiro |
| `ALU-027.C` | Contribuição prevista, pendente, confirmada ou já existente; nenhuma lista de não participantes |
| `ALU-030.S` | Sair, esquecer perfil local e ajuda presencial; distinguir revogar dispositivo e desfazer vínculo familiar em área adulta |
| `JOG-003/006/009.T` | Tutorial interativo, pular, repetir, ouvir; conteúdo tutorial não gera crédito |
| `JOG-003/006/009.P` | Pausa: continuar, ajustes, ajuda, guardar/sair; segundo plano entra aqui sem perda de pontuação |
| `JOG-003/006/009.A` | Ajustes de acesso durante partida: preservar checkpoint e recompensas |
| `JOG-004/007/010.R` | Resultado local, pendente ou confirmado; ver caminho, tentar de novo ou sair; sem autoinício |

## 11. Critérios observáveis antes de uso real

1. A criança consegue entrar com ajuda por cartão/código sem email, CPF ou telefone; conferir perfil errado não revela nenhum trabalho. Requisições com identidade/contexto trocados são negadas pelo servidor futuro.
2. Depois de sair ou trocar de criança, voltar no navegador, reabrir app, ler cache ou repetir upload não mostra nem envia conteúdo da sessão anterior. Na demonstração, verificar navegação/limpeza local e registrar que isso não comprova isolamento de dados reais.
3. O gate não é um gesto ou um enigma: uma chamada direta ao servidor para ação adulta, com token infantil ou concessão expirada, é negada. Essa verificação só será possível com backend; não marcar como aprovada no protótipo.
4. Uma produção passa por rascunho, prévia de audiência, envio confirmado, revisão e publicação aprovada. Clique repetido ou retorno de rede não duplica entrega; nenhuma família recebe rascunho infantil sem a regra de audiência prevista.
5. Cada jogo pode ser iniciado, entendido por tutorial, pausado, ajustado, concluído, revisto e repetido. Alternativa ao arrasto resolve a mesma mecânica. Desativar áudio não remove instruções; movimento reduzido não remove informação.
6. Crianças e adultos conseguem localizar ajuda e saída; um teste de tarefa observa compreensão da ação sem impor taxa de sucesso inventada. Participação de crianças em pesquisa depende de preparação e autorizações próprias.
7. Completar com dicas, modo acessível ou mediação concede o mesmo marco. Repetir o mesmo recibo, mudar relógio do aparelho ou abrir duas sessões não aumenta saldo no produto futuro.
8. Nenhum erro, pausa, falta, retorno depois de meses ou saldo zerado deixa Ossi triste, remove item base, altera faixa, fecha atividade escolar ou gera lembrete culpabilizante.
9. Resultado de jogo não entra em relatório adulto como diagnóstico, nota de comportamento ou indicador negativo. Auditoria de conteúdo confere linguagem, exemplos inclusivos e alternativas válidas previstas pelo editor.
10. O jardim não permite identificar quem contribuiu mais/menos e pode ser concluído por atividade coletiva docente. A criança sem aparelho participa da celebração e tem alternativa presencial.
11. Testar fluxos completos com teclado, leitor de tela, fonte ampliada, áudio desligado e movimento reduzido nas plataformas alvo. Anotar limites reais, inclusive a alternativa ao desenho livre, sem declarar paridade automaticamente.
12. Demonstração usa apenas nomes, fotos/ilustrações e turmas fictícias, com gate/login/saldo identificados como locais. Não há publicidade, compra, link comercial ou chat público na área infantil.

## 12. Validação e decisões ainda propostas

Validar primeiro se o companheiro ajuda a reconhecer perfil e tarefa, se a criança entende quem verá seu trabalho, se os três objetivos dos jogos fazem sentido para docentes das faixas atendidas e se os ajustes permitem realizar a mesma atividade sem constrangimento. Observar a interrupção voluntária: sair deve ser fácil e emocionalmente neutro. Tempo de tela, número de moedas e frequência de retorno não serão usados como prova de aprendizagem.

Decisões tomadas neste plano: mundo 2D; código individual em dois grupos; navegação de quatro destinos; três jogos originais; economia finita por marcos; nenhuma comercialização infantil; faixa branca fixa; cooperação assíncrona sem nomes de contribuição; offline compartilhado limitado a treino; duas expansões P2. São propostas para revisão do fundador, não aprovações inferidas de capturas do concorrente.

Base consultada: [direção visual atual](../../../design/classoss/DIRECAO-ATUAL.md), [mascotes e engajamento](../../../research/classdojo/04-mascotes-engajamento.md), [proposta para o Brasil](../../../research/classdojo/05-proposta-brasil.md), [papéis e jornadas documentados](../../../research/classdojo/01-produto-papeis.md) e contexto anexado pelo usuário, tratado como material de contexto. Propostas de benchmark como pressão comercial via criança, moedas atreladas a punição ou disponibilidade presumida de SDK não foram convertidas em regras do Classoss.


## Expansão funcional posterior no mesmo dia

O inventário inicial de 40 destinos foi ampliado para **53 destinos ALU/JOG**. A criança agora escolhe quatro companheiros, aplica chapéus e acessórios, pinta três páginas e guarda obras independentes. Seis jogos têm lógica local e retomada. A especificação e os percursos atuais estão no [capítulo 06](06-mundo-infantil-funcional.md); os detalhes anteriores deste documento preservam a origem do planejamento.
