# Mapeamento de stack — justcodepeople.com (modo `stack`)

Data: 2026-12-11. Somente leitura do repositório `/home/estagio01/Documents/jcp` (branch `feat/central-politica-privacidade`). Caminhos relativos à raiz do repo.

## 1. Resumo da stack

| Item | Achado | Evidência | Confiança |
|---|---|---|---|
| Tipo | Site estático, HTML/CSS/JS puro, sem build step | README.md:3, README.md:~50 ("Não há build step") | alta |
| Framework/CMS | Nenhum. (O site em produção é um bundle Vite da Hostinger Horizons; este repo é a reconstrução à mão) | README.md:5-7 | alta |
| Gerenciador de pacotes | Nenhum (sem package.json; .gitignore lista `node_modules/` por precaução) | `git ls-files` (sem package.json); .gitignore | alta |
| Scripts build/test/lint | Não existem. Há `stamp-assets.sh` (carimba `?v=<md5 8 chars>` em CSS/JS) e `deploy.sh` | stamp-assets.sh:1-40; deploy.sh:1-60 | alta |
| Deploy | `deploy.sh`: rsync via SSH para Hostinger (`domains/justcodepeople.com/public_html/`); padrão é simulação, `--apply` envia; exclui `.git`, `deploy.sh`, `stamp-assets.sh`, `/README.md` (a pasta `docs/` e `.claude` NÃO estão na lista de exclusão: a confirmar, ver Pendências) | deploy.sh:2-3, 10-12, 14-24 | alta |
| CI | Não há `.github/` (apenas citado em exclude) | `git ls-files`; deploy.sh:18 | alta |
| Cache | Servidor manda `cache-control: max-age=604800`; por isso `?v=hash` nos assets; deploy.sh aborta se o carimbo estiver desatualizado | stamp-assets.sh:4-9; deploy.sh:50-60 | alta |

## 2. (e) Páginas e estrutura de pastas

Todos os `.html` (todos na raiz, versionados): `index.html` (324 linhas), `solutions.html` (360), `team.html` (199), `about.html` (553), `contact.html` (178), `portfolio.html` (232). Não há HTML em subpastas.

```
/ index.html solutions.html team.html about.html contact.html portfolio.html
  deploy.sh stamp-assets.sh README.md .gitignore CLAUDE.md docs/ .claude/
  assets/css/style.css   (1177 linhas; único CSS)
  assets/js/i18n.js (484) main.js (364) hero-motion.js (53)
  assets/images/{hq,projects,projects/previews,team,tech}/  (+README.md)
```
- CSS único: `assets/css/style.css`. JS: `i18n.js` (dicionário), `main.js` (lógica), `hero-motion.js` (importado dinamicamente por main.js:361).
- Imagens locais em `assets/images/*`; fotos de banco carregadas de `images.unsplash.com` (ex.: about.html:331); README.md seção Imagens.
- Fonte: Google Fonts "Inter" 300-800 via `<link>` em todos os HTML (ex.: contact.html:9-11) e `--font-sans` (style.css:31).
- Obs.: `portfolio.html` tem âncoras por projeto (`portfolio.html#id`, portfolio.html:52-53) e `?v=` nos 3 assets em todas as páginas (hashes atuais: css `fb6d0991`, i18n `2c0ad064`, main `ff0e9f71`; ex.: contact.html:12,175,176).

## 3. SEO / metadados

| Item | Estado | Evidência |
|---|---|---|
| `sitemap.xml` | Não existe | `ls` na raiz (inexistente) |
| `robots.txt` | Não existe | idem |
| favicon | Inline SVG data-URI ("JCP" azul `#2563eb`) em todas as páginas; sem arquivo .ico | contact.html:8 (e linha 8 das demais) |
| `<link rel="canonical">`, `og:*`, `hreflang` | Nenhum em nenhuma página | grep sem resultados |
| JSON-LD | Presente em contact, index, about, team, solutions (linha 13); ausente em portfolio.html. Contém taxID/endereço/telefone | contact.html:13-46; grep |
| `<title>` e `meta description` | Um por página, em inglês, traduzidos via `I18N.meta` | contact.html:6-7; i18n.js:21-59 |

## 4. (a) i18n — como funciona (detalhado)

