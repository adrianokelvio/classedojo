# Auditoria da experiência infantil mobile

18/10/2026. Retrato do aplicativo **antes da implementação da nova expansão infantil desta rodada**. Auditoria de leitura do código e exploração no Expo Web em 390 × 844. Nenhum código, dependência ou ativo foi alterado por esta auditoria. Comparação com o planejamento infantil, o catálogo local de 147 capturas ClassDojo e imagens originais fornecidas. O pedido novo amplia a etapa anterior de protótipo navegável: abrir um ID não significa que pintura, bichinhos ou personalização estejam implementados.

## O que funciona hoje

As rotas `ALU-*` e a biblioteca `JOG-001` já passam por `StudentScreen`; as partidas usam `GameScreen`. Portanto, as lacunas abaixo são de comportamento, conteúdo e modelo local, não apenas de trocar o `GenericScreen` por uma composição visual.

- Três minijogos locais com três rodadas cada: Pontes de Padrões, Mochila de Histórias e Trilha do Cuidado. Têm tutorial, escolha/ordenação, dica, tentativa, pausa, resultado e nova partida.
- Desenho com seis cores, três espessuras, traço livre, desfazer, inserir círculo e limpar. Texto curto, prévia e envio de demonstração também funcionam.
- Rascunhos de texto/desenho com continuar, guardar e descartar ao sair. Preferências locais de texto/contraste e passagem adulta identificada como simulação.
- O cantinho aceita três cores de fundo e um enfeite entre folha, flor ou caderno. Isso altera o cenário; não altera o personagem.

## Lacunas prioritárias comprovadas

| Prioridade | Lacuna e evidência | Entrega necessária |
|---|---|---|
| **P0 — base para criar** | Arte livre é tratada como tarefa escolar. Em `StudentScreens.tsx`, o contexto cai em `ALU-ACTIVITY || 'semente'`; “Criar por minha conta” não inicia um trabalho independente. Teste: texto livre → enviar gravou `{activityId:'semente',format:'text'}` e mudou a tarefa semente para `submitted`. | Criar documento local com ID próprio e `activityId` opcional. Distinguir **Guardar na minha galeria** de **Enviar atividade ao professor**. Arte livre não altera tarefa escolar. |
| **P0 — galeria real** | Desenho, texto, formato e prévia usam chaves globais únicas. `ALU-018` mostra a produção mais recente e um cartão ilustrativo; ambos abrem o mesmo `ALU-019`. Não existe coleção selecionável de obras, duplicação ou histórico por criação. | Galeria com várias obras locais, miniatura, título, data, tipo, editar/duplicar/excluir e confirmação. Cada cartão abre seu próprio documento; rascunho de A não substitui B. |
| **P1 — pedido de bichinhos e chapéus** | `Ossi` é uma imagem fixa em `ui.tsx`. `ALU-024` e `ALU-026` compartilham a mesma lista folha/flor/caderno; `ALU-025` só muda o fundo. Não há catálogo de bichinhos, chapéus, camadas, equipar/retirar ou prévia do personagem personalizado. | Seletor de companheiro e editor de aparência com prévia imediata, categorias, guardar/cancelar/retirar e persistência. O que foi escolhido deve aparecer na home e no cantinho, sem depender de um emoji solto ao lado. |
| **P1 — pintura com ferramentas** | A UI oferece somente Fino/Médio/Grosso, Desfazer, Colocar forma (círculo), Ver meu trabalho e Limpar. Não há refazer, borracha, preenchimento, páginas para colorir, carimbos ou transformação de objetos. O código limita a 32 traços. | Dois modos claros: folha livre e livro de colorir. Primeiro conjunto: pincel/borracha, desfazer/refazer, paleta, preenchimento de regiões do desenho para colorir, formas/carimbos e guardar na galeria. Definir limite por documento e mensagem antes de atingi-lo. |
| **P1 — jogos com continuidade** | Os nove desafios são fixos em `games.ts`. `GameSession` mantém a partida em memória. Teste: sair na descoberta 2 de Pontes e reabrir voltou ao tutorial. A tela explica essa limitação. Não há escolher fase, continuar partida ou novos conjuntos de conteúdo. | Biblioteca por jogo/fase; checkpoints locais; continuar/recomeçar; fases com conteúdo variado; revisão de resultado e conclusão registrada por fase. Reaproveitar os três motores e acrescentar um jogo de memória é um recorte menor que construir vários motores novos. |
| **P1 — autonomia e coerência infantil** | Instruções e histórias dependem de texto; câmera e voz são alternativas demonstrativas explicitamente desligadas. Preferências de `ALU-029` pertencem ao `StudentScreen`; jogos mantêm ajuste próprio “Mais espaço”, não compartilhado. Marcos de `ALU-021` são fixos e ilustrativos. | Instruções visuais curtas e áudio opcional realmente reproduzível; preferências compartilhadas entre ferramentas e jogos; conquistas derivadas das ações locais. Recursos que continuarem sem implementação devem permanecer identificados como prévia, sem botão que promete capturar/gravar. |

