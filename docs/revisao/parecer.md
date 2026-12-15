# Parecer — 2026-12-11

VEREDITO: APROVADO COM RESSALVAS

Escopo do veredito: a entrega **pode seguir para a revisão jurídica/DPO (Checkpoint 2)**. **Não pode ser publicada** no estado atual: há 2 achados Altos que bloqueiam o deploy (A1, A2) e 35 + 12 marcadores `[PREENCHER]`/`[AVALIAR GDPR]` visíveis ao público. Não há achado Crítico: nenhuma regressão visual, nenhum link interno quebrado, nenhum valor de design novo, nenhum dado inventado de razão social/DPO/retenção/base legal/país, e todos os placeholders estão listados abaixo.

**A revisão jurídica/DPO é obrigatória antes de publicar (CLAUDE.md, regra 6).** Este parecer não substitui assessoria jurídica.

## Achados

| # | Severidade | Onde (arquivo:linha) | Problema | Correção sugerida |
|---|---|---|---|---|
| A1 | Alto (bloqueia deploy) | `deploy.sh:16-24` × `docs/`, `CLAUDE.md`, `.claude/` | O rsync envia o diretório de trabalho inteiro e só exclui `.git`, `.gitignore`, `.github`, `.DS_Store`, `deploy.sh`, `stamp-assets.sh`, `/README.md`. `docs/`, `CLAUDE.md` e `.claude/` seriam publicados em `justcodepeople.com/docs/...`. Por exemplo, `docs/discovery/ferramentas/ferramenta-de-postagem.md` traz nomes de pessoas, a tarefa Jira EST-14, o host `*.hstgr.cloud` e **fragilidades de segurança** (token da Página visível nas execuções do n8n, aprovadores conferidos por nome e não por ID: linhas 4, 37-38, 59). O `.gitignore` não protege, porque o rsync lê o disco, não o git. Problema pré-existente, agravado pelos artefatos desta entrega. | Antes de qualquer `--apply`: acrescentar `--exclude 'docs/' --exclude 'CLAUDE.md' --exclude '.claude/'` em `deploy.sh` (alteração fora do escopo atual, precisa de aprovação) ou deixar esses arquivos fora da árvore enviada. Conferir com `./deploy.sh` em modo simulação que nada disso aparece na lista. |
| A2 | Alto (bloqueia deploy) | `privacy.html:12,300`; `privacy-social-posting-tool.html:12,181`; linhas `?v=` dos 6 HTML existentes | Cache-busting desatualizado. O `md5` atual é `style.css`=`7c9384b7` e `i18n.js`=`940cdd15`, mas todas as páginas apontam `?v=fb6d0991` e `?v=2c0ad064`. Com `max-age=604800`, quem já visitou o site recebe o CSS antigo (as páginas novas ficam sem `.policy*`: sem caixa de índice e sem estilo do accordion) e o i18n antigo (o rótulo do rodapé fica em EN nas 6 páginas antigas). O `deploy.sh:53-59` detecta e aborta, então não chega a ser publicado em silêncio. | Rodar `./stamp-assets.sh` e commitar junto. |
| M1 | Médio | `privacy.html:142` (e PT/DE em `:355`) | "Instagram (Meta): opens our profile, **which is being set up**." Não há evidência de que o **perfil público** @just.code.people esteja "em implantação": ele já tem link em todas as páginas. O "em implantação" do discovery é a **integração da Ferramenta de Postagem** com o Instagram (`ferramenta-de-postagem.md:16`). A fonte citada pelo redator (`plano-final.md:58`) foi aplicada ao contexto errado. | Remover "which is being set up" ou confirmar com o negócio. |
| M2 | Médio | `privacy.html:93,108,165-166` × `assets/js/main.js:120,205` | O texto diz que `jcp-lang` guarda "your choice" e que o site "saves your language choice". No código, `applyLanguage(detectLanguage())` roda no carregamento (`main.js:205`) e grava `localStorage` sempre (`main.js:120`), **mesmo sem o visitante escolher nada** (o valor vem de `navigator.language`). Isso importa para a análise de cookies e armazenamento local (ePrivacy/TTDSG §25 para visitantes da UE), junto com a frase `privacy.html:168` ("so we do not show a cookie banner"). | Descrever com exatidão: "o site guarda o idioma em uso (detectado do navegador ou escolhido por você) no primeiro acesso". O jurídico decide se a frase do banner (:168) se mantém. |
| M3 | Médio | `privacy-social-posting-tool.html:76` | Omissão possível: o mapeamento lista os escopos do app Slack com `users:read` e `users:read.email` (validação pendente; `ferramenta-de-postagem.md:39`). O texto público fala só em "Slack name or username". O redator registrou isso como pendência interna (`docs/conteudo/privacy-ferramenta-de-postagem.md:207`), mas a página pública não tem `[PREENCHER]` sobre o tema. | Acrescentar `[PREENCHER: confirmar se o app Slack lê e-mails/perfis dos membros (users:read.email)]` na seção 2 até a confirmação técnica. |
| M4 | Médio | `privacy-social-posting-tool.html:112` | "No post is published without approval from one of the people we authorize." O controle existe na fonte (Drive §6), mas a mesma fonte registra que os aprovadores são conferidos por nome/usuário e não por ID (`ferramenta-de-postagem.md:59`). A afirmação pública é mais forte que o controle documentado. | O técnico corrige a conferência por ID **ou** o jurídico suaviza a frase. Não expor a fragilidade na página. |
| M5 | Médio | `privacy-social-posting-tool.html:114` | "Access secrets are stored in the credentials area of the automation platform." A fonte registra que o token da Página aparece nos dados das execuções do n8n (`ferramenta-de-postagem.md:38,59`). A frase fica parcialmente contraditada. | Corrigir a exposição do token nas execuções antes de publicar, ou reescrever sem afirmar que os segredos ficam só ali. |
| M6 | Médio | `privacy-social-posting-tool.html:62,64,95` | Incoerência e lacuna: a ferramenta publica "on the **company's** social media" (:62), mas o canal LinkedIn é o **perfil pessoal** de uma pessoa da equipe, conectado por OAuth dessa pessoa (`ferramenta-de-postagem.md:15,37`). O titular desse perfil (e a credencial pessoal) não aparece entre os titulares da seção 2. O redator já sinalizou isso internamente (`docs/conteudo/privacy-ferramenta-de-postagem.md:211`). | Levar ao jurídico. No mínimo, trocar :62 por "on social media accounts used by the company" e incluir o titular do perfil pessoal na seção 2 ou um `[PREENCHER]`. |
| M7 | Médio | `privacy.html:234` (e `:414`) | O plano (`PLANO_POLITICA_PRIVACIDADE.md:176`) manda "**não** repetir telefone/WhatsApp sem confirmação". A política lista "Phone and WhatsApp: +49 157 54436602" como canal para exercer direitos. Não há confirmação registrada em `plano-final.md` (só a nota do redator em `docs/conteudo/privacy-geral.md:440`: "dado já público"). | Pedir à direção que confirme o +49 como canal de titulares, ou retirar da seção 13. |
| M8 | Médio | `contact.html:85-105` (não alterado) | O critério do plano "link nos **pontos de coleta**" (`PLANO_POLITICA_PRIVACIDADE.md:423`, §2.5 :173) não foi cumprido: o formulário segue sem aviso nem link de privacidade. A omissão foi uma decisão do `plano-final.md:36` ("Não alterar... formulário de contato"), mas continua como lacuna de conformidade. | Registrar como pendência formal: aviso curto com link para `privacy.html` junto ao botão "Send Message" (exige aprovação de escopo). |
| M9 | Médio | raiz do repo (sem `sitemap.xml`); `privacy.html:1-13` (sem canonical) | O plano pede sitemap com todas as URLs e `canonical` por página (`PLANO_POLITICA_PRIVACIDADE.md:174,349,424`). Nada foi criado, e `plano-final.md` não registra a decisão de dispensar. | Registrar a decisão (dispensado / adiado) ou criar o `sitemap.xml` em tarefa própria. |
| M10 | Médio | `privacy.html:2`, `privacy-social-posting-tool.html:2` | O HTML-fonte está só em EN. PT-BR e DE dependem de JavaScript (troca de nós de texto). Sem JS, ou para crawlers e arquivamento, a política em português (que o plano trata como obrigatória: `PLANO...md:42`) não existe como documento. | O jurídico avalia se a versão PT-BR precisa existir como HTML próprio, ou se a versão EN vinculante com tradução por JS é aceitável. Recomenda-se definir qual idioma prevalece. |
| B1 | Baixo | `privacy.html:243-244` | O texto chama o grupo de "Internal Tools" e o item de "Posting Tool", mas o `<summary>` é "Privacy Policy for Internal Tools" (:248) e o link é "Social Posting Tool" (:250). | Usar os mesmos rótulos do accordion. |
| B2 | Baixo | `privacy-social-posting-tool.html:65` | "has not been tested with real posts" expõe status interno sem necessidade para o titular. | Manter só "Instagram is not in use yet." |
| B3 | Baixo | `privacy-social-posting-tool.html:94` | Hostinger aparece como fato, mas foi inferido do nome do host (`ferramenta-de-postagem.md:48`). Na política geral está "to be confirmed" (`privacy.html:134`). Tratamento inconsistente. | Confirmar com a infraestrutura ou acrescentar "(to be confirmed)". |
| B4 | Baixo | `privacy-social-posting-tool.html:96` | Omite que, no fluxo do Instagram, as fotos sobem à Página do Facebook sem publicar (`ferramenta-de-postagem.md:27`), ou seja, a Meta recebe imagens não publicadas. | Acrescentar quando o Instagram entrar em produção. |
| B5 | Baixo | `privacy.html:215` | "Not made for children or teenagers": vem do posicionamento B2B, sem texto de evidência no site (o próprio redator classificou como evidência fraca em `docs/conteudo/privacy-geral.md:470`). | Validar com o jurídico. |
| B6 | Baixo | `privacy-social-posting-tool.html:128-133` | O modelo do plano (A9) pede data de atualização. Há só "Effective date", sem "Last update" (a política geral tem as duas). | Acrescentar "Last update: [PREENCHER]". |
| B7 | Baixo | `privacy.html:442` | `decodeURIComponent(location.hash...)` lança `URIError` com hash malformado (ex.: `#%E0`), gerando um erro de console. Não afeta o resto da página. | Envolver em `try/catch`. |
| B8 | Baixo | `privacy.html:54-67` vs `privacy-social-posting-tool.html:59-128` | Âncoras em PT na política geral (`#quem-somos`) e em EN na da ferramenta (`#what-it-is`). O plano previa `#ferramentas-internas`, trocado por `#internal-tools` (decisão registrada em `plano-final.md:17`). | Padronizar em uma língua (só cosmético). |
| B9 | Baixo | `privacy.html:313,316`; tradução DE | "Legal name" → DE "Firmenname" (melhor: "eingetragene Firma/Firmenbezeichnung"); PT "você pode pedir a nós" (:387) soa pouco natural. Não achei tradução que mude o sentido jurídico. O DE mantém "Social Posting Tool" em inglês (nome próprio). | Revisão de estilo por falante nativo/jurídico. |
| B10 | Baixo | `docs/qa/relatorio-qa.md:14` | O QA diz "66 + 22 ocorrências de [PREENCHER]" e "4 + 2 [AVALIAR GDPR]". Esses números são **linhas**. As ocorrências reais são 132 + 44 e 8 + 4 (texto EN no HTML + dicionário PT/DE). Não muda o veredito do QA. | Corrigir a métrica no relatório. |

