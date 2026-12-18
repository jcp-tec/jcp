# Relatório de QA — 2026-12-18 (fase a11y + performance)

VEREDITO: **REPROVADO** (para publicar). Motivo pelo critério do QA: 4 falhas Alta de acessibilidade (axe "serious" + teclado) e placeholders `[PREENCHER]/[AVALIAR]` em `privacy.html` e `privacy-social-posting-tool.html`. **Nenhuma é regressão do refactor**: as 4 Altas existem idênticas em `main` (conferido por `git show main:...`), e a camada de layout/responsividade, console, imagens e i18n está limpa.
FERRAMENTAL: nível 1 (Node v26.15.1, npm 11.21.3, Playwright 1.66.1 com `channel: 'chrome'` = Chrome 159 do sistema, @axe-core/playwright 4.14.1 / axe-core, Lighthouse 13.9.0 + chrome-launcher 1.2.3). Nada baixado além do que o usuário autorizou (lighthouse e chrome-launcher instalados só em `docs/qa/playwright/`).
AMBIENTE: Windows 11, Git Bash, servidor estático Node puro (`docs/qa/playwright/server.mjs`, 127.0.0.1:4173, espelha o deploy: bloqueia `/docs`, `/partials`, `.git`, `*.sh`, `*.md`), Chrome 159 headless, `reducedMotion: reduce`, locale `en-US`. Branch `refactor/clean-code-partials`; o código do site não foi tocado (os mesmos 16 arquivos rastreados modificados de antes; só `docs/qa/` ganhou arquivos).
VIEWPORTS: breakpoints reais do CSS 360/480/560/720/960/1010 em −1/0/+1; 320×568, 375×667, 390×844, 414×896, 768×1024, 820×1180, 1024×768, 1280×720, 1440×900, 1920×1080, 2560×1440; paisagem 667×375 e 844×390; zoom 200%/400% emulado (640×360, 512×384, 384×512, 188×334, 320×256).
IDIOMAS: EN, PT, DE (códigos reais `en|pt|de` em `localStorage["jcp-lang"]`, definido por `addInitScript` antes do load; `<html lang>` = `en` / `pt-BR` / `de`).
PÁGINAS: index, solutions, team, about, contact, portfolio, privacy, privacy-social-posting-tool.

## Resumo
Responsividade está sólida: 864 medições (8 páginas × 3 idiomas × 36 viewports) sem **nenhuma** rolagem horizontal ou elemento fora da viewport entre 320 e 2560 px, inclusive em alemão e em ±1px de todos os breakpoints; zoom 200% de 1280/1024/768 e 400% de 1280 (320 CSS px) passam. Console limpo (0 erro/aviso, 0 4xx/5xx local), todas as imagens carregam, `<html lang>`/title/description trocam nos 3 idiomas, 1 h1 por página, foco sempre visível, sem armadilha de teclado, accordion e carrossel operam por teclado, hash e hashchange. Lighthouse (localhost, mobile simulado): Perf 86–100, A11y 93–100, Best Practices 100, SEO 100, TBT 0 ms. Os problemas reais estão em **acessibilidade do seletor de idioma e do menu mobile** (inoperável por teclado, nome/rótulo incorretos, clipado no mobile), **contraste** (botão do WhatsApp, faixa CTA azul, legenda sobre foto), **CLS em PT/DE** (tradução via JS após o primeiro render) e **imagens sem dimensões/superdimensionadas**.

## Falhas
Severidade conforme a regra do orquestrador (axe critical/serious → Alta; moderate → Média; minor → Baixa). Corrigir é do `frontend-senior`. "Pré-existente" = idêntico em `main`.

