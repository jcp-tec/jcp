# Plano de Desenvolvimento: Central de Políticas de Privacidade

> **Objetivo:** adicionar ao site uma **página principal de Políticas de Privacidade** da empresa (`/politica-de-privacidade`). No final dessa página, haverá **linhas expansíveis (accordion)** agrupando políticas específicas. Ao clicar em uma linha, ela se expande para baixo e mostra a **lista de políticas daquele grupo**, cada item levando à sua própria página.
>
> Exemplo:
>
> ```
> ▸ Política de Privacidade de Ferramentas internas        ← clica
> ▾ Política de Privacidade de Ferramentas internas
>     • Ferramenta de Postagem
>     • Ferramenta de Envio de E-mails
> ```
>
> **Conformidade:** LGPD (Lei nº 13.709/2018).
>
> **Modelo de execução:** o Claude atua como **orquestrador** e delega o trabalho a **microagentes** com escopo estreito, entrada e saída definidas. O orquestrador não implementa; planeja, despacha, valida e integra.

---

## 0. Como usar este documento

1. Preencha a seção **1. Parâmetros do projeto** e a **2. Estrutura de conteúdo** (ou deixe o agente de descoberta inferir o que for possível).
2. Peça ao Claude: *"Execute o PLANO_POLITICA_PRIVACIDADE.md como orquestrador."*
3. O orquestrador executa as fases em ordem, paraleliza onde indicado e para nos **checkpoints humanos** (🛑).

---

## 1. Parâmetros do projeto (preencher)

| Parâmetro | Valor |
|---|---|
| Site | **justcodepeople.com** (nome fantasia: Just Code People) |
| Stack do site | Site **estático em HTML** (URLs `.html`), sem framework/CMS identificado. *Confirmar no repositório.* |
| Gerenciador de pacotes / build | Nenhum identificado. *Confirmar no repositório.* |
| Razão social do controlador | `[PREENCHER: não consta no site]` |
| CNPJ do controlador | `67.097.293/0001-48` |
| Endereço do controlador | R. Heitor Stockler de França, 396, Unidade 411, Centro Cívico, Curitiba/PR, CEP 80030-030, Brasil |
| Encarregado (DPO): nome e e-mail | `[PREENCHER]` |
| E-mail de contato para titulares | `info@justcodepeople.com` *(confirmar se será o canal oficial de privacidade ou se haverá um dedicado, ex.: privacidade@)* |
| Telefone / WhatsApp | `+49 157 54436602` (código alemão; confirmar se deve constar na política) |
| Redes sociais | LinkedIn: `linkedin.com/company/just-code-people` · Instagram: `@just.code.people` |
| Idiomas do site | Inglês (padrão), Português (BR) e Alemão. A política em **pt-BR** é obrigatória; EN/DE: `[DECIDIR]` |
| Data de vigência | `[PREENCHER]` |
| Ferramentas de terceiros em uso | Só links de saída (WhatsApp, Instagram, LinkedIn) e imagens do Unsplash. Analytics/Pixel/chat: **não confirmado** (depende do código-fonte) |

### 1.1 Diagnóstico do site atual (levantamento público de 11/12/2026)

> Fonte: leitura do texto renderizado das páginas públicas. Scripts e `<head>` **não** foram inspecionados; por isso a fase 1 (A1/A2) precisa do repositório ou do HTML-fonte.

**Páginas existentes:** `index.html`, `solutions.html`, `team.html`, `about.html`, `contact.html`, `portfolio.html`. Não existe `sitemap.xml` (nem `robots.txt` confirmado).

**Estrutura repetida:** menu principal (Home, Solutions, Team, About Us, Contact + botão "Get Started") e rodapé com logo, botão Contact, e-mail, WhatsApp, site, Instagram, LinkedIn e seletor de idioma. O rodapé é **repetido em cada HTML**, então o link da política precisa entrar em todas as páginas.

**Pontos de coleta e tratamento de dados pessoais**

