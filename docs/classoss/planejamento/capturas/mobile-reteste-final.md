# Reteste final mobile

Data: 2026-10-18T07:07:43.917Z

Resultado final: **8/8 grupos passaram**, sem erro de JavaScript capturado nestes testes. Esta rodada encerra as regressões reportadas e os quatro snapshots representativos.

- **Corrigido e retestado — ACC-009 → ACC-010:** recuperação de acesso abre a etapa de nova senha e retorna ao login ACC-003.
- **Corrigido e retestado — FAM-009:** resposta negativa de presença permanece negativa após recarga. Alterar uma resposta positiva para negativa não mostra falsa confirmação.
- **Corrigido e retestado — FAM-006/FAM-007:** Secretaria e Profa. Marina têm destinatários e históricos separados. Mensagens fictícias de ambas as conversas permanecem após recarga completa; alternar as conversas não mistura seus conteúdos. A correção do filtro de restauração foi verificada novamente em contexto novo, conforme mobile-secretary-final-retest.json.
- **Corrigido e retestado — PRO-005/PRO-022:** Noah abre a conversa com Rafael; Lia abre a conversa com Ana. Cada histórico permanece no seu contexto.
- **Corrigido e retestado — PRO-001:** contador de presentes acompanha a chamada, mudando de 6 para 5 após marcar Noah ausente.
- **Corrigido e retestado — PRO-005/PRO-010/PRO-022 com students vazio:** exibem estado vazio e caminho de volta às turmas, sem crash.
- **Corrigido e retestado — ACC-004:** checkbox dos termos expõe aria-checked e altera de false para true.
- **Capturas atualizadas — FAM-001, PRO-001, ALU-008 e ACC-004:** cabeçalho com a cabeça do Ossi, alvos de voltar e ajuda de pelo menos 48 × 48 px, documento em pt-BR e ausência de controles fora da largura de 390 px.

Capturas: mobile-fam-001-390.png, mobile-pro-001-390.png, mobile-alu-008-390.png e mobile-acc-004-390.png.

Os relatórios anteriores registram o estado antes das correções. Para o estado final destas regressões, usar este relatório e mobile-reteste-final.json. A falha histórica de persistência da Secretaria também está corrigida; não há falha ativa nesses oito grupos.

Escopo: Expo Web com viewport de 390 × 844 px, contextos de navegador separados e dados fictícios. O smoke anterior cobriu a renderização dos 201 IDs; os oito grupos acima são os retestes funcionais desta rodada. Esta evidência não substitui testes em aparelho físico ou backend de produção.