## Placeholders restantes

Todos os marcadores aparecem no HTML visível (EN) e se repetem nas linhas do dicionário PT/DE. Total de ocorrências: `privacy.html` 132 `[PREENCHER]` + 8 `[AVALIAR GDPR]`; `privacy-social-posting-tool.html` 44 + 4.

**Identificação do controlador e DPO**
- Razão social: `privacy.html:78`; `privacy-social-posting-tool.html:125`
- Nome do Encarregado: `privacy.html:81`; canal do Encarregado: `privacy.html:82`; nome + canal: `privacy.html:235`, `privacy-social-posting-tool.html:124`

**Bases legais (LGPD art. 7)**
- `privacy.html:118` (contato), `:119` (idioma), `:120` (entrega do site), `:121` (antispam), `:122` (equipe/depoimento + autorização das pessoas exibidas), `:123` (buscadores)
- `privacy-social-posting-tool.html:86`
- Crianças, art. 14: `privacy.html:217`

**Terceiros, operadores e contratos**
- Igualdade produção × repositório (analytics/pixel/chat): `privacy.html:129`
- Unsplash, operador e país: `privacy.html:133`, `:153`
- Hospedagem: provedor, país e contrato: `privacy.html:134`, `:154`
- Provedor de e-mail e país: `privacy.html:135`, `:155`
- Contratos com operadores (DPA): `privacy.html:145`; `privacy-social-posting-tool.html:99`
- Provedor futuro do formulário: `privacy.html:106`

