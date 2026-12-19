# Revisão independente — mundo infantil

Data: 18/10/2026. Escopo: protótipo local mobile, domínio infantil e integração com Expo Router. Revisão de fontes e testes; interações em Chrome por Cua no Expo Web. Nenhuma fonte de aplicação foi alterada pelo revisor.

## Resultado

Não restou defeito bloqueante confirmado nas jornadas examinadas após as correções abaixo. A expansão oferece a base funcional prevista: quatro companheiros, personalização com confirmação, três pinturas por regiões, galeria de obras identificadas e seis jogos. Isto não constitui validação em aparelho físico, autenticação de adulto, integração escolar real ou certificação de acessibilidade.

O catálogo contém **214 IDs**, incluindo ALU-031 a ALU-040 e JOG-011 a JOG-013. A varredura abriu os 214 destinos em viewport de 390 × 844: URL correspondente ao ID, conteúdo renderizado, sem overlay de falha e sem rolagem horizontal pelos critérios DOM medidos. Esse número é a contagem do catálogo; diferentes IDs podem compartilhar componentes, modelos e estados de uma mesma jornada.

## Defeitos encontrados e retestados

| Prioridade | Falha reproduzida antes da correção | Correção e evidência posterior |
| --- | --- | --- |
| P2 | A partir de 2.001 conclusões, `completedRuns` excedia o limite aceito no restore. A recarga podia voltar todo o estado ao exemplo inicial, perdendo XP, companheiro e galeria. | Recibos de conclusão agora limitados a 5.000; restore aceita históricos legados maiores. Reteste independente com 5.001 conclusões preservou XP 25.245, Capi e obra nos formatos web/mobile, com 5.000 recibos. |
| P2 | A imagem demonstrativa salva pelo estúdio tinha oito cores hex fora da paleta atual. O leitor de pintura descartava todas; a galeria mostrava o jardim vazio. | O leitor conserva hex seguros de obras anteriores. Reteste de domínio conservou as oito regiões. Cua confirmou os oito fills originais na obra já guardada e a alteração posterior do céu após nova recarga. |
| P2 | O texto livre anterior reaparecia automaticamente ao começar uma tarefa escolar diferente, ficando disponível para envio sem escolha explícita de reutilização. | Desenho, texto, rascunho, formato e ID agora usam contexto livre/atividade. Cua: guardar A livre → guardar B da semente → recarregar → reabrir livre mostrou A → reabrir semente mostrou B. Migração de cinco campos legados foi idempotente após dois restores nos dois formatos. |
| P2 | ALU-029 prometia ampliar os textos da área infantil, mas a pintura e os dois motores de jogos ignoravam a preferência. | Contexto compartilhado aplica a preferência uma vez. Em 390px, título de ALU-033 mudou de 29 para 34,22px; JOG-011 mediu 34,22px e JOG-002, 35,4px. Nenhum desses destinos ganhou rolagem horizontal. |
| P3 | Formulários genéricos com erro vazio emitiam `Unexpected text node` no console: `error && …` passava uma string vazia para uma View. ADM-001 reproduziu o aviso. | `Field` passou a usar condição booleana. Duas recargas de ADM-001 no bundle corrigido não acrescentaram aviso; o histórico de console ainda contém registros anteriores à correção. |

As correções foram implementadas pelo responsável principal. Os testes acima são retestes independentes, adicionais às regressões dos implementadores.

## Jornadas e contratos examinados

