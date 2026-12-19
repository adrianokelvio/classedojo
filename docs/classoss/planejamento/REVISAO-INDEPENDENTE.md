# Revisão independente dos frontends Classoss

18/10/2026. Revisão de código, catálogo, planejamento e execução em Chromium. Escopo: protótipo navegável com dados fictícios; backend, autorização, identidade, pagamentos e fornecedores reais continuam fora desta entrega.

**Parecer final: favorável para a demonstração verificada, nota 8,5/10 neste escopo.** Todos os defeitos concretos desta revisão foram corrigidos e retestados. A rodada final abriu os 201 IDs em cada aplicativo, sem erro de execução ou destino ausente; 46 testes, typecheck e os dois builds passaram. O inventário de produto está completo para continuar o trabalho; a execução continua sendo um protótipo, com telas secundárias reutilizando templates.

## Conclusão de escopo

O catálogo contém **201 IDs únicos**, com 15 colunas por item. O CSV agregado, a união dos quatro catálogos e o JSON de `packages/core` têm os mesmos IDs e conteúdo. Não foram encontradas referências a IDs inexistentes nas saídas do catálogo ou nos arquivos TSX dos aplicativos.

| Prefixo | Quantidade |
|---|---:|
| ACC | 18 |
| ADM | 27 |
| ALU | 30 |
| ESC | 32 |
| FAM | 24 |
| JOG | 10 |
| PAG | 14 |
| PRO | 31 |
| SEG | 15 |
| **Total do catálogo** | **201** |

Prioridades: 153 P0, 45 P1, 3 P2. Estas são contagens do inventário de produto. Componentes de lista, formulário, detalhe e estados são reutilizados; a contagem não representa 201 layouts originais nem certifica todos os critérios futuros de cada tela.

## Achados enviados à implementação

| Impacto no protótipo | Achado reproduzido | Evidência e critério de correção | Situação |
|---|---|---|---|
| Alto | A âncora “Ir para conteúdo” saía do contexto infantil web sem confirmação. | Em `ALU-008`, focar a âncora e pressionar Enter mudava o hash para `#main-content`, mostrava Gestão escolar e liberava o seletor adulto. O hash inválido era aceito fora do guard. A correção deve manter o contexto infantil tanto na âncora quanto em hash malformado. | **Corrigido e retestado**: ambos mantiveram `ALU-008`, papel Aluno e nenhum seletor adulto. Cancelar a passagem adulta também manteve esse contexto. |
| Médio | A recuperação mobile abria a verificação de cadastro/convite. | Em `ACC-009`, preencher e-mail fictício e continuar levava a `ACC-005`, sem chegar a `ACC-010`. | **Corrigido e retestado**: continuar abriu `ACC-010`. |
| Médio | Recusa de presença mobile aparecia como presença confirmada. | Em `FAM-009`, “Não poderei participar” → “Avisar à escola” fazia o botão mostrar “Presença confirmada ✓”. | **Corrigido e retestado**: exibiu “Você informou que não poderá ir”, sem falsa confirmação. |
| Médio | Ciência de recado e participação em evento compartilhavam estado web. | `NoticeButton` usava `readNoticeIds['leitura']` para mostrar “Presença confirmada”. Confirmar ciência não pode confirmar presença. | **Corrigido e retestado**: ler o recado manteve participação pendente; RSVP atualizou `eventResponses`. |
| Médio | Licença da escola e premium familiar compartilhavam uma assinatura. | Todas as telas PAG web abriam contratação institucional; mobile permitia escolher/cancelar escola ou família no mesmo estado. A família não deve alterar licença escolar e cancelar um circuito não pode cancelar o outro. | **Corrigido e retestado nas duas interfaces**: família consulta licença sem CTA institucional e compra/cancela extras mantendo escola ativa e mural disponível. Encerramento escolar preserva a assinatura familiar. Professor não altera extras familiares nem acessa conciliação; retorna ao próprio papel. |
| Médio | Criar atividade descartava formato e prazo escolhidos no formulário web. | Selecionar Texto e 05/11/2026 produzia um cartão “Desenho ou foto” e “Sexta, 18h”. | **Corrigido e retestado**: cartão manteve Texto e 05/11/2026. |
| Médio | A conversa docente indicava o destinatário/criança errados. | `PRO-022` iniciava com Profa. Marina como destinatário; escolher Rafael Lima mantinha “Sobre Lia Martins”, embora Rafael seja o responsável fictício de Noah. | **Corrigido e retestado**: docente inicia com Ana; Rafael mostra Noah e a mensagem dessa conversa não aparece na conversa com Ana. |
| Médio | Sair do editor infantil descartava trabalho sem confirmação. | Em `ALU-015`, escrever sem guardar → Voltar → reabrir Escrever perdia todo o texto. Nenhum modal foi exibido; `DrawingEditor` também só grava explicitamente. O capítulo 03 prevê `ALU-012/013/014/015.M1`. | **Corrigido e retestado**: continuar, guardar/reabrir e descartar/reabrir funcionaram para texto e desenho; rascunho intencionalmente vazio foi preservado; avançar à prévia não deixou guard residual. |
| Médio | O chat aceitava mensagem maior do que preservava. | Em `PRO-022`, enviar 3.000 caracteres pelo input com limite de 4.000 exibiu apenas 1.986; o registro da thread atingiu o corte de 2.000 incluindo seu prefixo. | **Corrigido e retestado**: 3.000 caracteres foram mantidos imediatamente e após recarregar. Limites do reducer, restauração e persistência web foram alinhados. |
| Baixo | A home docente excedia a largura móvel. | Em `PRO-002`, viewport de 390 px tinha documento de 394 px; a coluna contendo a tabela excedia o espaço do grid. | **Corrigido e retestado**: documento de 390 px na viewport de 390 px. A varredura final de 201 destinos web não encontrou overflow horizontal. |