**Transferência internacional**
- País dos servidores do Google: `privacy.html:152`
- Mecanismo, LGPD art. 33: `privacy.html:156`
- n8n/Hostinger, Slack, LinkedIn, Meta: `privacy-social-posting-tool.html:98`

**Cookies e logs**
- Confirmar ausência de cookies em produção: `privacy.html:164`
- Cookies de Google Fonts/Unsplash/hospedagem: `privacy.html:169`
- Logs de servidor (existência, dados, prazo): `privacy.html:95`, `:177`

**Retenção e exclusão**
- Mensagens de contato: `privacy.html:176`; equipe/depoimento: `:179`
- Fila, log e execuções da ferramenta: `privacy-social-posting-tool.html:105`; procedimento de exclusão: `:106`

**Segurança e incidentes**
- Medidas técnicas e organizacionais: `privacy.html:188`
- Incidentes / ANPD, art. 48: `privacy.html:189`
- Acesso ao n8n e aos registros: `privacy-social-posting-tool.html:115`

**Direitos e vigência**
- Prazo de resposta: `privacy.html:208`
- Vigência: `privacy.html:224`; `privacy-social-posting-tool.html:131`
- Última atualização: `privacy.html:225`

**Escopo da ferramenta**
- Uso exclusivamente interno: `privacy-social-posting-tool.html:68`
- Dados de terceiros em textos/imagens e autorização: `privacy-social-posting-tool.html:74`

