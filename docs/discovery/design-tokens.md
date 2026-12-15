# Design tokens - justcodepeople.com (auditoria para a Central de Privacidade)

Data: 2026-12-11. Somente leitura do site existente. Linhas = `assets/css/style.css` salvo indicação. Linhas 1-1176 são o CSS original; 1177-1254 é o bloco `.policy*` novo.

## 1. Arquivos e ordem de carregamento
Ordem no `<head>` (contact.html:4-12): charset, viewport, `<title>`, meta description, favicon SVG data-URI (:8), preconnect Google Fonts (:9-10), CSS Inter 300-800 (:11), `assets/css/style.css?v=fb6d0991` (:12).
Fim do `<body>` (contact.html:175-176): `assets/js/i18n.js?v=2c0ad064`, depois `assets/js/main.js?v=ff0e9f71`. `hero-motion.js` é importado dinamicamente por main.js (:361). Único CSS: style.css. Sem imagens nas páginas de política.
Padrão de dicionário por página: about.html:436-551 (script inline entre i18n.js e main.js).

## 2. Cores (`:root` :6-41 e :918-924)
| Token / valor | Papel | Linha |
|---|---|---|
| `--color-primary #2563eb` | links/botões, destaque, borda hover, foco | :8 |
| `--color-primary-dark #1d4ed8` | hover de botão | :9 |
| `--color-primary-darker #1e40af` | fundo do rodapé / faixa CTA | :10, :287 |
| `--color-hero #0b1220` | fundo do hero | :11, :189 |
| `--color-navy #0f172a`, `--color-navy-soft #1e293b` | hero overlay, botão escuro | :12-13 |
| `--color-text #020817` | texto base, títulos | :14, :50 |
| `--color-text-muted #475569` | texto secundário (parágrafos de card) | :15, :221 |
| `--color-text-soft #64748b` | legendas | :16 |
| `--color-bg #ffffff`, `--color-bg-alt #f8fafc`, `--color-bg-tint #eff6ff` | fundos | :17-19 |
| `--color-border #e2e8f0` | bordas | :20 |
| `#cbd5e1` / `--color-on-dark-muted` | texto no rodapé e lead do hero | :199, :287, :919 |
| `#93c5fd` / `--color-on-dark-accent` | eyebrow do hero, copyright | :813-820, :923 |
| `#334155` | links do menu | :148 |
| literais `#fff` | fundo de card/botão/lang-switch (equivale a `--color-bg`) | :100-103, :153, :210 |
Acentos (azul, roxo, verde, laranja), WhatsApp `#128c7e`/`#0e7a6d`: :22-28; não usados nas páginas de política.

## 3. Tipografia
- Família: `--font-sans` "Inter" + fallbacks (:31); body `line-height 1.55` (:47-55), antialiased.
- h1-h4: `font-weight 700`, `letter-spacing -0.02em`, `margin 0 0 0.5em` (:60); h5/h6 não são estilizados (não existem no site).
- h1 do hero: `clamp(2.2rem, 6.2vw, 3.75rem)`, `line-height 1.1` (:198); em <=720px `clamp(2rem, 9vw, 2.4rem)` (:632); <=360px 2rem (:645).
- h2 de seção: `.section-head h2 clamp(1.75rem, 4.4vw, 2.4rem)` (:74); <=360px 1.5rem (:646). h3 de card 1.15rem (:220).
- Lead do hero: `clamp(1rem, 2.2vw, 1.2rem)`, `line-height 1.7`, `#cbd5e1` (:199). Eyebrow do hero 0.75rem/700/0.12em uppercase (:813-820).
- Parágrafo em card: `--color-text-muted`; parágrafo de seção 1.125rem (:75).
- Links: `a` herda cor, sem sublinhado (:57); `.btn-link` primary, 600, sublinha no hover (:109-110).
- Rodapé: itens 0.92rem; h4 1rem branco; copyright 0.85rem (:294-306).
- Hifenização de h1-h3 <=560px (:643); `body { overflow-wrap: break-word }` (:50).

## 4. Espaçamento e layout
- `.container`: `max-width var(--container-width) 1180px`, `padding 0 24px`, centrado (:62-67).
- `.section`: `padding 88px 0` (:69); 56px em <=720px (:634-638); `main > .section:last-child` padding-bottom 96px em <=720px (:687).
- `.hero`: `padding clamp(96px,13vw,168px) 0 clamp(80px,11vw,132px)` (:189-199); `.hero-inner max-width 760px` (:197).
- Raios: `--radius-sm .5rem`, `-md 1rem`, `-lg 1.5rem`, `-full 9999px` (:36-39). Sombras: `--shadow-card` (:40), `--shadow-lift` (:41).
- Header sticky `top 0; z-index 50`, altura ~72px (logo-badge 44px + 14px*2) (:113-131).
- Card: branco, borda 1px `--color-border`, `--radius-md`, `padding 2rem 1.75rem`, `--shadow-card` (:209-221).
- Footer grid `1.3fr 1fr 1fr`, gap 2.5rem (:288); 1 coluna <=960px (:625).