Uma suspeita inicial sobre a ficha `PRO-005` foi descartada após leitura atualizada e execução: a rota mobile abriu a ficha específica, com reconhecimento, portfólio, relatório e conversa. Não permanece como defeito aberto.

## Verificações executadas

- **Mobile Expo Web, rodada final:** 201/201 links diretos abriram em viewport 390 × 844. Critério: hash solicitado alcançado, conteúdo presente, nenhum `pageerror` e nenhuma mensagem de destino ausente. A varredura valida disponibilidade dos IDs; não testa todas as ações internas.
- **Web Vite/React, rodada final:** 201/201 links diretos abriram em Chromium, viewport 390 × 844, sem `pageerror`, tela ausente ou overflow horizontal do documento.
- **Jogos nas duas interfaces:** os três jogos percorridos até o resultado, total de seis jornadas. Cada jornada passou por tutorial, início, pausa/continuação, dica, três rodadas, resultado, revisão, recomeço e saída. Nenhuma excedeu horizontalmente a viewport de 390 × 844.
- **Recompensa e persistência:** uma partida completa de Pontes de Padrões em cada interface registrou exatamente uma partida, 125 sementes e 245 XP. Abrir/fechar revisão e recarregar mantiveram os mesmos valores; a revisão do resultado não repetiu o crédito.
- **Contexto docente mobile:** a caixa de conversas abriu Rafael/Noah; mensagem dessa conversa não apareceu na conversa com Ana/Lia. Bloqueios informativos de pagamentos retornaram ao papel docente, sem trocar para gestão/família.
- **Rascunhos infantis:** sete critérios de UI passaram após a correção, incluindo texto, desenho, rascunho vazio, ações de guardar/descartar/continuar e avanço à prévia.
- **Credenciais efêmeras:** login fictício nas duas interfaces removeu o campo de senha após continuar; a sentinela fictícia não apareceu no `localStorage`. Isto verifica esses caminhos de UI, não autenticação, telemetria ou armazenamento seguro de produção.
- **Core e tipos, rodada final:** `npm test` passou 46/46 em cinco arquivos; `npm run typecheck` passou nos dois aplicativos.
- **Builds, rodada final:** `npm run build` e `npm run build:mobile:web` terminaram com sucesso. Build web emitiu aviso de chunk principal de aproximadamente 678 kB (201 kB gzip); export mobile incluiu pacote web de aproximadamente 847 kB. Estes tamanhos merecem otimização conforme o uso medido.
- **Lint web, rodada final:** exit code 0 com dez avisos de hooks, efeitos e exportações para Fast Refresh; nenhum erro. O pacote mobile não possui script de lint próprio nesta etapa.
- **Regressões web após correção:** reexecução independente de `activity-metadata.browser.mjs`, `chat-metadata.browser.mjs`, `billing-context.browser.mjs`, `review-regressions.browser.mjs`, `storage-recovery.browser.mjs` e `workspace.browser.mjs`; todos terminaram com sucesso. O ensaio de estado corrompido incluiu listas contendo `null` e contadores com tipos inválidos.
- **Últimas regressões:** `final-layout-message.browser.mjs` confirmou persistência de texto longo e ausência de overflow docente depois do ajuste.

Os resultados finais acima foram obtidos depois de integrar e retestar as correções desta revisão. Alterações funcionais posteriores exigem os checks correspondentes novamente.

## Modais, estados e limites da evidência

Foram exercitados cancelamento da passagem adulta, formulários de atividade/acesso, recusa de evento, pausa, continuação e revisão dos jogos. O shell disponibiliza prévias de carregamento, vazio, erro e offline; os critérios de backend nas colunas do catálogo continuam como especificação.

Não foi realizada uma varredura exaustiva de toda combinação de modal e estado por ID. Esta revisão não comprova acessibilidade completa, execução em dispositivo físico/Expo Go, isolamento por tenant ou criança, conformidade legal, cobrança, envio de mensagens, upload, push ou auditoria imutável. Nenhum dado real foi usado e não houve envio externo ou cobrança.

## Decisões do fundador que impedem a etapa atual

**Nenhuma nova decisão bloqueia o protótipo.** Público, stack, identidade, recorte de negócio e adiamento do backend já permitem executar o plano. Navegação, rótulos, templates e valores fictícios podem ser resolvidos pela equipe dentro dessas decisões. Não há motivo para interromper a implementação e perguntar novamente sobre escolhas já delegadas.

Para um piloto com dados reais, as perguntas de maior impacto continuam registradas nos capítulos de acesso e segurança e precisam de responsáveis e datas:

1. **Antes do backend com dados reais:** qual escola patrocina o piloto, quem pode validar o primeiro gestor e os vínculos familiares, e quem decide restrições/contestações? Isso determina a matriz de acesso e a operação de suporte.
2. **Antes da contratação:** qual é a unidade de licença, preço, periodicidade, limites e política de continuidade/saída? A demonstração não aprova uma tabela comercial.
3. **Antes da coleta de conteúdo infantil:** quais finalidades, retenções, fornecedores/regiões e procedimentos de direitos/incidente serão aprovados? Estes pontos exigem a avaliação apropriada e implementação verificável.
4. **Antes de definir o piloto funcional:** qual rotina da escola será a primeira medida — chamada, comunicação, rotina infantil ou portfólio — e quem acompanha o teste? As quatro podem ser demonstradas agora; a escolha controla o primeiro compromisso operacional.

Premium familiar, mensalidades escolares, SSO, IA e expansões P1/P2 não são pré-requisitos para validar a demonstração atual.