**[AVALIAR GDPR]**
- `privacy.html:159` (art. 3(2), transferência UE→BR, Google Fonts para visitantes da UE)
- `privacy.html:210` (direitos, representante na UE art. 27, autoridade de controle)
- `privacy-social-posting-tool.html:132` (dados de pessoas na UE em posts)

## Verificado / Não verificado

**Verificado (com comando ou leitura direta)**
- `git status` / `git diff --stat`: só `about, contact, index, portfolio, solutions, team` (+1 linha cada, o `<li>🔒 <a href="privacy.html">Privacy Policy</a></li>`), `assets/css/style.css` (+77, só no fim, seletores `.policy*`), `assets/js/i18n.js` (+2, chave `'Privacy Policy'` PT e DE). 85 inserções, 0 remoções. Não rastreados: `privacy.html`, `privacy-social-posting-tool.html`, `CLAUDE.md`, `docs/`. `main.js`, `deploy.sh` e `stamp-assets.sh` estão intactos. Bate com a matriz do `plano-final.md` §2.
- Rodapé: o bloco `<footer>` tem md5 idêntico nas 8 páginas; o link aparece 1 vez em cada uma.
- `<head>` e `<header>` das páginas novas = `contact.html` (diferem só em `title`/`description`; o JSON-LD foi omitido de propósito). Mesmas fontes (Google Fonts Inter), mesmo CSS, mesmos scripts. Nenhuma dependência, CDN ou fonte nova.
- CSS novo: nenhum hex, `rgb()` ou `font-family` novo. Usa os tokens existentes (`--radius-sm/md`, `--shadow-card`, `--color-*`), o breakpoint existente 960px e `pointer: coarse`. Valores como 820px, 96px, `clamp(1.6rem…)`, `3px solid` e `0.15s` já existiam no CSS do HEAD.
- Accordion: `<details>/<summary>` sem `open` (recolhido) e sem `name` (vários abertos possíveis), `id="internal-tools"`, link para `privacy-social-posting-tool.html` (o arquivo existe). Script inline abre pela âncora; sem JS abre por clique. Foco visível no CSS.
- Estrutura: política geral com as 14 seções na ordem do plano; ferramenta com as 7 seções + "Updates". Breadcrumb e "voltar" presentes.
- i18n: script próprio (vm do Node) extraiu todos os nós de texto e atributos traduzíveis das 2 páginas novas e conferiu contra `i18n.js` + dicionário inline. **Nenhuma string de conteúdo sem chave PT/DE**. Só faltam marca, e-mail, telefone, emojis e "Language / Idioma / Sprache" (iguais ao site). `title` e `description` têm entrada em `I.meta`. Única string idêntica ao EN em DE: "Social Posting Tool" (nome próprio).
- Dados da empresa: CNPJ, endereço e e-mail idênticos ao `CLAUDE.md` nas duas páginas.
- Afirmações × código: formulário via `mailto` (`main.js:18,322-328`); honeypot (`main.js:318`); `localStorage jcp-lang` (`main.js:120,132`, ver M2); Google Fonts (`privacy.html:9-11`); ausência de analytics no repo. Batem com o texto, exceto M2.
- Exposição indevida na página pública da ferramenta: nenhum nome de pessoa, ID, URL interna, token ou fragilidade (o redator separou isso em "pendências internas"). Ressalvas: B2 e o perfil pessoal (M6).
- `target="_blank"` nas páginas novas: só o botão WhatsApp, com `rel="noopener noreferrer"`. Nenhum segredo nas páginas novas.
- QA por amostragem: `screenshots/privacy-accordion-aberto-1280.png` (accordion aberto, foco visível, link listado, rodapé com o padrão do site) e `screenshots/i18n-privacy-social-posting-tool-de-1280-topo.png` (menu, hero e título em DE) conferem com o relatório. Afirmação "diff de 1 linha por página / 85 inserções" conferida. Contagem de placeholders do QA imprecisa (B10).

