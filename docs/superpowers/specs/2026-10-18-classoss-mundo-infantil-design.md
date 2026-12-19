# Mundo infantil Classoss — expansão funcional

O fundador autorizou executar autonomamente enquanto descansa: rever lacunas das referências enviadas, priorizar o celular, escolha do bichinho, chapéus/acessórios, jogos e pintura educativos, com backend por último. Não há nova decisão bloqueadora. Continuidade: Expo/React Native, verdes/menta/creme, Ossi e kimono com faixa na cintura.

## Resultado pretendido

A criança entra em um cantinho próprio, escolhe entre Ossi e três novos companheiros originais, experimenta chapéus/acessórios, confirma a composição e vê o mesmo companheiro no início e em sua sala. Pode trocar depois sem perder criações ou progresso. Todos os itens estão disponíveis; nenhuma compra, sorteio, fome, perda por ausência ou comparação entre crianças.

As decisões de implementação abaixo são da equipe: quatro personagens, seis jogos curtos no total, três ilustrações para pintar, galeria local de criações e trajetos sugeridos para explorar. Isso concretiza o pedido sem depender de servidores, 3D ou multiplayer.

## Fluxos e telas

- ALU-008: início infantil redesenhado com companheiro escolhido e atalhos claros: brincar, pintar/criar, galeria e meu bichinho.
- ALU-023: sala/companheiro, interação de carinho e acesso ao guarda-roupa.
- ALU-024: guarda-roupa com chapéus e acessórios em camadas, prévia, confirmação/cancelamento e remoção.
- ALU-025: três temas de sala e objeto decorativo, escolha confirmada.
- ALU-026: coleção de itens disponíveis, sem cobrança.
- ALU-031: escolher companheiro; ALU-032: apelido opcional com nome padrão e confirmação.
- ALU-033: biblioteca de pintura; ALU-034: ilustração para colorir por toque, paleta, desfazer/refazer, recomeçar confirmado e guardar.
- ALU-035: galeria de criações locais; ALU-036: detalhe da criação com reabrir pintura e exclusão confirmada.
- ALU-037: como estou me sentindo; ALU-038: pausa com respiração opcional, sem diagnóstico ou pontuação.
- ALU-039: mapa pessoal de descobertas com próximos convites e progresso observado.
- ALU-040: álbum de adesivos por participação, sem bloqueio de acesso.
- JOG-001: biblioteca com seis jogos e pintura; JOG-011: memória visual; JOG-012: contar objetos; JOG-013: som inicial de palavras, sempre com instrução visual e leitura opcional.

## Aprendizagem e interação

Jogos existentes (padrões, sequência narrativa e cuidado) continuam funcionando. Novos jogos trabalham memória, contagem de 1–10 e consciência de sons iniciais com exemplos inequívocos em PT-BR. Cada jogo tem explicação, toque em vez de arrasto obrigatório, tentativa sem penalidade, pausa, resultado e recomeço. Partidas têm ID para não duplicar recompensa. A ausência de som não impede jogar; leitura em voz alta opcional depende das vozes disponíveis no aparelho e falha com alternativa de texto.

Pintura é atividade livre. Cores não são certas ou erradas. Salvar cria/atualiza uma obra com ID e preserva outras. Galeria funciona após recarga. Arte livre nunca é enviada por engano à tarefa escolar selecionada anteriormente. Um activityId só existe quando a criança começou explicitamente uma tarefa.

## Dados e arquitetura

Novo módulo `packages/core/src/child.ts`: tipos, catálogos, estado inicial, normalização de armazenamento e reducer puro. Campo `childWorld` em DemoState, ação `{type:'child', action:ChildAction}`. Dados antigos migram com valores padrão sem apagar os demais fluxos. Omissões/campos inválidos não causam tela branca. Arquivos de UI especializados sob `apps/mobile/src/child/` e `games/`; StudentScreens faz a composição.

Expo Router passa a cuidar da URL/rota mobile, com adaptador para IDs do catálogo e histórico protegido pelas confirmações já existentes. Evitar refazer papéis adultos ou backend. Bibliotecas devem ser resolvidas pelo Expo SDK 54 e manter Expo Go compatível. Navegação/guardas locais continuam demonstrativos, sem alegação de autenticação.

## Marca e assets

Três novos animais originais em estilo compatível com Ossi: capivara, coelho e onça, corpo inteiro e kimono branco. Faixa apenas no abdômen. Imagens geradas por ImageGen e salvas no projeto com prompts. Chapéus e acessórios são camadas simples posicionadas sobre a cabeça/corpo; nenhuma faixa no pescoço. Preferências de reduzir movimento devem ser respeitadas.

## Aceite e limites

Escolher qualquer um dos quatro pets, combinar/retirar acessórios, cancelar prévia sem mudar o salvo, confirmar e recarregar mantendo o resultado. Salvar e reabrir pelo menos duas pinturas sem sobrescrever; desfazer/refazer e limpar com confirmação. Completar os seis jogos, repetir sem duplicar crédito do mesmo runId, pausar/sair e recuperar o progresso salvo. Arte livre não altera estado de atividade escolar. Conteúdo e caminhos sem overflow em 360/390 px. Testes de estado/restauração/jogos, lint/tipos/builds, revisão independente e verificação da atualização no Railway.

Sem câmera, gravação, multiplayer, monetização ou backend novos. A experiência é funcional e local; teste de dispositivo físico só será afirmado se efetivamente executado. A validação pedagógica com professores/crianças continua necessária antes de piloto com dados reais.
