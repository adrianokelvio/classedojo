# Mundo infantil: brincar, criar e ser do próprio jeito

Expansão de 18/10/2026, solicitada depois da primeira entrega. O foco é o aplicativo de celular, com backend posterior. A [auditoria das lacunas](auditoria-infantil-2026-10-18.md) diferencia o que as referências do concorrente mostram das ideias originais desenvolvidas para o Classoss.

## Começar a revisão

- [Meu dia no aplicativo](https://classoss-frontends-production.up.railway.app/mobile/ALU-008)
- [Escolher meu bichinho](https://classoss-frontends-production.up.railway.app/mobile/ALU-031)
- [Guarda-roupa](https://classoss-frontends-production.up.railway.app/mobile/ALU-024)
- [Biblioteca de brincadeiras](https://classoss-frontends-production.up.railway.app/mobile/JOG-001)
- [Ateliê de pintura](https://classoss-frontends-production.up.railway.app/mobile/ALU-033)
- [Galeria local](https://classoss-frontends-production.up.railway.app/mobile/ALU-035)

Os links acima são os destinos da atualização. O resultado da publicação e a verificação de cada versão ficam em [entrega verificada](ENTREGA-VERIFICADA.md) e no [registro Railway](../../../deployment/railway-project.json).

## O percurso da criança

```mermaid
flowchart TD
  A[Meu dia] --> B[Escolher um bichinho]
  B --> C[Nome opcional e confirmação]
  C --> D[Meu cantinho]
  D --> E[Chapéus e acessórios]
  E --> F[Experimentar, confirmar ou cancelar]
  F --> D
  A --> G[Seis brincadeiras educativas]
  G --> H[Tutorial e instrução opcional em voz alta]
  H --> I[Experimentar, pedir dica, pausar ou retomar]
  I --> J[Descoberta e nova brincadeira]
  A --> K[Pintar ou desenhar livre]
  K --> L[Guardar na minha galeria]
  L --> M[Rever, editar pintura ou organizar]
  A --> N[Como me sinto e pausa]
  J --> O[Mapa e álbum pessoal]
  L --> O
```

As atividades da professora têm entrada própria. Uma criação livre não envia a tarefa escolar escolhida anteriormente. O conteúdo escolar tem vínculo explícito com a atividade e o envio continua demonstrativo.

## Companheiros e guarda-roupa

| Companheiro | Aparência | Papel na experiência |
| --- | --- | --- |
| Ossi | Personagem verde original | Continuidade da marca e companhia curiosa |
| Capi | Capivara em tons caramelo | Um novo jeito de se reconhecer no cantinho |
| Lumi | Coelho verde suave | Outro companheiro disponível desde o começo |
| Tuca | Onça em tons de mel | Um companheiro com silhueta e detalhes próprios |

Os quatro usam kimono branco e faixa na cintura. Os nomes são padrões; a criança pode usar um apelido de até 24 caracteres e mudá-lo depois. A escolha não determina personalidade, habilidade ou desempenho.

Há quatro chapéus visíveis — explorador, folhinha, flores e gorrinho — mais a opção sem chapéu. Os três acessórios são estrela de tecido, bolsa de ideias e flor de tecido, além de nenhum acessório. São **80 combinações de espécie, chapéu e acessório**, todas disponíveis, sem moedas exigidas, sorteio ou assinatura. Os detalhes são camadas de interface sobre a ilustração; a faixa nunca vira um item no pescoço.

O guarda-roupa mostra uma prévia. Confirmar aplica a composição; cancelar conserva a anterior. Ao sair com alterações, a criança pode continuar, confirmar ou cancelar a prévia. Trocar de espécie conserva galeria e partidas. O cantinho também permite três temas e três objetos decorativos, com prévia confirmada.

Os assets foram criados com **ImageGen integrado** a partir do estilo visual próprio do Ossi. Arquivos finais: `apps/mobile/assets/pets/` e `design/classoss/assets/pets/`. Os [prompts e referência](../../../design/classoss/assets/pets/prompts.json) e o [refinamento da capivara](../../../design/classoss/assets/pets/capybara-v2-prompt.txt) estão preservados. Ossi continua sendo o guia da marca mesmo quando outro bichinho é escolhido.

## As seis brincadeiras

| Jogo | Convite educativo | Como funciona |
| --- | --- | --- |
| Pontes de Padrões | Observar repetições e completar sequências | Três descobertas com formas e ritmos, dica e nova tentativa |
| Mochila de Histórias | Ordenar acontecimentos e construir sentido | Três histórias em cartões, escolha por toque e revisão |
| Trilha do Cuidado | Pensar em cooperação e necessidades do cotidiano | Três situações com respostas acolhedoras e alguns caminhos alternativos válidos |
| Pares do jardim | Exercitar memória visual e atenção | Quatro ou seis pares; cartas diferentes podem ser observadas antes de tentar novamente |
| Cestinha de números | Relacionar contagem e quantidade | Cinco rodadas por nível; a criança pode marcar os objetos já contados; quantidades de 1 a 10 |
| O começo das palavras | Perceber sons iniciais em palavras simples | Três ou cinco rodadas; palavra, figura e escolhas visíveis; leitura em voz alta opcional |

Cada jogo oferece tutorial, tentativas sem redução de acesso ou crédito, pausa, saída confirmada quando há partida em andamento, resultado e nova partida. Os novos jogos têm dois percursos: um mais curto e outro com novas possibilidades. A diferença muda o conteúdo; não classifica a criança como melhor ou pior.

Partidas interrompidas ficam como snapshots locais. Ao voltar, é possível continuar ou começar outra. Resultado concluído não é restaurado como uma nova conclusão. O `runId` evita duplicar o registro e o crédito ao reabrir ou repetir um callback. Isso é integridade do protótipo; validação confiável no servidor permanece futura.

O áudio só começa quando solicitado. Se o aparelho não tiver voz disponível ou estiver sem som, figuras e texto permitem continuar. Não há contagem regressiva, ranking de colegas ou sequência diária que possa ser perdida. O conteúdo é um convite educativo; não é diagnóstico, nota ou promessa de eficácia pedagógica.

## Ateliê e galeria

Três ilustrações originais para preencher por toque: jardim, foguete e borboleta. A paleta tem cores nomeadas; a criança escolhe a cor e a região. Há botões equivalentes para selecionar partes sem depender de precisão no desenho, desfazer, refazer, apagar regiões, recomeçar com confirmação e guardar com título.

O desenho livre usa traços vetoriais, seis cores e borracha, três espessuras, desfazer/refazer e uma forma por toque como alternativa ao gesto. Até 64 traços são serializados com limite de tamanho. O editor avisa antes de sair com mudanças e permite guardar um rascunho. Texto também pode virar uma criação local.

A galeria guarda obras independentes com ID, título, formato, conteúdo, data e `activityId` opcional. Salvar uma segunda obra não substitui a primeira. Reabrir uma pintura para editar atualiza o mesmo ID. Excluir exige confirmação e afeta apenas a obra selecionada. Ao alcançar 60 obras, o app não apaga as antigas para abrir espaço: explica o limite e permite organizar a galeria. Não existe upload nesta etapa.

## Cuidado e caminho pessoal

“Como estou me sentindo” apresenta feliz, curioso, tranquilo, triste, cansado e chateado. A escolha recebe acolhimento. Não gera nota, diagnóstico, alerta a terceiros ou perda de pontos. O registro permanece no aparelho nesta demonstração.

A pausa é opcional e guiada por toque: respirar suavemente, soltar o ar e descansar no próprio ritmo. Sem retenção obrigatória de ar, cronômetro ou requisito para voltar a brincar. O mapa e os adesivos mostram participação observada no estado local — escolher um companheiro, brincar, criar e perceber sentimentos — mantendo todos os convites abertos.

## Arquitetura e persistência

- `packages/core/src/child.ts`: catálogo de companheiros/itens, normalização robusta e reducer do mundo infantil.
- `learning.ts`: memória, contagem e sons iniciais, níveis e snapshots validados.
- `coloring.ts`: ilustrações, regiões, paleta, undo/redo e formato de pintura.
- `games.ts`: jogos anteriores e restauração de partidas inacabadas.
- `apps/mobile/src/child/`: visual do personagem em camadas, guarda-roupa, sala, pintura, galeria e cuidado.
- `apps/mobile/src/games/`: interfaces dos seis jogos.
- `apps/mobile/src/app/`: rotas Expo Router; estado compartilhado permanece no layout e conteúdos sem foco são desmontados.

`DemoState.childWorld` integra o novo domínio. Um estado anterior sem esse campo recebe padrões sem perder conversas, atividades ou preferências válidas. Campos infantis inválidos são normalizados separadamente. No celular, o estado usa AsyncStorage; a prévia web usa o armazenamento do navegador por meio da mesma camada. Não há sincronização entre aparelhos nem compartilhamento automático entre painel e aplicativo.

O Expo Router preserva links antigos com hash e oferece destinos por caminho, incluindo `/mobile/ALU-008` na publicação. A base `/mobile` é usada na exportação; o Metro de desenvolvimento atende rotas diretamente em `/ALU-008`. O [guia oficial do Expo Router](https://docs.expo.dev/router/introduction/) e as fontes versionadas do [SVG SDK54](https://github.com/expo/expo/blob/sdk-54/docs/pages/versions/v54.0.0/sdk/svg.mdx) e [Speech SDK54](https://github.com/expo/expo/blob/sdk-54/docs/pages/versions/v54.0.0/sdk/speech.mdx) orientaram a integração.

## Inventário atualizado e validação

O catálogo atual tem **214 telas: 40 ALU e 13 JOG**, além das outras áreas preservadas. Foram acrescentados dez destinos infantis e três jogos. As telas novas estão especificadas no [CSV infantil](catalogos/aluno-jogos.csv); o [CSV completo](catalogos/todas-as-telas.csv) e JSON compartilhado foram regenerados.

Os ensaios de aceitação cobrem quatro bichinhos, todos os chapéus, prévia/cancelamento/confirmação, recarga, temas/objetos, duas pinturas independentes, edição por ID, galeria cheia, jogos nos dois níveis, erro/dica/pausa/retomada e navegação protegida no voltar. A [revisão independente](revisao-mundo-infantil.md) e as [evidências](capturas/mundo-infantil/) registram resultados e limitações.

Ainda não foi validado em aparelho físico nesta tarefa. Nenhuma dessas verificações substitui teste com crianças e professores, acessibilidade completa, autorização no backend ou piloto com dados reais. O app publicado é uma demonstração funcional local; a próxima etapa técnica continua sendo o backend.