**Modelo: tradução no cliente, por substituição de texto, chaveada pelo TEXTO EM INGLÊS.** Não há arquivos por idioma, nem URLs por idioma (`/pt/`), nem atributos `data-i18n`.

1. **Dicionário** `assets/js/i18n.js` define `window.JCP_I18N` (i18n.js:11) com:
   - `languages`: `[{code:'en',htmlLang:'en',flag,short,label}, {pt,'pt-BR'}, {de,'de'}]` (i18n.js:14-18).
   - `meta`: título e meta description por página, chave = texto EN, valor `{pt,de}` (i18n.js:21-59).
   - `pt: {...}` (i18n.js:62-~272) e `de: {...}` (i18n.js:~275-484): `'English exact text': 'tradução'`. Comentário de regras: i18n.js:1-9 ("keys are the ENGLISH source strings exactly as they appear in the HTML... no entry = stays in English").
2. **Snapshot** (main.js:55-82): ao carregar (`DOMContentLoaded`, main.js:4), `snapshot()` percorre TODOS os nós de texto do `<body>` (TreeWalker), guarda `original` = texto aparado (`trim`) + espaços antes/depois; também guarda atributos `placeholder`, `alt`, `aria-label`, `title` (main.js:36, 75-81).
3. **Aplicação** (`applyLanguage`, main.js:91-127): para cada nó troca `nodeValue` por `t(original, lang)`; `t()` retorna o original se não houver chave (main.js:85-89; fallback EN seguro). Atualiza `document.title`, `meta[name=description]` (via `I18N.meta`, chave = título/descrição EN originais; main.js:101-108) e `<html lang>` (main.js:109). Dispara evento `jcp:lang` (main.js:126; usado pelo carrossel, main.js:274). Reconstrói o href do botão WhatsApp com a mensagem no idioma (main.js:122-125).
4. **Exclusões**: tags SCRIPT/STYLE/NOSCRIPT/SVG, qualquer elemento com `translate="no"` (ex.: rótulo "WhatsApp", contact.html:172) e `.lang-switch`/`.lang-switcher` (main.js:46-53).
5. **Seletores de idioma** (dois, sincronizados):
   - Cabeçalho: `<button class="lang-switch">🇺🇸 EN</button>` em `.header-actions` (contact.html:64); main.js transforma em dropdown listbox (`.lang-menu`, `li[data-lang]`; main.js:140-196). Rótulo/ARIA: "Language / Idioma / Sprache" (main.js:158).
   - Rodapé: radios `<input type="radio" name="lang" data-lang-select value="en|pt|de">` dentro de `.lang-options` (contact.html:156-161); listener `change` em main.js:198-203. Os rótulos dos radios ("🇺🇸 English", "🇧🇷 Portuguese (BR)", "🇩🇪 German") são chaves do dicionário (i18n.js:75-77).
6. **Persistência e detecção**: `localStorage['jcp-lang']` (main.js:35, 120, 132). Ordem: valor salvo > `navigator.language` (`pt*`→pt, `de*`→de) > `en` (main.js:129-138). **Sem cookie.** Preferência vale em todas as páginas (mesma origem). Sem parâmetro de URL.
7. **Consequências práticas** (para a Central de Privacidade):
   - Qualquer HTML novo que carregue `i18n.js` + `main.js` na mesma ordem herda seletor, persistência, tradução de menu/rodapé (strings compartilhadas já existentes) automaticamente.
   - **Texto com marcação inline** (`<a>`, `<strong>`, `<br>` no meio de um parágrafo) vira VÁRIOS nós de texto, cada um precisa de chave própria; texto antes/depois da tag é traduzido separadamente. Recomenda-se parágrafos sem marcação inline ou fragmentados de propósito. (Dedução do código de main.js:55-74; a confirmar com teste visual.)
   - Chave deve casar com o texto do nó **depois de `trim`**, sem entidades (`&amp;` escrito `&`; i18n.js:6-7). Pontuação/espaços internos devem ser idênticos.
   - Traduzir só ocorre após o JS rodar: a página carrega em EN e troca (flash) — comportamento já existente.
   - Texto jurídico em EN/PT/DE: toda string longa viraria chave EN no dicionário global; nada impede, mas inflará `i18n.js`, carregado em todas as páginas.