| # | Dado / Ponto | Onde | Observação |
|---|---|---|---|
| 1 | Nome, e-mail, assunto, mensagem | Formulário em `contact.html` ("Send Message") | **Serviço de envio desconhecido** (sem `action`/Formspree/EmailJS visível). Sem checkbox de consentimento. |
| 2 | Mensagens e número de telefone do visitante | Link `wa.me/4915754436602` (WhatsApp) | Tratamento fica com o WhatsApp/Meta; citar na política. |
| 3 | E-mails recebidos | `mailto:info@justcodepeople.com` | Dados chegam por e-mail. |
| 4 | Nome, cargo, foto e descrição de 2 pessoas (COO e CMO) | `team.html` | Dados pessoais de colaboradores; confirmar base legal/consentimento. |
| 5 | Depoimento de cliente (nome: Thorsten Bento Harras) | `index.html` | Dado pessoal de terceiro; confirmar autorização de uso. |
| 6 | Imagens externas | `images.unsplash.com` | Requisição a terceiro expõe IP do visitante. |
| 7 | Cookies / analytics / pixel | **Nenhum banner de cookies** encontrado | Verificar no código se há scripts de rastreamento. |
| 8 | Seletor de idioma | Sem links visíveis | Verificar como funciona (JS, armazenamento local/cookie de preferência). |

**Terceiros e transferência internacional (a confirmar):** WhatsApp/Meta, Instagram, LinkedIn, Unsplash e o serviço (ainda desconhecido) do formulário. O telefone e o foco de negócio na Europa sugerem **tratamento de dados de pessoas na UE (DACH)**; levar ao Checkpoint 2 a avaliação de **GDPR**, além da LGPD.

**Ferramentas internas:** **nenhuma citada** nas páginas públicas. "Ferramenta de Postagem" e "Ferramenta de Envio de E-mails" não aparecem no site (ver 1.2). O portfólio cita **CRM Change** (`crm.justcodepeople.com`), projeto/subdomínio próprio que pode tratar dados à parte.

**Ferramentas/tecnologias citadas (não são ferramentas próprias):** Salesforce, SAP/ERP, Apex, LWC, REST API, Webhooks, Nuvemshop (como competências/projetos).

### 1.2 Pendências abertas (responder no Checkpoint 1)

| # | Pergunta | Quem responde |
|---|---|---|
| 1 | Onde ficam a **Ferramenta de Postagem** e a **Ferramenta de Envio de E-mails**? Existem outras ferramentas internas? (repositório, URL, provedor usado) | Time / responsável técnico |
| 2 | Além de "Ferramentas internas", haverá outros grupos (ex.: **CRM Change**, Site e Cookies, Clientes)? | Negócio |
| 3 | Qual é a **razão social**? | Administrativo |
| 4 | Quem é o **Encarregado (DPO)** e qual o e-mail oficial para titulares? | Direção |
| 5 | Para onde vai o **formulário de contato** (e-mail, Formspree, Salesforce Web-to-Lead, outro)? | Time técnico |
| 6 | Há **Google Analytics, Meta Pixel, Tag Manager ou chat** instalados? | Time técnico / Marketing |
| 7 | A política será publicada em **pt-BR apenas** ou também **EN e DE**? | Direção |
| 8 | O número **+49** deve constar na política como canal de contato? | Direção |
| 9 | Acesso ao **repositório** do site (e das ferramentas internas) para o mapeamento completo | Time técnico |
| 10 | Pode abrir **mais de um grupo ao mesmo tempo** no accordion? | Negócio |

---

## 2. Estrutura de conteúdo e rotas

### 2.1 Arquitetura de informação

```
/politica-de-privacidade                                   ← Página principal (política geral da empresa)
│
└── (final da página) Grupos expansíveis
     │
     ├── ▸ Política de Privacidade de Ferramentas internas
     │      ├── /politica-de-privacidade/ferramentas-internas/ferramenta-de-postagem
     │      └── /politica-de-privacidade/ferramentas-internas/ferramenta-de-envio-de-emails
     │
     └── ▸ [outros grupos, se existirem]  ← ex.: Produtos, Clientes, Site e Cookies
```