Os P0 acima são dependências da expansão: sem documento de criação e seleção por ID, adicionar pintura/carimbos apenas amplia o conteúdo que pode ser sobrescrito ou enviado no contexto errado.

## Proposta enxuta de quatro jornadas

1. **Meu companheiro:** Meu cantinho → escolher bichinho → prévia → confirmar → personalizar chapéu/cor/acessório → guardar → voltar à home com a mesma aparência. Trocar uma opção não apaga as demais; cancelar restaura a aparência anterior; retirar volta ao básico. Sugestão inicial de conteúdo original: três bichinhos e seis chapéus. São quantidades propostas, não capacidades existentes.
2. **Meu ateliê:** Criar → folha livre ou desenho para colorir → ferramentas → prévia → nome opcional → guardar → galeria → reabrir/editar/duplicar. Começar com três páginas autorais para colorir. A rota de atividade escolar usa o mesmo editor com `activityId` explícito e ação separada de envio.
3. **Minhas brincadeiras:** Brincar → escolher jogo e fase → tutorial curto → jogar → pausar/continuar → resultado → escolher nova fase ou sair. Reabrir oferece a partida local em curso; recomeçar pede confirmação. Sugerem-se novos pacotes para os três jogos atuais e memória de pares como quarto motor.
4. **Meu caminho:** ver obras guardadas, fases exploradas e aparência escolhida → abrir o item correspondente → voltar ao mesmo contexto. Conquistas acompanham ações observadas; o rascunho e o progresso permanecem após fechar/reabrir o app.

**Direção visual proposta para o builder:** manter Ossi como guia da marca e oferecer um bichinho pessoal personalizável. Caso a intenção seja vestir o próprio Ossi, o mesmo editor funciona com outro catálogo de arte; fixar essa escolha antes de produzir os ativos. Preservar o kimono aprovado e a faixa na cintura quando Ossi estiver presente. A referência de chapéus não exige copiar seus personagens, ícones, roupas ou cenário.

## O que o material do concorrente demonstra

| Captura do catálogo local | Evidência visível | Implicação útil para Classoss |
|---|---|---|
| **117 — `classdojo_244541.jpg`** | Personagem/ovo ocupa o centro da home; há entrada de personalização e cartão de jogo com ▶. | Companheiro e brincar precisam de entradas visuais reconhecíveis. |
| **119/120 — `classdojo_244544.jpg` / `244546.jpg`** | Primeiro contato com ovo e tela explícita de apresentação do personagem. | Uma escolha inicial pode terminar com apresentação e próximo passo claro. As imagens não comprovam animação, som ou número de toques. |
| **122 — `classdojo_244549.jpg`** | Prévia grande do personagem, fileira de chapéus, categorias por ícones e ✓. | Prévia e escolha na mesma tela; separar categorias e confirmação. A imagem não comprova compra, bloqueio ou persistência. |
| **126/127 — `classdojo_244553.jpg` / `244554.jpg`** | Categorias de corpo e cor. | Personalizar aparência é uma função distinta de desenhar/pintar. |
| **132/133/135/136 — `244559.jpg` / `244560.jpg` / `244562.jpg` / `244563.jpg`** | Entrada PLAY, mundo com controle, confirmação de saída e mapa com retorno. | Entrada, controle, pausa/saída e retorno pertencem à jornada; não basta uma tela de apresentação. As capturas não comprovam regras, vitória ou progresso de minijogos. |