| # | Sev. | Página | Viewport | Idioma | Descrição | Esperado × Obtido | Evidência | Sugestão |
|---|---|---|---|---|---|---|---|---|
| 1 | Alta | todas (header, `main.js`) | todos | EN/PT/DE | Seletor de idioma **não opera por teclado** (WCAG 2.1.1 A). Enter no `.lang-switch` abre o menu; as opções são `<li role="option">` só com `click`, sem `tabindex`/handler de teclado. Setas/Espaço/Enter não selecionam; Tab sai do menu (foco vai a "Get Started") e o menu fica aberto. Pré-existente. | Escolher PT/DE só com teclado × impossível (`conseguiuTrocarPorTeclado: false`) | `evidencias/teclado/menu-idioma-skip.json` (chave `lang`), `screenshots/idioma-aberto-teclado-1280.png`; teste falha: `keyboard.spec.mjs` "menu hamburguer, seletor de idioma, skip link" | Opções como `<button>`/`role="menuitemradio"` focáveis, setas + Enter/Espaço, Esc devolve o foco ao botão |
| 2 | Alta | todas (partial whatsapp/CSS) | ≥721 px (rótulo visível) | EN/PT/DE | `.whatsapp-float-label` branco sobre `#128c7e` = **4,13:1** (<4,5:1, texto 15,2 px). axe color-contrast serious, 30 execuções; Lighthouse também. Pré-existente. | ≥4,5:1 × 4,13:1 | `axe/*-1280.json`, `evidencias/axe-resumo.txt`, `lighthouse/*-desktop.html` (a11y 93–95) | Escurecer o verde do rótulo/botão (token `--color-whatsapp`) até ≥4,5:1; reconferir o hover |
| 3 | Alta | todas | todos | EN/PT/DE | `.lang-switch`: `aria-label="Language / Idioma / Sprache"` **não contém o texto visível** ("EN/PT/DE") — WCAG 2.5.3 (A), quebra comando de voz. axe label-content-name-mismatch serious, 62 execuções. Pré-existente. | Nome acessível contém o texto visível × não contém | `axe/*.json`, Lighthouse (`label-content-name-mismatch`) | `aria-label` começando pelo texto visível, atualizado pelo JS no `applyLanguage` (ex.: "EN, change language") |
| 4 | Alta | todas | todos (menu aberto) | EN/PT/DE | `.lang-menu` (`role="listbox"`) **sem nome acessível** quando aberto (axe aria-input-field-name serious, 17 execuções). Pré-existente. | listbox nomeado × sem nome | `axe/estado-idioma-index-en-1280.json`, `axe/estado-menu-idioma-*-375.json` | `aria-label`/`aria-labelledby` no `ul.lang-menu` |
| 5 | Média | todas | ≤960 | EN/PT/DE | Menu hambúrguer: (a) **Esc não fecha** o menu; (b) o `.nav-toggle` vem **depois** dos links no DOM: ao abrir com Enter/Espaço, o próximo Tab vai para o conteúdo da página (hero), não para os links do menu aberto (2.4.3). Enter/Espaço abrem/fecham e `aria-expanded` atualiza (ok). | Esc fecha; foco entra no menu × Esc ignorado; Tab pula o menu | `evidencias/teclado/menu-idioma-skip.json` (`menu.aposEsc`, `menu.tabAposAbrir`, `tab2`) | Handler de Esc devolvendo foco ao botão; ao abrir, mover foco ao 1º link (ou colocar o botão antes do nav no DOM) |
| 6 | Média | todas | ≤960 (testado 375×667, 375×500, 800×700) | EN/PT/DE | Com o menu mobile aberto, o dropdown de idiomas é **cortado pelo header** (`overflow-y:auto`): só 5 px visíveis, `elementFromPoint` não atinge as opções; o usuário precisa rolar dentro do header (scrollH 505 × clientH 384) para ver/clicar. | Opções visíveis × clipadas | `screenshots/menu-mobile-idioma-aberto-en-375.png`, `-de-375.png`, `sonda-idioma-menu-mobile-*.png`, `tests/probe-lang-mobile*.mjs` | Dropdown no fluxo (inline/accordion) dentro do menu mobile, ou idioma como 3 botões no painel |
| 7 | Média | index, solutions, portfolio, about (faixa `.cta-band`) | todos | EN/DE | Contraste medido por pixel (axe deixou "incompleto" por pseudo-elemento/gradiente): `<p>` `#dbeafe` sobre o azul com brilho = 3,87–4,07:1; `.eyebrow` `#93c5fd` (about) = 3,1:1 (<4,5:1). Aproximação pelo pior pixel; confirmar manualmente. Hero (≥5,17), footer (≥4,84) e quote-banner (≥4,61) passam. | ≥4,5:1 × 3,1–4,07:1 | `contraste/*.json`, `screenshots/contraste-cta-band-index.png`, `-about.png`, `tests/contrast.spec.mjs` | Clarear o texto ou escurecer o gradiente/brilho nessa faixa |
| 8 | Média | index (`.media-caption`) | 375/1280 | EN/DE | Legenda sobre foto Unsplash: "Excellence Delivered" 2,53:1 (grande, mín. 3) e "Bridging Brazil to Europe" 3,26:1 (mín. 4,5) no pior pixel; visualmente legível, mas depende da foto de terceiro. | 3:1 / 4,5:1 × 2,5 / 3,3 | `contraste/index-*.json`, `screenshots/contraste-media-caption-index.png` | Escurecer o gradiente atrás da legenda |
| 9 | Média | privacy-social-posting-tool (e privacy, index em DE) | mobile (Lighthouse) | PT/DE | **CLS >0,1 em PT/DE**: 0,201 (DE) / 0,204 (PT, locale do sistema) em privacy-social-posting-tool; 0,100 privacy-DE; 0,097 index-DE; EN fica 0,001–0,095. Causa: o HTML sai em inglês e o `main.js` traduz no `DOMContentLoaded` (reflow) + troca de fonte. Meta "bom" ≤0,1. | CLS ≤0,1 × 0,20 | `lighthouse/privacy-social-posting-tool-mobile-de.html`, `lighthouse-resumo-de.json`, `lighthouse-resumo-ptsys.json` | Reservar altura (min-height em títulos/hero), aplicar idioma antes do 1º paint (script no head), `size-adjust` na fonte fallback |
| 10 | Média | todas (footer partial; contact, portfolio, solutions, index, team, privacy, about) | todos | EN/PT/DE | axe heading-order (moderate, 78 execuções): footer `h4` após `h2` (`partials/footer.html`, afeta as 8 páginas), `.contact-card h3` após `h1`, `#ohland-botanica h3` após `h1`, `.solution-row h3` após `h1`, `.feature-item h4` após `h2`. | níveis consecutivos × pulos h1→h3 / h2→h4 | `axe/*.json`, `evidencias/axe-resumo.txt` | Corrigir no partial (1 lugar) + nas seções citadas |
| 11 | Média | todas (partial whatsapp) | todos | EN/PT/DE | axe region (moderate, 88 execuções): `.whatsapp-float` fora de qualquer landmark. | conteúdo em landmark × fora | `axe/*.json` | Mover o link para dentro do `<footer>`/landmark ou `role="complementary"` com nome |
| 12 | Média | contact | ≤960 (375/414/768/960) | EN/DE | Alvos de toque: `a.btn-link` de telefone/e-mail com **99×20 px** (<44, e também <24 → WCAG 2.5.8 AA). | ≥44×44 × 99×20 | `evidencias/alvos-toque/contact.json` | `min-height:44px` / padding no `.btn-link` em ≤960 |
| 13 | Média | todas (header) | ≤960 | EN/PT/DE | Sem JS: o hambúrguer fica visível e **morto**, os 5 links do menu ficam ocultos (0/5 visíveis) e o seletor de idioma não funciona; nas demais regras a navegação por links no corpo/rodapé existe. Formulário de contato sem `action` (recarrega a página sem enviar); carrossel (about, portfolio) mostra setas mortas e nenhum dot. | Navegação/envio sem JS × inacessível | `evidencias/nojs/*.json`, `screenshots/nojs-*-375.png` | Em ≤960 sem JS, exibir o nav (classe `no-js`/`<noscript>` style) e esconder controles do carrossel; `action="mailto:"` no form como fallback |
| 14 | Média | portfolio, index, about, team | todos | todos | Imagens superdimensionadas e sem dimensões. Lighthouse `image-delivery-insight` 269–531 KiB (portfolio mobile 531 KiB): `ohland-botanica-crop.png` 280 KB exibido a 64 px (nat. 1078), webp 1200 px exibidos a 299 px, `hq-*.jpg` 1600 px exibidos a 538 px, team 800 px exibidos a 214 px. `unsized-images`: 13/13 imgs sem `width`/`height`/aspect-ratio em index e portfolio, 11/13 em about, 3/3 em solutions (risco de CLS). | Imagens no tamanho exibido e com dimensões × não | `evidencias/estatico/*.json`, `lighthouse/*.summary.json` | Redimensionar/`srcset`, adicionar `width`/`height` ou `aspect-ratio` |
| 15 | Média | team (mobile) | 375 (LH mobile simulado) | EN/DE | LCP 3,0–3,2 s (>2,5 s): LCP é a foto da equipe com 296 ms de atraso de descoberta; nas páginas de texto o LCP é o `h1` (1,7–2,4 s) limitado por render-blocking (Google Fonts CSS + `style.css`, estimativa de 930 ms de ganho). Ressalva: localhost com throttling simulado; os números de produção diferem. | LCP ≤2,5 s × 3,0–3,2 s | `lighthouse/team-mobile.html` | `fetchpriority="high"` no LCP de imagem; self-host da fonte Inter; `preload` |
| 16 | Média | index, solutions (+ fontes em todas) | todos | todos | **Terceiros enviam IP/UA do visitante**: Google Fonts (`fonts.googleapis.com`/`gstatic.com`, todas as páginas) e Unsplash (`images.unsplash.com`, index e solutions). Conjunto igual ao conhecido (nenhum domínio novo). Relevante para a política de privacidade/GDPR. Pré-existente. | — | `evidencias/estatico/*.json` (`hostsRequisitados`) | Self-host Inter e as 4 fotos; avisar o agente de privacidade |
| 17 | Baixa | todas | — | todos | Sem skip link; `<main>` sem `id` (2.4.1 atendido só pelo landmark). | — | `evidencias/teclado/menu-idioma-skip.json` (`skip`) | Link "Skip to content" + `<main id>` |
| 18 | Baixa | about, portfolio | — | todos | `.carousel-track` é `div tabindex=0` sem role/nome; `.carousel-dots` com `aria-label` sem role (axe incomplete aria-prohibited-attr, 24 execuções); `figure[role=group]` (axe aria-allowed-role minor, 12 execuções). Teclado do carrossel funciona (setas, Enter, Espaço). | — | `axe/*`, `evidencias/teclado/carrossel.json` | `role="group"` + nome no dots; `role="region"`/`aria-label` no track; `div` no lugar de `figure` role |
| 19 | Baixa | index, about | — | todos | "Learn more →" / "See project →" repetidos (8 em index) sem nome distinto (2.4.4 passa só pelo contexto). | — | `evidencias/estatico/index-*.json` (`linksGenericos`) | `aria-label` com o assunto |
| 20 | Baixa | todas | ≤380 / ≤960 | todos | `.carousel-dot` 30×44 (regra `max-width:380px`); `.lang-menu li` 39,4 px de altura. | ≥44 × 30 / 39,4 | `alvos-toque/*.json` | Ajustar |
| 21 | Baixa | about, portfolio, privacy(DE), privacy-social(DE), solutions(DE) | 188×334 (zoom 200% de um celular de 375, abaixo dos 320 CSS px do WCAG 1.4.10) | PT/DE (+ EN no portfolio) | Rolagem horizontal só nesse tamanho extremo (195–257 px de scrollWidth): cards `crm-change`, títulos longos DE/PT, `.btn-link` longos. Fora do escopo normativo; registrado. | — | `screenshots/layout-*-188x334.png`, `evidencias/layout/*.json` | `overflow-wrap:anywhere` / `hyphens` nesses blocos |
| 22 | Baixa | todas | — | todos | SEO (observação, sem falha pelo Lighthouse, que dá 100): sem `canonical`, `og:*`, `twitter:*`, `hreflang`, `theme-color`, `sitemap.xml`, `robots.txt`; privacy/portfolio/privacy-social sem `ld+json`. `ld+json` das 5 páginas que têm é JSON válido e bate com CNPJ/e-mail/endereço do rodapé. | — | `evidencias/estatico/*.json`, `grep` | Adicionar `og:`/canonical/sitemap/robots quando o domínio final estiver definido |
| 23 | Baixa | todas | — | todos | Lighthouse: minificar CSS (−18 KiB) e JS (−6 KiB); CSS não usado (−40/44 KiB); `i18n.js` 122 KB e `main.js`/`i18n.js` sem `defer` (no fim do body). | — | `lighthouse/*.summary.json` | Minificação no deploy |
| 24 | **Bloqueante p/ publicar** | privacy, privacy-social-posting-tool | — | EN | 11 placeholders `[PREENCHER]`/`[AVALIAR]` (privacy.html:98,138,139,147,154,155,161,183,189; privacy-social-posting-tool.html:104,135). Esperado antes da revisão jurídica. | — | `grep -n "PREENCHER\|AVALIAR" *.html` | Preencher após revisão jurídica/DPO |