### 2.2 Inventário inicial (confirmar no Checkpoint 1)

| Grupo (linha expansível) | Itens (páginas) | Slug |
|---|---|---|
| Política de Privacidade de Ferramentas internas | Ferramenta de Postagem | `ferramenta-de-postagem` |
| | Ferramenta de Envio de E-mails | `ferramenta-de-envio-de-emails` |
| *(candidato)* CRM Change | *(a confirmar: política do projeto/subdomínio `crm.justcodepeople.com`)* | `[PREENCHER]` |
| `[outros grupos, se houver]` | `[PREENCHER]` | `[PREENCHER]` |

> Os dois itens acima são os exemplos informados. A lista **completa** de ferramentas e de grupos será confirmada no Checkpoint 1.

### 2.3 Fonte única de verdade (registro de políticas)

Os grupos e itens **não ficam escritos no componente**. Eles vêm de um único arquivo de registro (JSON/TS/YAML, conforme a stack), por exemplo:

```ts
// politicas.config.(ts|json)
export const gruposDePoliticas = [
  {
    id: "ferramentas-internas",
    titulo: "Política de Privacidade de Ferramentas internas",
    itens: [
      { slug: "ferramenta-de-postagem",        nome: "Ferramenta de Postagem" },
      { slug: "ferramenta-de-envio-de-emails", nome: "Ferramenta de Envio de E-mails" },
    ],
  },
];
```

**Regra de ouro:** para adicionar uma nova ferramenta no futuro, basta (1) incluir um item no registro e (2) criar o arquivo de conteúdo. A lista, o accordion, as rotas e o sitemap se atualizam sozinhos.

### 2.4 Comportamento do accordion (requisitos)

- Cada grupo é uma **linha clicável** com seta indicando aberto/fechado (▸ / ▾).
- Ao clicar, a linha **expande para baixo** e mostra a lista de itens; clicar de novo recolhe.
- Estado inicial: **todos recolhidos**.
- Permite abrir mais de um grupo ao mesmo tempo (a confirmar).
- Cada item da lista é um **link** para a página da respectiva política.
- **Acessibilidade:** `<button>` com `aria-expanded` e `aria-controls` (ou `<details>/<summary>` se a stack permitir), foco visível, operável por teclado (Enter/Espaço), sem depender só de cor.
- **Sem JavaScript**, o conteúdo deve continuar acessível (degradação graciosa), se a stack permitir.
- **Âncora:** `/politica-de-privacidade#ferramentas-internas` abre o grupo correspondente.
- Responsivo: legível e com área de toque adequada em mobile.

### 2.5 Adaptação para o site estático (HTML puro)

Como o site é estático, **não há rotas dinâmicas**: cada política é um arquivo HTML, seguindo o padrão `.html` das URLs atuais.

**URLs e arquivos propostos**

| Página | Arquivo | URL |
|---|---|---|
| Página principal | `privacy.html` *(ou `politica-de-privacidade.html`; seguir o idioma dos nomes atuais, que estão em inglês)* | `/privacy.html` |
| Ferramenta de Postagem | `privacy/ferramentas-internas/ferramenta-de-postagem.html` | `/privacy/ferramentas-internas/ferramenta-de-postagem.html` |
| Ferramenta de Envio de E-mails | `privacy/ferramentas-internas/ferramenta-de-envio-de-emails.html` | `/privacy/ferramentas-internas/ferramenta-de-envio-de-emails.html` |

> A convenção final de nomes e pastas é decidida pelo A1 e confirmada no Checkpoint 1.

**Registro e geração (decidir no Checkpoint 1)**

| Opção | Como funciona | Prós | Contras |
|---|---|---|---|
| **A (recomendada)** | `assets/data/politicas.json` + script Node (`scripts/gerar-politicas.mjs`) que gera o HTML do accordion, o `sitemap.xml` e a navegação a partir do registro | Fonte única; evita divergência; adicionar ferramenta = 1 entrada + 1 arquivo | Introduz um passo de build em um site hoje sem build |
| **B** | Accordion escrito à mão com `<details>/<summary>`; sitemap manual | Zero tooling; combina com o site atual | Cada nova ferramenta exige editar a página principal e o sitemap manualmente |

