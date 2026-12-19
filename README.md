# Classoss

Plataforma brasileira para aproximar escola, professores, famílias e crianças. Foco inicial: educação infantil e anos iniciais de escolas privadas pequenas e médias.

Repositório público: **[adrianokelvio/classedojo](https://github.com/adrianokelvio/classedojo)**. O nome do produto neste projeto continua sendo Classoss.

## Abrir a demonstração

- **[Painel web no Railway](https://classoss-frontends-production.up.railway.app/)** — gestão escolar, professor, família, aluno e administração da plataforma.
- **[Prévia do aplicativo mobile](https://classoss-frontends-production.up.railway.app/mobile/)** — a mesma base React Native executada no navegador. Abra no celular para experimentar o formato.
- **[Planejamento completo](docs/classoss/planejamento/README.md)** — jornadas, regras, permissões, negócio, segurança e contratos do backend futuro.
- **[Catálogo das 214 telas](docs/classoss/planejamento/catalogos/todas-as-telas.csv)** — prioridade, conteúdo, ações, estados, dados e critérios de aceite.

Esta entrega contém **frontends demonstrativos com dados fictícios**. Cadastro, login, convites, comunicação, assinaturas e permissões do aparelho têm fluxos simulados. Não há backend, autenticação, autorização, envio de mensagens, upload nem cobrança reais. Não inserir informações reais de crianças, documentos, senhas ou cartões.

![Painel de gestão Classoss publicado](docs/classoss/planejamento/capturas/painel-railway.png)

## O que experimentar

No painel, use **Explorador de telas** para buscar por nome ou ID, alternar papéis e abrir estados de vazio, carregamento, erro e offline. No app, o ícone de grade no cabeçalho abre o explorador. As telas secundárias usam composições reutilizáveis; 214 rotas não significam 214 layouts exclusivos.

| Área | Percurso sugerido |
| --- | --- |
| Primeiro acesso | Boas-vindas → papel → cadastro/login → confirmação → convite → revisão do vínculo → preferências |
| Gestão escolar | Visão geral → turmas → famílias e vínculos → equipe → comunicações → agenda → acompanhamento |
| Professor | Minha turma → chamada → reconhecimento positivo → atividade → revisão de trabalhos → conversa com família |
| Família | Aconteceu na escola → criança → atividade → portfólio → conversa → evento → rotina → privacidade |
| Aluno | Entrega supervisionada → escolher bichinho → nome → cantinho/guarda-roupa → brincar ou pintar → galeria e mapa pessoal |
| Jogos | Biblioteca de seis jogos → tutorial/nível → escolhas/dica → pausa/retomada → resultado → nova partida |
| Financeiro | Planos → resumo demonstrativo → estado da assinatura → fatura/cancelamento; escola e família têm estados separados |
| Plataforma | Escolas → suporte → moderação → assinatura → auditoria e privacidade demonstrativas |

Os **seis jogos** têm lógica funcional: Pontes de Padrões, Mochila de Histórias, Trilha do Cuidado, Pares do jardim, Cestinha de números e O começo das palavras. A criança escolhe entre **Ossi, Capi, Lumi e Tuca**, combina chapéus e acessórios, muda seu cantinho, pinta três ilustrações e guarda desenhos, pinturas e textos em uma galeria local. Há borracha, desfazer/refazer, rascunhos por contexto, saída protegida e retomada de partidas. O [guia do mundo infantil](docs/classoss/planejamento/06-mundo-infantil-funcional.md) explica os percursos e regras.

No acesso mobile, o código demonstrativo de confirmação é **000000** e o convite é **JARDIM2026**. Também é possível entrar pelos dados de exemplo sem percorrer o cadastro. As credenciais digitadas são descartadas; o armazenamento local guarda somente o estado demonstrativo. O controle de papel organiza a experiência e não comprova segurança de produção.

## Executar localmente

Requisitos: Node.js **22.12 ou superior**, npm e Python 3 para regenerar o catálogo. As dependências estão fixadas em `package-lock.json`.

Para obter o projeto:

```bash
git clone https://github.com/adrianokelvio/classedojo.git
cd classedojo
```

```bash
npm ci
npm run dev
```

O painel abre em `http://localhost:5173`. A experiência infantil ampliada está no aplicativo mobile e em sua prévia web. Em outro terminal, para o aplicativo:

```bash
npm run mobile
```

Use um cliente Expo Go compatível com **Expo SDK 54** e leia o QR exibido pelo terminal, com computador e celular na mesma rede. O projeto usa bibliotecas compatíveis com esse ambiente. Esta entrega verificou a configuração de dependências e a exportação Expo Web; **a execução em aparelho físico ainda precisa ser validada**. Se o Expo Go instalado não aceitar SDK 54, use um cliente compatível ou planeje a atualização coordenada do SDK.

Para a prévia mobile local no navegador:

```bash
npm run mobile:web
```

O endereço padrão é `http://localhost:8081`. Para abrir diretamente o cantinho infantil no desenvolvimento, use `http://localhost:8081/ALU-008`; na publicação, o caminho é `/mobile/ALU-008`. Hashes antigos continuam compatíveis. O estado demonstrativo fica no navegador ou no AsyncStorage do app. O controle de restaurar demonstração no explorador permite recomeçar os exemplos locais.

## Estrutura e stack

| Pasta | Responsabilidade |
| --- | --- |
| `apps/web` | Vite, TypeScript, React, componentes oficiais shadcn/ui, Tailwind CSS |
| `apps/mobile` | React Native, Expo SDK 54, Expo Router, SVG, Speech, Expo Web e AsyncStorage |
| `packages/core` | Contratos, catálogo, estado fictício, validação, navegação e lógica dos jogos |
| `docs/classoss/planejamento` | Plano mestre e especificação integral do produto |
| `deployment` | Configuração Caddy, identificação pública do projeto Railway e runbook |
| `design/classoss` | Identidade, mascote, expressões e referências aprovadas |
| `research/classdojo` | Pesquisa, evidências e atlas de referência |

O backend será desenvolvido posteriormente. A arquitetura prevista está em [Arquitetura e contratos](docs/classoss/planejamento/04-arquitetura-e-contratos.md). Vite é o frontend do painel; o Railway hospeda os arquivos estáticos dos dois frontends em um contêiner Caddy, com HTTPS fornecido pela plataforma.

## Verificação

```bash
npm test
npm run typecheck
npm run lint -w @classoss/web
npm run catalog
npm run build
npm run build:mobile:web
```

As verificações cobrem reducer, restauração de dados corrompidos, validação, organização de navegação infantil, jogos e utilitários do painel. A revisão de interface percorreu as 214 rotas em cada frontend e exercitou jornadas principais, jogos, diálogos, rascunhos, recarga e tamanhos de tela. Evidências e limites estão na [revisão independente](docs/classoss/planejamento/REVISAO-INDEPENDENTE.md) e no [registro da expansão infantil](docs/classoss/planejamento/ENTREGA-MUNDO-INFANTIL.md) e na [entrega anterior](docs/classoss/planejamento/ENTREGA-VERIFICADA.md).

Após instalar os módulos compatíveis do Expo Router/SVG/Speech, na auditoria de dependências de 18/10/2026 restam **39 alertas: 16 moderados, 23 altos e nenhum crítico**, concentrados na cadeia Expo/Metro e ferramentas de desenvolvimento. A imagem final serve somente arquivos estáticos; isso não dispensa revisar as dependências antes de produção. Não foi aplicado upgrade forçado que quebrasse a compatibilidade do Expo. O lint termina sem erros, com avisos documentados; o build web informa que o bundle principal pode ser melhor dividido.

## Publicação

Workspace autorizado: **Kelvio Rocha Project**. Projeto: **classoss**. Um serviço serve o painel em `/`, a prévia Expo Web em `/mobile/` e o healthcheck em `/health`.

O [registro da expansão infantil](docs/classoss/planejamento/06-mundo-infantil-funcional.md) detalha os recursos novos. O [runbook de hospedagem](deployment/README.md) descreve build, validação, atualização e recuperação. O domínio `classoss.app` não foi configurado; a entrega usa o domínio gerado pelo Railway. Nenhuma chave de autenticação ou pagamento é necessária nesta fase.

## Identidade e continuidade visual

Consultar primeiro a [direção atual](design/classoss/DIRECAO-ATUAL.md): verdes, menta e creme, disciplina como hábito, respeito, dedicação e cuidado. O Ossi usa kimono branco com faixa **na cintura**. Ícones de cabeça não recebem faixa, gola ou roupa no pescoço.

- [Marca corrigida](design/classoss/2026-10-18/identidade-verde-v6/classoss-marca-corrigida.png)
- [Ossi de corpo inteiro](design/classoss/2026-10-18/ossi-jiujitsu-v5/ossi-kimono-transparente.png)
- [Expressões de corpo inteiro](design/classoss/2026-10-18/expressoes-corpo-inteiro-v7/ossi-expressoes-corpo-inteiro.png)
- [Ícone limpo da cabeça](design/classoss/assets/ossi-head-v1.png) — asset criado com ImageGen; [prompt de referência](design/classoss/assets/ossi-head-prompt.txt).

## Pesquisa de origem

Pesquisa em português de 18/10/2026, com foco brasileiro em educação infantil e anos iniciais. Comece pela [síntese estratégica](competitor-profiles/classdojo.md) ou pelo [relatório completo](research/classdojo/RELATORIO-COMPLETO.md).

- [Atlas pesquisável das 147 capturas](research/classdojo/atlas-telas.html)
- [Produto, papéis, permissões e jornadas](research/classdojo/01-produto-papeis.md)
- [Modelo de negócio, planos e preços](research/classdojo/02-negocio-assinaturas.md)
- [Concorrência e mercado brasileiro](research/classdojo/03-brasil-concorrencia.md)
- [Mascotes e engajamento](research/classdojo/04-mascotes-engajamento.md)
- [Proposta inicial para validação](research/classdojo/05-proposta-brasil.md)
- [Matriz de 44 funcionalidades](research/classdojo/06-matriz-funcionalidades.csv)
- [Catálogo das capturas](research/classdojo/screenshots/catalog-completo.csv)
- [136 URLs públicas referenciadas](research/classdojo/fontes-publicas.txt)

As capturas de origem representam estados da experiência familiar e infantil do iOS. Não são um inventário visual de todos os papéis do concorrente. Preços das imagens estão separados dos catálogos oficiais consultados e hipóteses comerciais do Classoss estão marcadas para validação.

Na versão pública deste repositório, três prévias, seus OCRs e três folhas de contato ficam excluídos por conter identificadores privados de terceiros. O catálogo mantém as 147 referências; 144 prévias estão disponíveis publicamente. Veja os [limites da publicação](PUBLICACAO.md). O gerador da pesquisa exige os arquivos originais locais.

As imagens originais permanecem na pasta enviada pelo fundador. O atlas local usa `screenshots/previews` ao lado do HTML. Para abri-lo por servidor, execute na raiz:

```bash
python3 -m http.server 8765 --bind 127.0.0.1 --directory research/classdojo
```

Abra `http://127.0.0.1:8765/atlas-telas.html`. O gerador `research/classdojo/build_research.py` recompõe os relatórios a partir do material revisado. A [conferência da pesquisa](research/classdojo/verificacao.json) preserva a evidência de origem. Pesquisa e capturas do concorrente não fazem parte da imagem publicada no Railway.