Observação de ambiente (não é defeito): no Chrome do Windows os emojis de bandeira aparecem como letras ("US", "BR", "DE").

## Regressões nas páginas existentes
Nenhuma nesta fase. Checagens objetivas do estado atual (mesmo hash do CSS/JS da fase anterior: `style.css?v=f604b70c`, `i18n.js?v=49f10d1a`, `main.js?v=d493c8ce`; `hero-motion.js?v=0653bbd8` confere): sem erros de console, imagens carregam, layout sem estouro, i18n íntegro nos 3 idiomas. As 4 Altas de acessibilidade são idênticas em `main`.

## Código limpo
`bash docs/qa/scripts/check-estrutura.sh` (saída completa em `evidencias/check-estrutura.txt`): header/footer/whatsapp idênticos nas 8 páginas; `sync-partials --check` ok; `?v=` de style/i18n/main em dia em todas as páginas; AVISOS: 8 usos de `!important`, 51 linhas com cor literal fora de token, domínios externos de link de portfólio (crm.justcodepeople.com, mariacafareli.com.br, www.ohlandbotanica.com — são links, não recursos carregados). `RESULTADO: sem falhas`. `./sync-partials.sh --check`: ok (`evidencias/sync-partials-check.txt`). Dívida inalterada desde a fase anterior (style= 0, script inline com lógica 0, `:root` 1).
Achado de reuso: o footer `h4` e o `.whatsapp-float` fora de landmark (falhas 10 e 11) vivem nos `partials/`, ou seja, corrigem-se uma vez e propagam via `./sync-partials.sh` — bom retorno da refatoração.