**Ajustes às regras do plano para este site**
- **Accordion:** usar `<details>/<summary>` nativo (funciona sem JavaScript e com teclado/leitor de tela); JS só para abrir pela âncora (`#ferramentas-internas`).
- **Rodapé repetido:** o link "Política de Privacidade" deve entrar no rodapé de **todas** as páginas (`index`, `solutions`, `team`, `about`, `contact`, `portfolio` e as novas). Se o rodapé estiver duplicado em cada arquivo, o A5 edita um por um e o A7 verifica com `grep`.
- **Formulário de contato:** adicionar checkbox/aviso de ciência com link para a política (A5), após o Checkpoint 1 definir o serviço de envio.
- **Sitemap e robots:** criar `sitemap.xml` (hoje inexistente) e conferir `robots.txt`.
- **i18n:** o A1 descobre como o seletor EN/PT-BR/DE funciona. A política nasce em pt-BR; versões EN/DE só se a pendência 7 (seção 1.2) pedir.
- **Contato nas páginas:** usar os dados da seção 1 (CNPJ, endereço, e-mail) e **não** repetir telefone/WhatsApp sem confirmação.
- **Cookies:** hoje não há banner. Se o A2 encontrar scripts de rastreamento no código, o plano passa a exigir **gestão de consentimento** (item da seção 10 sobe para escopo obrigatório).

---

## 3. Princípios do orquestrador

- **Descobrir antes de escrever.** Nenhum código é criado antes de a fase 1 mapear a stack e os padrões do projeto.
- **Seguir o padrão existente.** Componentes, estilos, rotas e convenções do site têm prioridade.
- **Não inventar fatos jurídicos ou de negócio.** O que não puder ser inferido do código vira `[PREENCHER: ...]` e entra no relatório de pendências.
- **Cada ferramenta tem a sua política com base em evidência.** O texto de cada página sai do mapeamento daquela ferramenta, nunca de um texto genérico copiado.
- **Escopo mínimo.** Alterar apenas o necessário: páginas, registro, componente, links, metadata.
- **Cada agente devolve artefato verificável** (arquivos, diff, relatório), nunca apenas "feito".
- **Paralelizar o independente**, serializar o dependente.

---

## 4. Catálogo de microagentes

| ID | Agente | Tipo sugerido | Responsabilidade | Permissão |
|---|---|---|---|---|
| A1 | **Mapeador de stack** | `Explore` | Framework, rotas, layout, estilo, i18n, testes, CI; achar uma página-modelo | Leitura |
| A2 | **Mapeador de dados (geral)** | `Explore` | Coleta de dados do site como um todo: formulários, cookies, scripts de terceiros, APIs | Leitura |
| A2.n | **Mapeador de dados por ferramenta** | `Explore` | **Uma instância por ferramenta** (Postagem, Envio de E-mails…): dados tratados, finalidade, operadores, retenção, evidências | Leitura |
| A3 | **Redator da política geral** | `general-purpose` | Texto da página principal em pt-BR | Escrita (só conteúdo) |
| A3.n | **Redator por ferramenta** | `general-purpose` | **Uma instância por ferramenta**: texto da política daquela ferramenta | Escrita (só conteúdo) |
| A4 | **Implementador da página principal** | `general-purpose` | Rota, layout e estilos da página principal | Escrita |
| A9 | **Implementador do accordion e do registro** | `general-purpose` | Arquivo de registro, componente accordion, rotas dinâmicas, template das páginas de ferramenta (com breadcrumb e "voltar") | Escrita |
| A5 | **Integrador de links** | `general-purpose` | Rodapé, formulários, banner de cookies, sitemap, breadcrumbs | Escrita |
| A6 | **SEO e acessibilidade** | `general-purpose` | Metadata por página, headings, teclado, contraste, ARIA do accordion | Escrita |
| A7 | **QA** | `general-purpose` | Build, lint, testes, links, comportamento do accordion, visual desktop/mobile | Execução |
| A8 | **Revisor independente** | `general-purpose` | Revisar diff e textos **sem contexto prévio** e emitir parecer | Leitura |