Não foi localizada uma jornada de pintura/desenho livre nem um seletor de pets entre as 147 capturas catalogadas. O texto local de mascotes cita pets como camada adicional, mas isso não substitui evidência visual de um seletor. Bichinhos e pintura no Classoss são direções próprias do pedido atual.

## Contratos locais mínimos antes de expandir a UI

- **Perfil infantil fictício:** ID, companheiro escolhido, aparência por categoria, cenário e preferências. Nada de guardar cada escolha em uma chave global sem identificar o perfil.
- **Criação:** ID, perfil, tipo, `activityId` opcional, documento editável, miniatura, título, datas e estado de rascunho/guardado/envio demonstrativo.
- **Partida:** jogo, fase, conjunto/seed, checkpoint, escolhas e resultado. Salvar em adaptador local versionado; backend fica para depois.
- **Catálogo cosmético:** ID do item, categoria, compatibilidade e ativo original. Para esta rodada, itens disponíveis sem compra real simplificam a experiência. Se sementes forem usadas para desbloquear, tratar saldo e crédito por marco: a implementação atual só impede repetição do mesmo `runId`, permitindo créditos em novas partidas do mesmo conteúdo.

## Critérios para chamar a próxima etapa de funcional

- Fechar/reabrir mantém companheiro, chapéu, cenário, três obras distintas e partida pausada.
- Guardar/cancelar/retirar têm efeitos diferentes e verificáveis. A aparência aplicada reaparece nas superfícies previstas.
- Duas obras não se sobrescrevem; arte livre não muda atividade escolar; editar obra A continua abrindo A.
- Desfazer/refazer e borracha funcionam sobre o documento; pintura por região não troca a cor de outra região; salvar não remove ferramentas ou qualidade inesperadamente.
- Cada jogo permite completar, errar, tentar, pausar, continuar, reiniciar e sair. Reabrir checkpoint e repetir resultado não duplicam a conclusão local.
- Instruções, áudio opcional e preferências correspondem a comportamento real. Recursos simulados continuam rotulados; não alegar câmera, gravação, upload, sincronização ou proteção de produção sem implementação.
- Verificar os percursos em Expo Go num aparelho físico além do Expo Web. Esta auditoria não executou a nova expansão e não comprova acesso real, sincronização ou autorização.

## Fontes e evidências

- Código: `apps/mobile/src/StudentScreens.tsx` (desenho e guard de rascunho; criação em 218–269; companheiro em 286–296), `apps/mobile/src/games/GameScreen.tsx`, `packages/core/src/games.ts`, `packages/core/src/contracts.ts`, `apps/mobile/src/ui.tsx`.
- Planejamento: `docs/classoss/planejamento/03-aluno-mascotes-e-jogos.md`, especialmente o editor, canto, inventário e modais. Parte das ferramentas e estados descritos ali ainda é especificação.
- Referência: `research/classdojo/screenshots/catalog-completo.csv`, `research/classdojo/04-mascotes-engajamento.md` e originais em `/Users/kelviorocha/Downloads/classdojo-a216a2b615f84a558869dc33ad63348c/`. Onze imagens relevantes foram inspecionadas; não houve pesquisa externa.
- Ensaios de UI desta auditoria: arte livre vinculada à semente; lista real de ferramentas; opções de detalhe do companheiro; sair/reabrir jogo na segunda rodada. Apenas dados fictícios, sem upload ou envio externo.
