# Primeira entrega verificada dos frontends Classoss

Registro da primeira versão em 18/10/2026, anterior à expansão infantil. Para a versão atual de 214 telas, 4 companheiros e 6 jogos, consulte [Mundo infantil](06-mundo-infantil-funcional.md) e [Entrega da expansão](ENTREGA-MUNDO-INFANTIL.md).

18/10/2026. Escopo autorizado: planejamento integral e frontends navegáveis antes do backend, preservando a identidade verde e o Ossi com faixa na cintura.

## Abrir

- **[Painel](https://classoss-frontends-production.up.railway.app/)**
- **[Prévia mobile](https://classoss-frontends-production.up.railway.app/mobile/)**
- **[Guia de execução local e Expo Go](../../../README.md)**
- **[Plano mestre](00-plano-mestre.md)**
- **[Catálogo completo](catalogos/todas-as-telas.csv)**

Os dois aplicativos usam somente pessoas e escola fictícias. Os links públicos são demonstrações, inclusive no ambiente chamado `production` no Railway.

## Resultado

| Entrega | Situação e evidência |
| --- | --- |
| Planejamento de produto | Plano mestre e cinco capítulos: acesso/família/pagamentos; professor/escola; aluno/Ossi/jogos; arquitetura; segurança/operação |
| Inventário | 201 IDs únicos, 15 campos por tela, quatro catálogos de origem, CSV agregado e JSON compartilhado |
| Papéis | Família, professor, aluno, gestão escolar e administração da plataforma; funções delegadas e capacidades de produção especificadas nos capítulos |
| Painel | Vite + TypeScript + React + shadcn/ui oficial + Tailwind CSS, navegação, busca de telas, dashboards, tabelas, formulários e diálogos |
| Mobile | React Native + Expo SDK 54, navegação própria, componentes nativos, AsyncStorage demonstrativo e exportação Expo Web |
| Fluxos | Cadastro, recuperação, convites, troca de contexto, chamada, reconhecimento positivo, atividades, portfólio, conversa, agenda, rotina, privacidade e financeiro demonstrativos |
| Jogos | Pontes de Padrões, Mochila de Histórias e Trilha do Cuidado, com tutorial, três rodadas, escolhas, dicas, repetição, pausa, resultado, revisão e nova partida |
| Estúdio infantil | Desenho livre, cores, formas, desfazer, texto, prévia, envio fictício e saída com guardar/descartar/continuar |
| Identidade | Verdes/menta/creme; Ossi de corpo inteiro com kimono e faixa na cintura; ícone de cabeça sem roupa no pescoço |
| Publicação | Um serviço Railway com Caddy, `/` e `/mobile/`, deployment `SUCCESS`, healthcheck e assets conferidos |

As telas secundárias reaproveitam composições de lista, detalhe e formulário. O catálogo é um inventário de produto e critérios futuros; a entrega não declara 201 layouts exclusivos ou todas as combinações de estados testadas.

## Verificações finais

| Comando ou ensaio | Resultado |
| --- | --- |
| `npm run catalog` | 201 telas, sem IDs duplicados, campos validados; 153 P0, 45 P1, 3 P2 |
| `npm test` | **47 testes passaram**, cinco arquivos |
| `npm run typecheck` | Passou nos dois aplicativos |
| `npm run build` | Passou; bundle principal 678 kB, aproximadamente 201 kB gzip |
| `npm run build:mobile:web` | Passou; bundle Expo Web aproximadamente 847 kB |
| `npm run lint -w @classoss/web` | Exit 0, dez avisos de hooks/efeitos/Fast Refresh, nenhum erro |
| `expo install --check` | Dependências compatíveis com o SDK configurado |
| Varredura independente | **201/201 destinos em cada frontend** abriram em Chromium, viewport 390 × 844, sem erro de execução ou tela ausente; painel sem overflow horizontal |
| Rotinas e regressões | Chamada/undo, atividade e prazo, destinatário e criança, mensagens longas e recarga, recuperação, recusa de evento, rascunhos, pagamento contextual e restauração de estado corrompido retestados |
| Jogos locais | Três jogos concluídos em cada interface; revisão/recarga não duplicaram recompensa da mesma partida |
| Publicação | Deployment Railway `cd1d5d47-baba-4875-9ed0-5b70983d8c73` em `SUCCESS` |
| HTTP público | `/health`, `/`, `/mobile/`, bundles JS, CSS, favicon e mascotes retornaram 200 com tipos de conteúdo corretos |
| Navegador público | Painel e mobile renderizaram; primeira rodada de Pontes de Padrões respondeu corretamente em ambos; bundle de jogo do painel carregou; nenhum erro de console observado |

A [revisão independente](REVISAO-INDEPENDENTE.md) registra 46 testes na rodada anterior. O teste adicional de persistência da conversa com a secretaria elevou a última rodada a 47. O [reteste final mobile](capturas/mobile-reteste-final.md) registra oito grupos aprovados, com secretaria e professora mantendo históricos distintos após recarga.

A conferência de HTTP está em [deployment/http-verification.json](../../../deployment/http-verification.json). O guia de build, atualização e recuperação está no [runbook](../../../deployment/README.md). Os builds locais finais geraram os mesmos nomes de bundles que foram servidos pelo Railway.

## Evidências visuais

![Painel publicado no Railway](capturas/painel-railway.png)

- [Cadastro mobile em 390 px](capturas/mobile-acc-004-390.png)
- [Família em 390 px](capturas/mobile-fam-001-390.png)
- [Professor em 390 px](capturas/mobile-pro-001-390.png)
- [Aluno em 390 px](capturas/mobile-alu-008-390.png)
- [Início mobile publicado](capturas/mobile-railway-inicio.png)
- [Resposta do jogo mobile publicado](capturas/jogo-mobile-railway.png)
- [Saída do editor com rascunho](capturas/mobile-draft-guard-390.png)

## Limites e próxima etapa técnica

- **Backend adiado conforme solicitado.** Autenticação, autorização, vínculo real com criança/escola, recuperação e segundo fator precisam de implementação no servidor. Troca de papel e confirmação adulta atuais organizam somente a demonstração.
- Mensagens, leitura, convites, assinaturas, faturas, consentimentos e eventos alteram apenas o estado fictício local. Não há envio, cobrança, webhook, trilha imutável, sincronização entre dispositivos ou proteção de dados reais comprovados.
- Foto, áudio, push e upload precisam de integrações posteriores. O aluno dispõe de alternativas funcionais de texto e desenho; os recursos indisponíveis estão identificados.
- A validação foi feita em navegador/Expo Web e por build. **Não houve ensaio em aparelho físico com Expo Go**, nem publicação em App Store/Google Play. O cliente instalado deverá aceitar SDK 54.
- Auditoria npm: 36 alertas, sendo 13 moderados, 23 altos e nenhum crítico. Predominam dependências do ecossistema Expo/Metro/ferramentas; precisam de revisão coordenada antes de produção. Não foi forçado upgrade incompatível com o SDK.
- O bundle web merece divisão adicional e as imagens podem ser otimizadas após medir uso. Não há medição de desempenho em aparelhos modestos ou auditoria completa com leitores de tela.
- Preços, contrato comercial, fornecedores, base legal, retenções e operação com dados reais continuam como decisões de piloto registradas no planejamento. Os números demonstrativos não aprovam uma tabela comercial.
- O domínio personalizado `classoss.app` não foi configurado. Esta entrega usa o domínio Railway gerado e não contratou planos pagos adicionais.

O planejamento está pronto para orientar a etapa do backend. O protótipo entregue permite revisar as jornadas, linguagem, marca, jogos e interações com dados fictícios sem depender dessa etapa.