> A8 deve ser um agente novo, sem contexto dos demais, para que o trabalho não se avalie a si mesmo.

### 4.1 Agentes especializados já definidos

Dois papéis deste plano têm definição própria (arquivos de subagente, para colocar em `.claude/agents/` do projeto):

| Arquivo | Assume os papéis | Resumo |
|---|---|---|
| `frontend-senior.md` | **A4, A9** e as edições do **A5/A6** | Dev Frontend Sênior (HTML, CSS, JS, UI/UX). Audita o site, gera `design-tokens.md` e implementa **copiando a estrutura e a identidade visual existentes** (mesmas cores, fontes, espaçamentos, componentes e breakpoints), sem novas dependências. |
| `devops-qa-visual.md` | **A7** | DevOps/QA. Captura baseline, testa regressão visual, links, console, acessibilidade, accordion e **responsividade em todos os viewports** (breakpoints reais do site + mobile, tablet e desktop). Não altera o código: gera `docs/qa/relatorio-qa.md` com veredito e evidências. |

O kit também inclui `mapeador-site.md` (A1, A2, A2.n), `redator-politicas.md` (A3, A3.n) e `revisor-independente.md` (A8), além dos comandos `/politica-privacidade` (orquestra o plano) e `/qa-visual` (só o QA), em `.claude/commands/`.

**Ordem de uso:** `devops-qa-visual` captura o **baseline antes** da implementação (Fase 3) → `frontend-senior` implementa → `devops-qa-visual` roda a bateria completa (Fase 5). Falhas Bloqueantes/Altas voltam ao `frontend-senior` para correção e o ciclo se repete até o veredito **APROVADO** ou **APROVADO COM RESSALVAS**.

---

## 5. Fluxo de execução

```
Fase 1 (paralelo)         Fase 2        Fase 3 (paralelo)            Fase 4 (paralelo)   Fase 5   Fase 6
┌───────────────┐
│ A1 Stack      │─┐
├───────────────┤ │    ┌─────────┐    ┌──────────────────────┐     ┌──────────────┐    ┌──────┐  ┌──────┐
│ A2 Dados geral│─┼──► │🛑 Plano │ ─► │ A9 Accordion+registro│ ──► │ A5 Links     │ ─► │ A7   │─►│ A8   │
├───────────────┤ │    │ + lista │    │ A4 Página principal  │     │ A6 SEO / a11y│    │ QA   │  │Revisão│
│ A2.n por      │─┘    │ de      │    │ A3  Texto geral      │     └──────────────┘    └──────┘  └──┬───┘
│ ferramenta    │      │ ferram. │    │ A3.n Texto por ferram.│                                      │
└───────────────┘      └─────────┘    └──────────────────────┘                               🛑 Revisão jurídica
```

---

## 6. Fases detalhadas

### Fase 1: Descoberta (A1, A2 e A2.n em paralelo)

**A1: Mapeador de stack**
- Identificar framework e versão, gerenciador de pacotes, scripts de build/test/lint.
- Localizar sistema de rotas (incluindo rotas dinâmicas), layout global, cabeçalho e rodapé.
- Identificar convenção de estilos e de i18n.
- Localizar uma **página estática** e um **componente de lista/accordion** existentes para servir de modelo.
- **Saída:** `docs/discovery/stack.md`.

**A2: Mapeador de dados (geral)**
- Listar formulários e campos, cookies/`localStorage`, banner de consentimento, scripts e SDKs de terceiros, integrações de back-end, transferência internacional.
- **Saída:** `docs/discovery/dados-gerais.md` com `Dado | Onde é coletado | Finalidade provável | Terceiro | Evidência (arquivo:linha)`.