8. **Precedente de dicionário por página (útil!)**: `about.html:436-551` carrega `i18n.js` e depois um `<script>` inline que mescla linhas `[EN, PT, DE]` em `window.JCP_I18N.pt/.de` (sem sobrescrever chaves existentes) e em `I.meta`, ANTES de `main.js` (about.html:437-441, ~547-551). Portfolio comenta que novos textos vão em `assets/js/i18n.js` (portfolio.html:52-54). Padrão alternativo para páginas de política: arquivo JS próprio (ex. `assets/js/i18n-privacy.js`) carregado entre `i18n.js` e `main.js` — **proposta, requer aprovação** (CLAUDE.md regra 5; é novo arquivo, não nova dependência).
9. **Textos do rodapé já traduzidos** (chaves existentes em i18n.js, valem para todo HTML): `'Specialized Salesforce Solutions'` (:66), `'Contact Information'` (:74), `'🇺🇸 English'`… (:75-77), `'© 2026 Just Code People. All rights reserved.'` (:78; DE na seção `de`, ~linha 140). `'Language / Idioma / Sprache'` (h4 do rodapé) não aparece como chave (nome já multilíngue; a confirmar). `'Contact'`, `'Home'`, etc. existem (:67-72). Não há chave para "Privacy"/"Privacidade"/"Datenschutz" (`grep -i Privacy` em i18n.js: 0 resultados).

## 5. (b) Rodapé — estrutura exata

O rodapé é **copiado em cada HTML**, sem include/JS. Os 6 blocos `<footer>…</footer>` são **byte a byte idênticos** (md5 igual dos 6; `diff index.html × contact.html` vazio).

Linhas por arquivo (`<footer>` → `footer-list` → `</ul>` → `.footer-bottom`):

| Arquivo | `<footer>` | `ul.footer-list` | fecha `</ul>` | `.footer-bottom` |
|---|---|---|---|---|
| index.html | 281 | 293 | 299 | 310 |
| solutions.html | 317 | 329 | 335 | 346 |
| team.html | 156 | 168 | 174 | 185 |
| about.html | 396 | 408 | 414 | 425 |
| contact.html | 135 | 147 | 153 | 164 |
| portfolio.html | 189 | 201 | 207 | 218 |

Estrutura (ref. contact.html:135-165):
```html
<footer class="site-footer">
  <div class="container footer-top">            <!-- grid 3 colunas -->
    <div class="footer-brand"> logo + <p class="tagline"> + <p class="cnpj"> </div>
    <div> <h4>Contact Information</h4>
      <ul class="footer-list">
        <li>✉️ <a mailto>…</a></li> <li>📞 wa.me</li> <li>🌐 site</li> <li>📷 instagram</li> <li>💼 linkedin</li>
      </ul> </div>
    <div> <h4>Language / Idioma / Sprache</h4> <div class="lang-options"> 3 radios </div> </div>
  </div>
  <div class="footer-bottom">© 2026 Just Code People. All rights reserved.</div>
</footer>
```
CSS do rodapé: style.css:286-306 (`.site-footer` fundo `--color-primary-darker`, texto `#cbd5e1`; `.footer-top` grid `1.3fr 1fr 1fr`, gap 2.5rem; `.footer-list` flex coluna gap .75rem; `.footer-list li` flex com ícone emoji; `.footer-bottom` centralizado, borda superior, 0.85rem, cor `#93c5fd`). Em <=960px vira 1 coluna (style.css:625); alvos de toque 44px (style.css:670-678); em <=720px padding-bottom extra por causa do botão WhatsApp flutuante (style.css:686-689).

**Opções de inserção do link "Privacy Policy Center"** (decisão do orquestrador; nenhuma exige CSS novo, exceto a 3):
1. **Novo `<li>` em `ul.footer-list`** (padrão "emoji + link", ex.: `<li>🔒 <a href="privacidade.html">…</a></li>`) após o LinkedIn: herda estilo, alvos de toque e responsividade. Menor risco. Rótulo vira nova chave i18n. Só que a coluna é "Contact Information" (semântica fraca).
2. **Link dentro de `.footer-bottom`** junto ao copyright (precisa de pequeno CSS ou sobra de nó de texto: o copyright é um único nó de texto traduzido como chave, i18n.js:78; adicionar `<a>` mudaria o nó e quebraria a chave se misturado no mesmo texto — manter o © num `<span>` próprio).
3. **Nova coluna/linha** (grid `1.3fr 1fr 1fr` precisaria virar 4 colunas, alteração de CSS e de breakpoints).
Qualquer opção exige editar **os 6 HTML** (rodapé idêntico) e depois novas páginas da Central e das políticas (que devem copiar o mesmo rodapé).