**Não verificado**
- Execução em navegador por mim (não rodei o site; usei as evidências do QA e a leitura do código).
- Site em produção (cookies, headers, igualdade com o repositório).
- O documento-fonte da ferramenta (Drive "SOC Redes Sociais") e a configuração real do n8n/Slack/Meta. O mapeamento declara que nada foi verificado contra a configuração, então **todo o texto da ferramenta depende de uma fonte única não auditada**.
- Correção jurídica dos textos (art. 18, art. 7, GDPR) e qualidade nativa do alemão.
- Declarado como não verificado pelo QA (`relatorio-qa.md:73-81`): links externos; regressão das páginas existentes fora de 1280/768/375; menu aberto e dropdown nas páginas existentes; zoom real; Safari/Firefox, aparelhos reais e leitor de tela real; contraste sobre o hero; conteúdo jurídico; efeito do `max-age` em produção; vários grupos abertos na UI (só existe 1 grupo).

## Pendências para o jurídico/DPO

1. Preencher todos os itens da seção "Placeholders restantes" e remover os marcadores (inclusive as notas em português que hoje aparecem nas versões EN/DE).
2. Definir a base legal de cada finalidade (política geral §4 e ferramenta §3), inclusive para exibir nome e foto da equipe (`team.html`, `about.html`) e do depoimento (`index.html:251-267`), com prova de autorização.
3. GDPR: aplicabilidade (art. 3(2)), representante na UE (art. 27), mecanismo de transferência, Google Fonts remoto para visitantes da UE e o `localStorage` gravado sem ação do usuário (M2), que afeta a frase "não mostramos banner" (`privacy.html:168`).
4. Ferramenta de Postagem: uso do **perfil pessoal** do LinkedIn de um colaborador (M6); possível leitura de e-mails dos membros do Slack (M3); se as afirmações de segurança (M4, M5) podem ser feitas enquanto as fragilidades documentadas não forem corrigidas; autorização de pessoas citadas ou retratadas em posts.
5. Canal de titulares: confirmar e-mail oficial/DPO e se o +49 entra como canal (M7); prazo de resposta.
6. Aviso de privacidade no formulário de contato (M8) e o provedor futuro do formulário.
7. Idioma vinculante da política e necessidade de versão PT-BR em HTML (M10).
8. Retenção (mensagens, logs, fila/log/execuções do n8n) e procedimento de incidentes (art. 48).
9. Antes do deploy, fora do jurídico, com o técnico: resolver A1 (excluir `docs/`, `CLAUDE.md`, `.claude/` do rsync) e A2 (`./stamp-assets.sh`).