**A2.n: Mapeador por ferramenta** (uma instância por ferramenta do inventário 2.2)
- Para **Ferramenta de Postagem**, **Ferramenta de Envio de E-mails** e as demais:
  - quais dados pessoais a ferramenta trata (usuários da equipe, destinatários, conteúdo publicado, logs, tokens);
  - de onde vêm e para onde vão (APIs, provedores de e-mail, redes sociais, armazenamento);
  - operadores/terceiros envolvidos e se há transferência internacional;
  - tempo de retenção e forma de exclusão, se estiverem no código/configuração;
  - controles de segurança e de acesso visíveis (autenticação, permissões, criptografia).
- **Saída:** `docs/discovery/ferramentas/<slug>.md` com evidência (arquivo:linha) e lista "a confirmar".
- **Regra:** sem evidência, não afirmar; registrar como "a confirmar".

#### 🛑 Checkpoint 1: Validação humana
O orquestrador apresenta:
1. resumo de `stack.md`;
2. **lista completa de grupos e de ferramentas** (inventário 2.2) para confirmação, incluindo nomes e slugs;
3. dados encontrados por ferramenta e **perguntas em aberto** (finalidades, bases legais, retenção, DPO);
4. decisão: permitir abrir mais de um grupo ao mesmo tempo?
5. respostas às **pendências da seção 1.2** e a escolha entre as opções A e B da seção 2.5.

> Sem acesso ao repositório, A1 e A2 trabalham só com o que o site expõe publicamente (seção 1.1) e não conseguem confirmar scripts de terceiros, o serviço do formulário nem os dados tratados pelas ferramentas internas.

O desenvolvimento só segue após confirmação ou autorização expressa para usar placeholders.

---

### Fase 2: Consolidação

O orquestrador produz `docs/discovery/plano-final.md` com:
- caminhos exatos dos arquivos a criar e alterar (sem sobreposição entre agentes);
- formato do conteúdo (MDX, JSX, HTML, template ou CMS) e localização dos textos;
- o registro de políticas já preenchido com os grupos/itens confirmados;
- critérios de aceite específicos da stack.

---

### Fase 3: Construção (A9, A4, A3 e A3.n em paralelo)

**A9: Accordion, registro e páginas de ferramenta**
- Criar o **arquivo de registro** (seção 2.3).
- Criar o **componente accordion** conforme a seção 2.4, lendo o registro.
- Criar a **rota dinâmica** `/politica-de-privacidade/<grupo>/<slug>` e o **template** da página de ferramenta (título, breadcrumb "Políticas > Grupo > Ferramenta", data de atualização, link "Voltar para Políticas de Privacidade").
- Garantir que um slug inexistente retorne 404.
- **Saída:** lista de arquivos + como adicionar uma nova ferramenta (3 linhas no README).

**A4: Página principal**
- Criar a rota `/politica-de-privacidade` com layout padrão do site.
- Estrutura: título, texto da política geral, e **ao final** a seção "Políticas específicas" que renderiza o accordion do A9.
- Índice com âncoras e data de "Última atualização".

**A3: Redator da política geral**
- Texto em pt-BR, linguagem clara, a partir de `dados-gerais.md`.
- **Estrutura mínima (LGPD):**
  1. Quem somos (controlador) e contato do Encarregado (DPO)
  2. Quais dados coletamos
  3. Como coletamos
  4. Finalidades e **bases legais** (art. 7º)
  5. Compartilhamento com terceiros e operadores
  6. Transferência internacional
  7. Cookies e tecnologias semelhantes
  8. Tempo de retenção
  9. Segurança da informação
  10. **Direitos do titular** (art. 18) e como exercê-los
  11. Dados de crianças e adolescentes (se aplicável)
  12. Alterações desta política e data de atualização
  13. Contato
  14. **Políticas específicas** (apresentação das políticas por ferramenta, apontando para a seção expansível)

