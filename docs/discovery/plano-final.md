# Plano final: Central de Políticas de Privacidade

Branch: `feat/central-politica-privacidade`. Decisões do Checkpoint 1 (usuário):
- **Estrutura B:** manual, sem build, páginas na raiz (o `stamp-assets.sh` só carimba HTML da raiz).
- **i18n:** dicionário inline por página (precedente `about.html:436-551`), merge em `window.JCP_I18N` antes do `main.js`. Chave = texto EN exato.
- **Placeholders:** `[PREENCHER: ...]` autorizado; lista formal de pendências no Checkpoint 2.
- **Accordion:** vários grupos abertos ao mesmo tempo (`<details>` independentes).
- **Escopo de ferramentas:** apenas **Ferramenta de Postagem**. E-mails fora do escopo.
- **Acesso:** link no **rodapé de todas as páginas**. Idiomas: EN (base), PT-BR, DE.

## 1. Registro (lista única, manual)

| Grupo (id) | Título EN | Itens | Arquivo |
|---|---|---|---|
| `internal-tools` | Privacy Policy for Internal Tools | Social Posting Tool (Ferramenta de Postagem) | `privacy-social-posting-tool.html` |

Página principal: `privacy.html`. Âncora `privacy.html#internal-tools` abre o grupo.
Adicionar nova ferramenta no futuro: (1) novo `<li>` no `<details>` do grupo em `privacy.html`, (2) novo HTML na raiz, (3) texto no dicionário inline dessa página.

## 2. Arquivos e donos (sem sobreposição)

| Arquivo | Ação | Agente | Fase |
|---|---|---|---|
| `docs/qa/baseline/*` | criar | devops-qa-visual | Baseline |
| `docs/conteudo/privacy-geral.md` | criar (PT-BR + EN + DE) | redator-politicas #1 | 3 |
| `docs/conteudo/privacy-ferramenta-de-postagem.md` | criar (PT-BR + EN + DE) | redator-politicas #2 | 3 |
| `docs/discovery/design-tokens.md` | criar | frontend-senior | 3 |
| `privacy.html` | criar (modelo `contact.html`) | frontend-senior | 3 |
| `privacy-social-posting-tool.html` | criar | frontend-senior | 3 |
| `assets/css/style.css` | acrescentar só classes de accordion/prosa, usando tokens existentes | frontend-senior | 3 |
| `index/solutions/team/about/contact/portfolio.html` | **só** novo `<li>` no `footer-list` | frontend-senior | 4 |
| `assets/js/i18n.js` | **só** chave do rótulo do link do rodapé (PT/DE) | frontend-senior | 4 |
| `docs/qa/relatorio-qa.md` | criar | devops-qa-visual | 5 |
| `docs/revisao/parecer.md` | criar | revisor-independente | 6 |

Não alterar: `main.js`, `hero-motion.js`, `deploy.sh`, `stamp-assets.sh`, formulário de contato. Sem JS novo, sem dependências, sem novas fontes.

## 3. Regras de implementação

- Nova página parte de `contact.html` (head :3-12, header :50-69, hero :72-81, rodapé :135-165, scripts :175-176).
- Rodapé idêntico ao existente (inclui o novo `<li>` com padrão emoji + link).
- `lang`, `title` e meta description por página; `<h1>` único; um dicionário inline por página com EN/PT/DE.
- Parágrafos com `<a>`/`<strong>` no meio geram vários nós de texto, cada um com chave própria: manter o texto seccionado de forma que cada nó traduza (testar em navegador).
- Accordion: `<details>/<summary>`, foco visível, alvo de toque ≥44px, estado inicial recolhido; JS só se imprescindível (abertura por âncora precisa de JS: usar `:target`/script inline mínimo no próprio HTML, sem arquivo novo).
- Seletor de idioma existente deve traduzir a política; chaves ausentes caem em EN (verificar que não ocorre).

## 4. Critérios de aceite

- Link "Privacy Policy" no rodapé das 6 páginas existentes + 2 novas, nos 3 idiomas.
- 14 seções mínimas da política geral (plano §3, A3), textos nos 3 idiomas.
- Página da ferramenta com as 7 seções (plano §3, A3.n), cada afirmação com evidência em `docs/discovery/ferramentas/ferramenta-de-postagem.md` ou `[PREENCHER]`.
- Sem regressão visual nas páginas existentes (baseline × depois); sem erros de console.
- `grep PREENCHER` entregue como lista de pendências.
- `git diff --stat` só com os arquivos da tabela.

## 5. Fatos que os textos NÃO podem afirmar (sem evidência)

Razão social, DPO, retenção, base legal, país dos servidores, DPA com operadores, autorização para exibir nome/foto da equipe e do depoimento. Instagram: descrever como "em implantação", não como em produção. Formulário de contato: hoje abre o app de e-mail do visitante (`mailto:`); descrever assim e marcar o futuro endpoint como `[PREENCHER]`.