## Matriz de resultados
Layout (rolagem horizontal + nada fora da viewport + sem texto cortado), EN/PT/DE (✅ = passou nos três idiomas):

| Página \ Viewport | 320 | 375 | 414 | 768 | 1024 | 1280 | 1440 | 1920 |
|---|---|---|---|---|---|---|---|---|
| index | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| solutions | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| team | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| about | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| contact | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| portfolio | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| privacy | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| privacy-social-posting-tool | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

Também ✅ em todas as 8 páginas × 3 idiomas: 359/360/361, 479/480/481, 559/560/561, 719/720/721, 959/960/961, 1009/1010/1011, 390×844, 820×1180, 2560×1440, paisagem 667×375 e 844×390, e zoom 200% de 1280 (640×360), 1024 (512×384), 768 (384×512) e 400% de 1280 (320×256), com menu abrindo e links dentro da viewport. Único ❌: 188×334 (200% de um celular de 375; abaixo de 320 CSS px; falha 21).

Demais frentes (resumo por página):

| Página | axe (violações únicas por regra) | Teclado (Tab/foco visível) | JS off | Lighthouse mobile (P/A/BP/SEO · LCP · CLS) | Lighthouse desktop (P/A) |
|---|---|---|---|---|---|
| index | contrast, label-mismatch, heading-order, region, aria-input-name | ✅ 35/23 paradas, 0 sem foco | ✅ (≤960 sem nav, #13) | 99/98/100/100 · 1,7 s · 0,001 | 100/93 |
| solutions | idem | ✅ | ✅ (idem) | 98/98/100/100 · 2,0 s · 0 | 100/94 |
| team | idem | ✅ | ✅ (idem) | 91/98/100/100 · 3,2 s · 0,002 | 100/93 |
| about | idem + aria-allowed-role | ✅ | ✅ (idem + carrossel) | 99/98/100/100 · 1,7 s · 0,001 | 100/94 |
| contact | idem | ✅ | form morto (#13) | 97/98/100/100 · 2,1 s · 0 | 100/93 |
| portfolio | idem | ✅ | carrossel morto (#13) | 95/98/100/100 · 2,8 s · 0,002 | 100/94 |
| privacy | idem | ✅ accordion Enter/Espaço/#hash/hashchange ok | accordion nativo ok | 95/98/100/100 · 2,4 s · 0,004 | 100/93 |
| privacy-social-posting-tool | idem (sem heading-order) | ✅ | ✅ | 95/100/100/100 · 2,1 s · 0,095 (DE 0,201) | 100/95 |

Medições Lighthouse completas em `lighthouse/lighthouse-resumo.json` (EN, mobile+desktop), `lighthouse-resumo-de.json` (DE mobile), `lighthouse-resumo-ptsys.json` (Chrome em pt-BR do sistema, mobile+desktop; rodada acidental mantida como evidência do CLS em PT) e os `.html` navegáveis por página. Peso por página (mobile, sem cache): 253 KB (contact) a 887 KB (portfolio); 1,46 MB no about desktop; 7–20 requisições; externos: fonts.googleapis/gstatic (todas) e images.unsplash.com (index, solutions).

Itens que passaram sem problema: console (0 erros/avisos/pageerror, 0 respostas 4xx/5xx locais, em 24 página×idioma); `target=_blank` todos com `noopener`; 0 imagens sem `alt` (índice tem 6 `alt=""` decorativos); 0 links sem nome; 1 `h1` por página; `<main>` presente; `<html lang>`, `<title>` e meta description traduzidos em PT/DE; `ld+json` válido; foco visível em 100% das paradas de Tab (anel padrão do Chrome / outline 3 px); ordem de Tab = ordem do DOM (sem `tabindex>0`), sem armadilha em nenhuma página; accordion: recolhido por padrão, Enter e Espaço abrem/fecham, `#internal-tools` abre no load e em `hashchange`, link interno navega, Tab entra nos links; carrossel: setas, Enter nos botões/dots, Espaço; seletor de idioma com mouse/toque troca `lang` (confirmado em sonda). Contraste das seções escuras: hero ≥5,17:1, footer ≥4,84:1, quote-banner ≥4,61:1; faixa `.cta-band` e legenda sobre foto são as exceções (falhas 7 e 8).

## Não verificado
- Leitor de tela (NVDA/VoiceOver/TalkBack), ordem de leitura real e anúncios do `summary`: exige revisão manual (axe cobre só parte; resultados "incomplete" restantes: color-contrast em elementos com gradiente — cobertos pela medição por pixel — e aria-prohibited-attr, tratados na falha 18).
- Contraste dos estados `:hover`/`:focus` e do texto da faixa sob animação do brilho (`hero-motion`); medição por pixel é aproximação do pior pixel (header sticky medido em scroll 0).
- Zoom 200% real do navegador (texto + layout, com `meta viewport`) e "só texto 200%": emulado por viewport de metade da largura, que reproduz as media queries mas não o escalonamento de fonte do SO.
- Dispositivos físicos, Safari/Firefox (só Chrome 159); `pointer: coarse` só via `hasTouch`.
- Lighthouse em produção/HTTPS/CDN: em localhost o tempo de rede não representa a hospedagem; valem os achados estruturais, não os segundos. LCP/FCP vêm do throttling simulado.
- Regressão visual pixel a pixel contra baseline: fora desta fase (feita na fase-limpeza); aqui só verificações funcionais e de layout.
- Pós-deploy (`/.git/HEAD`, cache-control, HTTPS, www): URL não informada; `deploy.sh` não foi executado.
- Impressão e `prefers-reduced-motion: no-preference` (todas as rodadas usam `reduce`).

## Como repetir
```
export PATH="$PATH:/c/Program Files/nodejs"
cd docs/qa/playwright
npm test                      # 183 testes (servidor sobe/desce sozinho em :4173; Chrome do sistema)
npx playwright test tests/layout.spec.mjs      # só a matriz de viewports/zoom
npx playwright test tests/axe.spec.mjs         # axe: páginas x idiomas x estados
npm run report                # agrega axe-resumo e layout-resumo
npm run lighthouse            # EN mobile+desktop (sobe server.mjs em :4174 sozinho)
LH_LANG=de-DE LH_MODES=mobile node run-lighthouse.mjs   # idioma do Chrome = navigator.language
cd ../../.. && bash docs/qa/scripts/check-estrutura.sh && ./sync-partials.sh --check
```
Resultado esperado hoje: **182 passam, 1 falha de propósito** (`teclado: menu hamburguer, seletor de idioma, skip link` = falha 1; resultado idêntico em 2 execuções completas seguidas (a do images.spec foi rodada à parte), sem flakiness). Os testes de layout falham se houver rolagem horizontal ≥320 px; 188 px é só registrado. Servidores: nada ficou em execução (só conexões TIME_WAIT). Observação: `lighthouse/` tem ~32 MB de `.html`; se não quiser versionar, mantenha só os `*.summary.json`.

Arquivos: `docs/qa/playwright/{server.mjs,playwright.config.mjs,run-lighthouse.mjs,summarize-axe.cjs,summarize-layout.cjs,tests/*.spec.mjs}`; evidências em `docs/qa/fase-a11y-perf-2026-12-18/{axe,contraste,evidencias,lighthouse,screenshots}`.