**A3.n: Redator por ferramenta** (uma instância por ferramenta)
- Entrada: `docs/discovery/ferramentas/<slug>.md` + parâmetros gerais.
- **Estrutura da política da ferramenta:**
  1. O que é a ferramenta e para que serve
  2. Quais dados pessoais trata e de quem (usuários internos, destinatários, público)
  3. Finalidade e base legal
  4. Com quem os dados são compartilhados (operadores/terceiros)
  5. Retenção e exclusão
  6. Segurança e controle de acesso
  7. Direitos do titular e canal de contato (remete à política geral)
- **Regras:** não inventar prazos, bases legais ou terceiros; usar `[PREENCHER: ...]` quando faltar informação; não copiar texto de uma ferramenta para outra sem checar a evidência.

> Os arquivos de conteúdo são independentes: A3.n de cada ferramenta rodam **em paralelo** sem conflito.

---

### Fase 4: Integração (A5 e A6 em paralelo)

**A5: Integrador de links**
- Link "Política de Privacidade" no **rodapé** de todas as páginas.
- Referência à política (e à da ferramenta correspondente, quando fizer sentido) nos **formulários e telas** que coletam dados pessoais.
- Referência no **banner de cookies**, se existir.
- Incluir **todas as URLs** (principal + cada ferramenta) no sitemap, gerado a partir do registro.
- **Saída:** pontos alterados e pontos de coleta não cobertos.

**A6: SEO e acessibilidade**
- `title`, `meta description`, `canonical` e `lang="pt-BR"` **por página**.
- Um único `h1` por página; hierarquia `h2/h3` coerente.
- Accordion: `aria-expanded`/`aria-controls` corretos, foco visível, teclado, leitor de tela, contraste AA.
- **Saída:** checklist aprovado/reprovado por item.

---

### Fase 5: Qualidade (A7)

- Rodar build, lint e testes; reportar falhas **antes** de corrigir.
- **Accordion:** abrir/fechar, vários grupos, teclado, abertura por âncora, estado inicial recolhido.
- **Links:** cada item da lista leva à página correta; sem 404; breadcrumbs e "voltar" funcionando.
- **Registro:** adicionar uma ferramenta de teste ao registro e confirmar que ela aparece na lista, na rota e no sitemap (e remover em seguida).
- Visual em desktop (~1280px) e mobile (~375px).
- `git diff --stat` para garantir que nada fora do escopo foi alterado.
- **Saída:** `docs/discovery/qa.md`.

---

### Fase 6: Revisão independente (A8)

- Agente novo, **sem acesso ao histórico** dos demais.
- Confere cada página de ferramenta contra seu `docs/discovery/ferramentas/<slug>.md`: afirmações sem evidência, placeholders restantes, inconsistências texto × código.
- Confere a conformidade com a estrutura mínima e com os requisitos do accordion (2.4).
- **Saída:** parecer `APROVADO` / `APROVADO COM RESSALVAS` / `REPROVADO` com lista de achados.

#### 🛑 Checkpoint 2: Revisão jurídica e publicação
Todos os textos (geral e de cada ferramenta) devem ser **revisados por profissional jurídico ou pelo Encarregado (DPO)** antes de ir ao ar. O Claude não substitui assessoria jurídica. Só então os placeholders são preenchidos e o deploy é feito.

---

## 7. Contrato de comunicação entre agentes

Prompt do orquestrador a cada microagente:

```
CONTEXTO: <1–3 linhas sobre o projeto e a fase>
OBJETIVO: <resultado único e verificável>
ENTRADAS: <arquivos/documentos a ler>
RESTRIÇÕES: <o que NÃO pode fazer; arquivos fora do escopo>
SAÍDA ESPERADA: <caminho do artefato + formato>
CRITÉRIO DE PRONTO: <como o orquestrador vai validar>
```

Retorno do microagente:

```
STATUS: concluído | bloqueado | parcial
ARTEFATOS: <caminhos>
DECISÕES TOMADAS: <lista curta>
PENDÊNCIAS / PERGUNTAS: <lista>
EVIDÊNCIAS: <comandos rodados, arquivo:linha>
```

---

## 8. Critérios de aceite (Definition of Done)