- **Criação livre e escola:** texto livre foi guardado como criação livre sem mudar a tarefa da semente de “Posso começar”. O envio simulado depende de uma atividade explicitamente selecionada. Obras guardadas mantêm seu snapshot; começar outra criação não apaga a galeria.
- **Edição de pintura:** abrir obra existente → mudar céu → Voltar do navegador exibiu a guarda e conservou a URL do editor → continuar → atualizar → recarregar preservou a nova cor e manteve duas obras, sem duplicar a obra editada.
- **Rascunhos:** Voltar do navegador e troca de aba exibiram continuar/guardar/descartar. A navegação aguardou a decisão. A separação livre/atividade foi verificada após recarga, além da migração pura.
- **Retomada nova:** Cestinha de números, rodada 1/5, objeto contado e resposta diferente → guardar e sair → recarregar → continuar restaurou a rodada, a marcação e o feedback de nova tentativa.
- **Jogos e recompensa:** revisão das transições e recibos idempotentes; subrevisão independente percorreu 36.000 transições válidas dos três jogos novos nos dois níveis. Snapshots incompletos restauraram o mesmo estado; resultados completos não foram tratados como partidas retomáveis. Não foi encontrada duplicação de recompensa no fluxo normal inspecionado.
- **Companheiro:** revisão de normalização, troca de espécie, prévia/confirmar/cancelar, guarda de saída e preservação de criações. A matriz de quatro pets × cinco chapéus e demais combinações de UI já havia sido executada pelo implementador; não foi repetida integralmente nesta revisão.
- **Criança/adulto:** histórico real FAM-001 → explorador → ALU-008 → Voltar do navegador mostrou a passagem com adulto. Cancelar manteve ALU-008; repetir e confirmar retornou a FAM-001 sem loop observado. Essa passagem é organização da demonstração, não controle real de identidade.
- **Router:** leitura de interpretação de links antigos, caminhos `/mobile`, deep links e destino de remoção da pilha. Os testes puros de rotas passaram. O smoke independente usou o servidor de desenvolvimento sem prefixo; a hospedagem/exportação final sob `/mobile` foi verificada pelo responsável de Router.

## Verificações executadas

| Verificação | Resultado |
| --- | --- |
| `npm test` | 12 arquivos, 94 testes passaram. |
| `npm run typecheck` | Mobile e web passaram. |
| `npm exec -w @classoss/mobile -- expo export --platform web --output-dir /tmp/classoss-mobile-independent-review` | Exportação passou; bundle de 750 módulos, base `/mobile`, saída temporária separada do `dist` de implantação. |
| Cua, 214 destinos conhecidos do catálogo em 390 × 844 | 214 IDs únicos, todos com conteúdo e URL correspondentes; nenhum overflow horizontal nos critérios medidos. A preferência de texto ampliado permaneceu ligada nas rotas infantis. |
| Retestes puros independentes de histórico, cores e migração | Passaram nos formatos web/mobile; executados em memória, sem alterar fontes. |

## Limitações e pendência não bloqueante

**P3 — orçamento global de armazenamento:** o domínio aceita até 60 obras com payload individual de até 60.000 caracteres, mas o restore global recusa JSON acima de 4.000.000. Um estado construído em memória com 60 textos de 60.000 caracteres contendo muitas quebras de linha gera JSON acima de 5,4 milhões de caracteres e volta ao exemplo inicial. Os controles atuais de UI limitam texto a 1.500 caracteres e desenho serializado a cerca de 9.000, sem jornada equivalente para produzir essa construção. Antes de permitir importação, anexos ou payloads maiores, convém alinhar o orçamento global com os limites de domínio e recuperar parcialmente os domínios válidos em vez de reiniciar tudo.

Os desenhos livres têm limite explícito de 64 traços e simplificam pontos para serialização local. Não foi demonstrada perda visual indevida nesta revisão. Pintura tem limite de 60 obras e não remove automaticamente obras antigas para abrir espaço.

Ficaram fora desta rodada: execução física em iOS/Android/Expo Go, desempenho e memória em aparelhos modestos, leitores de tela nativos, motor de fala de cada aparelho, permissões reais, perda de rede/sincronização real, backend, autenticação, cobrança e conformidade legal. O smoke de rotas não percorre todos os modais nem todas as combinações de estado.

Não há pergunta de decisão indispensável ao usuário para concluir a base funcional revisada. As próximas decisões de backend e validação em dispositivos pertencem à etapa posterior planejada.