## 6. (c) CSS, tokens, fontes, breakpoints, JS compartilhado

- **Tokens** (`:root` style.css:6-41): `--color-primary #2563eb`, `-dark #1d4ed8`, `-darker #1e40af` (rodapé/CTA), `--color-hero #0b1220`, `--color-navy #0f172a`, `--color-navy-soft #1e293b`, `--color-text #020817`, `--color-text-muted #475569`, `--color-text-soft #64748b`, `--color-bg #fff`, `--color-bg-alt #f8fafc`, `--color-bg-tint #eff6ff`, `--color-border #e2e8f0`, acentos blue/purple/green/orange, whatsapp `#128c7e`; `--font-sans` "Inter" + fallbacks (:31); `--container-width 1180px` (:35); raios `0.5/1/1.5rem/9999px`; sombras `--shadow-card`, `--shadow-lift` (:36-41). Segundo `:root` com `--color-on-dark-muted #cbd5e1` etc. em style.css:918+.
- **Layout base**: `.container` 1180px + padding 0 24px (:62-67); `.section` padding 88px 0 (56px <=720px) (:69, 634-639); `.section-alt` (#f8fafc), `.section-tint`, `.section-dark` (:70-71, 1087); `.section-head` centrado max 640px (:73-75); `.hero` escuro com 3 `.hero-glow` + `.hero-eyebrow` + `h1` + `p.lead` (:189-199, 753, 813); `.card` branco, borda, radius-md, hover sobe 6px (:209-220); `.btn`, `.btn-primary`, `.btn-link` (:87-109); `.cta-band` (:274).
- **Breakpoints** (`max-width`): **1010px** (menu hambúrguer, style.css:592), **960px** (grids→2/1 coluna, footer 1 coluna, alvos 44px; :426,446,622,654,670), **720px** (`.section` 56px, padding p/ WhatsApp; :431,556,634,686), **560px** (:455,657, hifenização h1-h3 :643), **480px**, **380px**, **360px** (:644). Também `(pointer: coarse)`, `(hover:hover)`, `prefers-reduced-motion` (:477, 562, 806, 866-868, 909).
- **JS compartilhado** (`main.js`): i18n (acima), carrossel `[data-carousel]` (:208-277), menu mobile `.nav-toggle` → `.site-header.nav-open` (:279-288), destaque de link ativo em `.main-nav a` comparando `href` com `location.pathname` (:290-297; a página de privacidade não está no menu, não ganhará destaque), formulário de contato (:299-349; só existe em contact.html), parallax do hero via `#hero` + `.hero-glow` (:352-364; falha silenciosa).
- Scripts no fim do `<body>`: `i18n.js?v=…` depois `main.js?v=…` (ex. contact.html:175-176). Botão flutuante WhatsApp em toda página (contact.html:170-173; CSS :1141-1169).
- `stamp-assets.sh` carimba os 3 assets em `*.html` da RAIZ (stamp-assets.sh:~36-40: `for f in *.html`): páginas novas **devem ficar na raiz** e usar os caminhos exatos `assets/css/style.css`, `assets/js/i18n.js`, `assets/js/main.js` para serem carimbadas. Subpastas quebrariam caminhos relativos e o carimbo. Se for criado um JS novo (i18n de política), o script precisa ser estendido (alteração fora do escopo atual, requer aprovação).

## 7. (d) Página-modelo e componente accordion

- **Accordion/details existente: NENHUM.** `grep -i "<details|<summary|accordion|faq"` em `*.html` e `assets/js` retorna 0; no CSS só há `.project-details` (style.css:504-508), que é bloco estático, não expansível. O componente accordion terá de ser criado (CSS novo + preferencialmente `<details>/<summary>` nativo, sem JS; precisa seguir tokens existentes). O padrão visual mais próximo para as linhas é `.card` (style.css:209-221) ou `.card--compact` (:1049-1051).
- **Página-modelo recomendada para a Central e as políticas: `contact.html`** (menor e mais simples; header, hero e rodapé padrão; um único `<main>` sem JSON-LD complexo nem carrossel; scripts i18n+main só). Estrutura a copiar: `<head>` (contact.html:3-12, sem o JSON-LD das linhas 13-46, ou trocá-lo por um específico), header (:50-69, nav sem item ativo para as políticas), `<main><section class="hero" id="hero">` com 3 glows + `hero-eyebrow` + `h1` + `p.lead` (:71-81), `<section class="section …">` com `.container` (:83-), rodapé (:135-165), botão WhatsApp (:167-173), scripts (:175-176). Texto corrido: usar `.container` + `.about-copy`/parágrafos como em about.html:79-96 (`about.html` é melhor referência de PROSA em seções `.section` / `.section-alt` alternadas, mas é longa; `contact.html` é melhor esqueleto).
- Atenção em `contact.html`: tem o `<section class="section section-aura">` e `.contact-layout` (grid) com padding extra mobile (style.css:687); não copiar `.contact-layout`. `main > .section:last-child` recebe padding-bottom extra em mobile (:687), então a última seção de cada página deve ser `.section`.
- Página-modelo para i18n com dicionário por página: `about.html:436-551`.

## 8. Dados relevantes (apenas o que afeta a tarefa)

- Formulário: `contact.html:85-106`; `CONTACT_ENDPOINT = ''` (main.js:18) → hoje usa `mailto:` (main.js:322-329), sem envio a servidor/terceiro; ao configurar endpoint o texto cita Formspree/Basin/Netlify como exemplos (main.js:13-16), **não ativo**.
- Terceiros em requisição: Google Fonts (preconnect+CSS em todas as páginas), Unsplash (imagens, about.html:331 e mais; total de 24 ocorrências de googleapis/unsplash nos HTML), `wa.me`, Instagram, LinkedIn (links). Sem analytics, pixel ou cookie encontrados nos `<script>` listados (apenas i18n.js, main.js, hero-motion.js; cada HTML só carrega esses). Isso pertence ao modo `dados-gerais`, não foi aprofundado.
- `localStorage['jcp-lang']` é o único armazenamento local (main.js:35,120,132). Sem banner de cookies.

## 9. A confirmar / pendências

1. **Nome/URL da página principal** (`privacidade.html`? `privacy-center.html`? O plano cita `/politica-de-privacidade`) e das políticas filhas; o site usa nomes em inglês (`solutions.html`, `about.html`). A decidir.
2. **Onde no rodapé** (opções 5.1-5.3). Recomendação: 5.1 (novo `<li>`) por não exigir CSS; decisão do orquestrador/dono.
3. **Estratégia de tradução do texto das políticas**: (a) adicionar tudo a `assets/js/i18n.js`, (b) bloco inline por página como em about.html:436-551, ou (c) novo arquivo JS por idioma/por política (requer ajustar `stamp-assets.sh` e deploy). Validar com teste visual que parágrafos com `<a>` inline são traduzidos corretamente (ver 4.7).
4. **Accordion**: não existe; confirmar uso de `<details>/<summary>` nativo (sem JS) e que a tradução de `<summary>` funciona (nós de texto são varridos, deve funcionar; não testado em navegador).
5. `deploy.sh` não exclui `docs/`, `CLAUDE.md` nem `.claude/` do rsync (deploy.sh:14-24): relatórios internos em `docs/` (inclusive discovery com dados) seriam publicados com `--apply`. Confirmar se deve-se adicionar `--exclude` (fora do escopo desta tarefa; só sinalizo).
6. Ausência de `canonical`, `hreflang`, `sitemap.xml`, `robots.txt`: confirmar se as novas páginas devem entrar em um sitemap (inexistente).
7. `'Language / Idioma / Sprache'` (h4 do rodapé) não está no dicionário; presumivelmente intencional. Confirmar.
8. portfolio.html não tem JSON-LD; página de privacidade provavelmente também não precisa. A confirmar.
9. Não executei o site em navegador; comportamento visual/JS acima vem da leitura de código (confiança alta para fatos de código, média para efeitos em runtime).

## Limitações
Sem execução em navegador (nenhum teste visual); sem inspeção do servidor Hostinger (headers de cache, redirects, URLs sem `.html`). Numeração de linhas aproximada (`~`) onde indicado.