**Página principal**
- [ ] `/politica-de-privacidade` abre sem erros de console e segue o visual do site.
- [ ] As 14 seções mínimas estão presentes.
- [ ] Ao final da página existe a seção de políticas específicas com os grupos **recolhidos** por padrão.

**Accordion e navegação**
- [ ] Clicar em "Política de Privacidade de Ferramentas internas" expande para baixo e lista **Ferramenta de Postagem** e **Ferramenta de Envio de E-mails** (e as demais confirmadas); clicar de novo recolhe.
- [ ] Cada item é um link que abre a página correta da política.
- [ ] Funciona por teclado e leitor de tela; âncora `#ferramentas-internas` abre o grupo.
- [ ] Adicionar uma ferramenta exige apenas editar o registro e criar o arquivo de conteúdo.

**Páginas de ferramenta**
- [ ] Existe uma página para cada ferramenta do inventário, com a estrutura de 7 seções.
- [ ] Cada afirmação tem evidência em `docs/discovery/ferramentas/<slug>.md` ou está marcada como "a confirmar".

**Integração e qualidade**
- [ ] Link no rodapé em todas as páginas e nos pontos de coleta de dados.
- [ ] Todas as URLs no sitemap; metadata SEO por página.
- [ ] Build, lint e testes passando; nenhum arquivo fora do escopo alterado.
- [ ] Sem `[PREENCHER]` restante **ou** lista formal de pendências entregue ao responsável.
- [ ] Parecer do A8 sem itens críticos.
- [ ] Revisão jurídica/DPO concluída (Checkpoint 2).

---

## 9. Riscos e mitigação

| Risco | Impacto | Mitigação |
|---|---|---|
| Política de uma ferramenta descreve tratamento que não existe (ou omite o que existe) | Alto (jurídico) | A2.n por ferramenta com evidência + A8 independente + revisão jurídica |
| Textos copiados entre ferramentas sem adaptação | Alto | A3.n usa apenas o mapeamento da própria ferramenta; A8 compara |
| Lista de ferramentas incompleta | Médio | Confirmação explícita do inventário no Checkpoint 1 |
| Lista no accordion divergente das rotas/sitemap | Médio | Fonte única (registro) alimentando accordion, rotas e sitemap |
| Terceiros carregados só via tag manager não aparecem no código | Médio | Perguntar ao responsável pelo GTM no Checkpoint 1 |
| Stack com CMS (conteúdo fora do repositório) | Médio | A1 identifica; se necessário, entregar textos em Markdown para colar no CMS |
| Agentes editando os mesmos arquivos em paralelo | Médio | Lista de arquivos exclusiva por agente; A5 e A6 só após A4/A9 |
| Accordion inacessível | Médio | Requisitos 2.4 + checagem do A6 e do A7 |
| Placeholders esquecidos em produção | Alto | Critério de aceite + `grep "PREENCHER"` no QA |
| Política desatualizada após novas ferramentas/integrações | Médio | Processo: nova ferramenta que trate dados pessoais exige nova entrada no registro + política própria |

---

## 10. Pós-entrega (opcional)

- Novos grupos no accordion (ex.: Política de Cookies, Política para Clientes, Política de Produtos), apenas adicionando entradas ao registro.
- Banner/gestão de consentimento de cookies, se ainda não houver.
- Página de Termos de Uso, seguindo o mesmo fluxo.
- Canal formal para solicitações de titulares.
- Revisão periódica (semestral ou a cada nova ferramenta).

---

## 11. Prompt de partida para o orquestrador

```
Você é o orquestrador. Leia PLANO_POLITICA_PRIVACIDADE.md e execute-o fase a fase.
- Dispare A1, A2 e uma instância de A2.n por ferramenta em paralelo (Fase 1) e pare no
  Checkpoint 1 com resumo, inventário de grupos/ferramentas e perguntas em aberto.
- Não escreva código antes da confirmação do Checkpoint 1.
- Use o contrato da seção 7 em todos os prompts de microagentes.
- Mantenha uma lista de tarefas atualizada e relate bloqueios imediatamente.
- Ao final, entregue o parecer do A8, a lista de pendências e o resumo das alterações.
```