## 5. Componentes
- Menu: `.site-header > .container.header-inner > a.logo + nav.main-nav + .header-actions (button.lang-switch + a.btn-outline) + button.nav-toggle` (contact.html:50-69; CSS :113-185). Hambúrguer <=1010px (:592-620); `main.js:279-288` alterna `.nav-open` e `aria-expanded`; `main.js:290-297` marca `.active` pelo `href`. As páginas de política não estão no menu.
- Botões: `.btn`, `.btn-primary`, `.btn-outline`, `.btn-link` (:87-110, :163-174).
- Hero: `section.hero#hero > 3x .hero-glow(.hero-glow-N) aria-hidden + .container.hero-inner > span.hero-eyebrow + h1 + p.lead` (contact.html:72-81).
- Rodapé: `.site-footer > .container.footer-top (.footer-brand, h4+ul.footer-list, h4+.lang-options) + .footer-bottom` (contact.html:135-165); ícones = emoji + link; ver stack.md §5.
- Botão WhatsApp flutuante: contact.html:167-173; CSS :1141-1176.
- Ícones: emoji no rodapé, SVG inline no botão WhatsApp; sem fonte de ícones.
- Accordion: não existia. Foi criado `.policy-accordion/.policy-group` (bloco novo, :1210-1246), baseado no padrão `.card` (borda, `--radius-md`, `--shadow-card`).

## 6. Breakpoints (`@media`, valores exatos)
`max-width: 1010px` (:592 menu), `960px` (:426, 446, 622, 654, 670, 1111), `720px` (:431, 556, 634, 686, 1116), `560px` (:455, 643, 657), `480px` (:692, 1126), `380px` (:475), `360px` (:644); `min-width: 721px` (:1168); `(hover: hover) and (pointer: fine)` (:477); `(pointer: coarse)` (:680); `(max-width: 960px), (pointer: coarse)` (:670 alvos 44px); `prefers-reduced-motion: reduce` (:562, 806, 866, 868, 909, 1133, 1172); `print` (:1176). O bloco `.policy*` usa só 960px/coarse (:1248) e reduced-motion (:1252).

## 7. Interações
- Links do menu: hover vira primary (:149). `.btn-outline:hover` preenche (:173). `.btn:hover` sobe 1px (:100).
- `.card:hover`: sobe 6px, sombra maior, borda `#bfdbfe`; transições 200-320ms (:209-219).
- Foco visível padrão do site: `outline: 3px solid var(--color-primary); outline-offset: 2px/3px` (:979, 1021, 1076).
- Menu mobile: painel em fluxo normal, alvos 44px (:592-620). Rolagem suave `html { scroll-behavior: smooth }` (:46).
- Animações: glows do hero, reveals e carrossel; todas desligadas com `prefers-reduced-motion`.
- Idioma: ver stack.md §4 (nós de texto trocados por chave EN; dicionário por página como em about.html:436-551).

## 8. Página-modelo
`contact.html`: menor e mais simples (head, header, hero, rodapé, WhatsApp, scripts) e sem carrossel; o `<head>` sem o JSON-LD (contact.html:13-46). Verificado por comparação byte a byte: header, rodapé+WhatsApp, `<head>` (exceto title/description/JSON-LD) e glows do hero de `privacy.html` e `privacy-social-posting-tool.html` são idênticos aos de contact.html.

## 9. Bloco novo `.policy*` (style.css:1177-1254): valores usados
Só tokens existentes: `--color-bg`, `--color-bg-alt`, `--color-border`, `--color-primary`, `--color-text`, `--color-text-muted`, `--color-text-soft`, `--radius-sm/md`, `--shadow-card`. Literais: `max-width 820px` (largura de leitura), `scroll-margin-top 96px` (header sticky ~72px), `min-height 44px` (alvo de toque, mesma regra de :670-678), `outline 3px` (padrão :979), `font-size 1.05rem`, `margin 3rem`, `transition 0.15s/0.2s` (mesma ordem de grandeza de :98/:221). Valores sem equivalente exato no site original: `820px` (há precedente `max-width: 820px` em `.org-columns--2`, :652), `96px`, `1.05rem` (h2 do índice; `.logo-text strong` usa 1.05rem, :144).
