// Teclado do seletor de idioma + hamburguer (correcoes a11y). Node puro + Playwright (Chrome do sistema).
// Uso: node tests-correcoes/lang-keyboard.mjs [baseURL]   (padrao http://127.0.0.1:4180)
import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(here, '..', '..', 'fase-a11y-correcoes-2026-12-21');
const BASE = process.argv[2] || 'http://127.0.0.1:4180';
const TAG = process.argv[3] || 'atual';
const PAGES = ['index', 'solutions', 'team', 'about', 'contact', 'portfolio', 'privacy', 'privacy-social-posting-tool'];
const EXPECT = { en: { short: 'EN', lang: 'en', label: 'Language', htmlLang: 'en' }, pt: { short: 'PT', lang: 'pt', label: 'Idioma', htmlLang: 'pt-BR' }, de: { short: 'DE', lang: 'de', label: 'Sprache', htmlLang: 'de' } };
const ORDER = ['en', 'pt', 'de']; // ordem das opcoes no menu (verificada abaixo)

const checks = [];
const ck = (group, name, ok, detail) => { checks.push({ group, name, ok: !!ok, detail }); if (!ok) console.log('FAIL', group, name, JSON.stringify(detail)); };
const browser = await chromium.launch({ channel: 'chrome', headless: true });

const state = (page) => page.evaluate(() => {
  const sw = document.querySelector('.lang-switch'), menu = document.querySelector('.lang-menu'), a = document.activeElement;
  return {
    open: document.querySelector('.lang-switcher').classList.contains('open'),
    expanded: sw.getAttribute('aria-expanded'), controls: sw.getAttribute('aria-controls'), swLabel: sw.getAttribute('aria-label'), swText: sw.textContent.trim(),
    menuId: menu.id, menuLabel: menu.getAttribute('aria-label'), menuRole: menu.getAttribute('role'), activedesc: menu.getAttribute('aria-activedescendant'),
    activeOpt: [...menu.querySelectorAll('li')].filter((l) => l.classList.contains('is-active')).map((l) => l.dataset.lang),
    selected: [...menu.querySelectorAll('li')].filter((l) => l.getAttribute('aria-selected') === 'true').map((l) => l.dataset.lang),
    optIds: [...menu.querySelectorAll('li')].map((l) => l.id + ':' + l.dataset.lang),
    focus: a === sw ? 'lang-switch' : a === menu ? 'lang-menu' : a === document.querySelector('.nav-toggle') ? 'nav-toggle' : a === document.body ? 'body' : a.tagName.toLowerCase() + (a.className ? '.' + String(a.className).split(' ')[0] : '') + (a.getAttribute('href') ? '[' + a.getAttribute('href') + ']' : ''),
    htmlLang: document.documentElement.lang, title: document.title, stored: localStorage.getItem('jcp-lang'), h1: (document.querySelector('h1') || {}).textContent,
    desc: (document.querySelector('meta[name=description]') || {}).content,
    navOpen: document.querySelector('.site-header').classList.contains('nav-open'), navExpanded: document.querySelector('.nav-toggle').getAttribute('aria-expanded'),
  };
});
const newPage = async (vp, lang, name = 'index', hash = '') => {
  const ctx = await browser.newContext({ viewport: vp, reducedMotion: 'reduce', locale: 'en-US', serviceWorkers: 'block' });
  await ctx.addInitScript((l) => { try { if (!sessionStorage.getItem('__init')) { localStorage.setItem('jcp-lang', l); sessionStorage.setItem('__init', '1'); } } catch (e) {} }, lang);
  const page = await ctx.newPage();
  const errors = [], bad = [];
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.type() + ': ' + m.text()); });
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  page.on('response', (r) => { if (r.url().startsWith(BASE) && r.status() >= 400) bad.push(r.status() + ' ' + r.url()); });
  await page.goto(`${BASE}/${name}.html${hash}`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts && document.fonts.ready);
  await page.waitForTimeout(300);
  return { ctx, page, errors, bad };
};
const key = async (page, k) => { await page.keyboard.press(k); await page.waitForTimeout(40); return state(page); };
const log = {};

// ---------------- Desktop (1280) e mobile (375): fluxo completo por idioma inicial ----------------
for (const startLang of ORDER) {
  for (const mode of ['desktop', 'mobile']) {
    const vp = mode === 'desktop' ? { width: 1280, height: 800 } : { width: 375, height: 667 };
    const G = `${mode}/${startLang}`;
    const { ctx, page, errors, bad } = await newPage(vp, startLang);
    const E = EXPECT[startLang];
    let s = await state(page);
    log[G] = { inicial: s };
    ck(G, 'html lang inicial', s.htmlLang === E.htmlLang, s.htmlLang);
    ck(G, 'aria-label do botao = "<SIGLA>, <Idioma>"', s.swLabel === `${E.short}, ${E.label}`, s.swLabel);
    ck(G, "aria-label comeca com o texto visivel (2.5.3)", s.swLabel.startsWith(E.short) && s.swText.includes(E.short), { label: s.swLabel, text: s.swText });
    ck(G, 'lang-menu aria-label traduzido', s.menuLabel === E.label, s.menuLabel);
    ck(G, 'aria-controls aponta para o menu', s.controls && s.controls === s.menuId, { controls: s.controls, id: s.menuId });
    ck(G, 'ids de opcao unicos', new Set(s.optIds).size === 3, s.optIds);
    ck(G, 'inicial: menu fechado, expanded=false', !s.open && s.expanded === 'false', s);
    let enTexts = await page.evaluate(() => document.body.innerText);

    if (mode === 'mobile') {
      // abre o hamburguer por teclado
      await page.focus('.nav-toggle');
      s = await key(page, 'Enter');
      ck(G, 'Enter no hamburguer abre', s.navOpen && s.navExpanded === 'true', s);
      enTexts = await page.evaluate(() => document.body.innerText); // mesmo estado (menu aberto) na comparacao final
    }
    // Chega ao .lang-switch (desktop: Tab real a partir do topo; mobile: foco programatico apos abrir)
    let tabs = 0;
    if (mode === 'desktop') {
      await page.evaluate(() => { document.activeElement.blur(); window.scrollTo(0, 0); });
      for (; tabs < 30; tabs++) { await page.keyboard.press('Tab'); if ((await state(page)).focus === 'lang-switch') break; }
      ck(G, 'lang-switch alcancavel por Tab', (await state(page)).focus === 'lang-switch', { tabs });
    } else {
      await page.focus('.lang-switch');
      // Tab real: um Tab a partir do link anterior chega no botao?
    }
    // Enter abre
    s = await key(page, 'Enter');
    log[G].aposEnter = s;
    ck(G, 'Enter abre: expanded=true, open', s.open && s.expanded === 'true', s);
    ck(G, 'foco vai para a lista', s.focus === 'lang-menu', s.focus);
    const curIdx = ORDER.indexOf(startLang);
    ck(G, 'activedescendant = opcao do idioma atual', s.activedesc === 'lang-option-' + startLang && s.activeOpt.join() === startLang, { a: s.activedesc, act: s.activeOpt });
    // Navegacao
    s = await key(page, 'End'); ck(G, 'End -> ultima opcao', s.activeOpt.join() === ORDER[2] && s.activedesc === 'lang-option-' + ORDER[2], s);
    s = await key(page, 'Home'); ck(G, 'Home -> primeira opcao', s.activeOpt.join() === ORDER[0], s);
    s = await key(page, 'ArrowDown'); ck(G, 'ArrowDown -> 2a', s.activeOpt.join() === ORDER[1], s);
    s = await key(page, 'ArrowDown'); ck(G, 'ArrowDown -> 3a', s.activeOpt.join() === ORDER[2], s);
    s = await key(page, 'ArrowDown'); ck(G, 'ArrowDown no fim: nao passa do limite', s.activeOpt.join() === ORDER[2], s);
    s = await key(page, 'ArrowUp'); ck(G, 'ArrowUp -> 2a', s.activeOpt.join() === ORDER[1], s);
    // Esc: fecha so o seletor, foco volta ao botao, idioma inalterado
    s = await key(page, 'Escape');
    log[G].aposEsc1 = s;
    ck(G, 'Esc fecha o seletor', !s.open && s.expanded === 'false', s);
    ck(G, 'Esc devolve foco ao botao', s.focus === 'lang-switch', s.focus);
    ck(G, 'Esc nao troca idioma', s.htmlLang === E.htmlLang && s.stored === startLang, { l: s.htmlLang, st: s.stored });
    ck(G, 'activedescendant limpo ao fechar', s.activedesc === null, s.activedesc);
    if (mode === 'mobile') ck(G, 'Esc (camada idioma) NAO fecha o hamburguer', s.navOpen && s.navExpanded === 'true', s);
    // Esc com seletor fechado
    if (mode === 'mobile') {
      s = await key(page, 'Escape');
      log[G].aposEsc2 = s;
      ck(G, '2o Esc fecha o hamburguer', !s.navOpen && s.navExpanded === 'false', s);
      ck(G, '2o Esc devolve foco ao nav-toggle', s.focus === 'nav-toggle', s.focus);
      // reabre para continuar
      s = await key(page, 'Enter'); ck(G, 'Enter no toggle reabre', s.navOpen, s);
      await page.focus('.lang-switch');
    } else {
      s = await key(page, 'Escape'); ck(G, 'Esc com seletor fechado nao quebra', s.focus === 'lang-switch' && !s.open, s);
    }
    // Espaco abre e seleciona (3a opcao com Enter / 2a com Espaco)
    await key(page, 'Space');
    s = await state(page); ck(G, 'Espaco abre o seletor', s.open && s.focus === 'lang-menu', s);
    // alvo: um idioma diferente do atual
    const target = ORDER.find((l) => l !== startLang && l === 'pt') || 'pt';
    const tIdx = ORDER.indexOf(target);
    await page.evaluate(() => {}); 
    s = await key(page, 'Home');
    for (let i = 0; i < tIdx; i++) s = await key(page, 'ArrowDown');
    ck(G, `navegou ate ${target}`, s.activeOpt.join() === target, s);
    s = await key(page, 'Enter');
    log[G].aposSelecionar = s;
    const T = EXPECT[target];
    if (target !== startLang) {
      ck(G, `Enter seleciona ${target}: html lang`, s.htmlLang === T.htmlLang, s.htmlLang);
      ck(G, `localStorage jcp-lang = ${target}`, s.stored === target, s.stored);
      ck(G, 'titulo mudou', s.title !== log[G].inicial.title, { antes: log[G].inicial.title, depois: s.title });
      ck(G, 'h1 mudou', s.h1 !== log[G].inicial.h1, { antes: log[G].inicial.h1, depois: s.h1 });
      ck(G, 'meta description mudou', s.desc !== log[G].inicial.desc, 'mudou');
      ck(G, 'aria-label atualizado', s.swLabel === `${T.short}, ${T.label}`, s.swLabel);
      ck(G, 'lang-menu aria-label atualizado', s.menuLabel === T.label, s.menuLabel);
      ck(G, 'aria-selected na opcao escolhida', s.selected.join() === target, s.selected);
    }
    ck(G, 'selecionar fecha e devolve foco ao botao', !s.open && s.expanded === 'false' && s.focus === 'lang-switch', s);
    if (mode === 'mobile') ck(G, 'selecionar nao fecha o hamburguer', s.navOpen, s);
    // Espaco para escolher outra (DE) para validar a tecla
    await key(page, 'Enter'); // abre (foco no botao)
    s = await state(page); ck(G, 'Enter reabre apos selecionar', s.open && s.focus === 'lang-menu', s);
    s = await key(page, 'End'); s = await key(page, 'Space');
    ck(G, 'Espaco seleciona DE', s.htmlLang === 'de' && s.stored === 'de' && !s.open && s.focus === 'lang-switch', s);
    // ArrowDown no botao abre
    s = await key(page, 'ArrowDown'); ck(G, 'ArrowDown no botao abre', s.open && s.focus === 'lang-menu', s);
    // Tab dentro do menu: fecha, sem armadilha
    s = await key(page, 'Tab');
    log[G].aposTab = s;
    ck(G, 'Tab dentro do menu fecha e sai (sem armadilha)', !s.open && s.focus !== 'lang-menu', s);
    // Shift+Tab
    await page.focus('.lang-switch'); await key(page, 'Enter');
    s = await key(page, 'Shift+Tab');
    log[G].aposShiftTab = s;
    ck(G, "Shift+Tab dentro do menu: foco sai da lista (vai ao botao); menu fechado?", s.focus !== "lang-menu", s);
    log[G].shiftTabMenuContinuaAberto = s.open;
    if (s.open) await key(page, "Escape");
    // Volta a EN com teclado e compara texto (sem perda)
    await page.focus('.lang-switch'); await key(page, 'Enter'); await key(page, 'Home'); s = await key(page, 'Enter');
    ck(G, 'voltar a EN: lang=en, stored=en', s.htmlLang === 'en' && s.stored === 'en', s);
    const enAfter = await page.evaluate(() => document.body.innerText);
    if (startLang === 'en') ck(G, 'EN -> PT -> DE -> EN: texto identico ao original', enAfter === enTexts, { antes: enTexts.length, depois: enAfter.length });
    // Mouse
    await page.click('.lang-switch');
    s = await state(page); ck(G, 'mouse: clique abre', s.open && s.expanded === 'true', s);
    await page.click('.lang-menu li[data-lang="de"]');
    s = await state(page); ck(G, 'mouse: clique em DE troca idioma e fecha', s.htmlLang === 'de' && s.stored === 'de' && !s.open, s);
    await page.click('.lang-switch');
    if (mode === "desktop") await page.mouse.click(300, 600); else await page.evaluate(() => document.body.click());
    s = await state(page); ck(G, 'mouse: clique fora fecha', !s.open && s.expanded === 'false', s);
    // recarregar mantem idioma
    await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(300);
    s = await state(page); ck(G, 'recarregar mantem DE', s.htmlLang === 'de' && s.swLabel === 'DE, Sprache' && s.menuLabel === 'Sprache', s);
    ck(G, 'console sem erros/avisos', errors.length === 0, errors);
    ck(G, 'sem 4xx/5xx locais', bad.length === 0, bad);
    await ctx.close();
  }
}

// ---------------- Foco visivel nas camadas novas ----------------
{
  const G = 'foco-visivel';
  const { ctx, page } = await newPage({ width: 1280, height: 800 }, 'en');
  await page.focus('.lang-switch'); await page.keyboard.press('Tab'); await page.keyboard.press('Shift+Tab');
  const sw = await page.evaluate(() => { const c = getComputedStyle(document.querySelector('.lang-switch')); return { outline: c.outlineStyle + ' ' + c.outlineWidth + ' ' + c.outlineColor, matches: document.querySelector('.lang-switch').matches(':focus-visible') }; });
  ck(G, 'botao lang-switch tem foco visivel apos Esc/Shift+Tab', sw.matches && sw.outline.indexOf('none') !== 0, sw);
  await page.keyboard.press('Enter');
  const menu = await page.evaluate(() => { const m = document.querySelector('.lang-menu'); const c = getComputedStyle(m); const act = document.querySelector('.lang-menu li.is-active'); const ca = getComputedStyle(act); return { menuFocusVisible: m.matches(':focus-visible'), menuOutline: c.outlineStyle + ' ' + c.outlineWidth + ' ' + c.outlineColor, activeBg: ca.backgroundColor, normalBg: getComputedStyle(document.querySelector('.lang-menu li:not(.is-active)')).backgroundColor }; });
  ck(G, 'lista tem indicador de foco OU opcao ativa destacada', menu.menuOutline.indexOf('none') !== 0 || menu.activeBg !== menu.normalBg, menu);
  await page.screenshot({ path: path.join(OUT, 'screenshots', 'atual', `teclado-idioma-aberto-1280-${TAG}.png`), clip: { x: 700, y: 0, width: 580, height: 260 } });
  // apos selecionar com teclado, foco no botao com anel visivel?
  await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter');
  const after = await page.evaluate(() => { const b = document.querySelector('.lang-switch'); const c = getComputedStyle(b); return { focused: document.activeElement === b, fv: b.matches(':focus-visible'), outline: c.outlineStyle + ' ' + c.outlineWidth + ' ' + c.outlineColor }; });
  ck(G, 'apos selecionar por teclado: botao focado com :focus-visible', after.focused && after.fv, after);
  await page.screenshot({ path: path.join(OUT, 'screenshots', 'atual', `teclado-apos-selecionar-1280-${TAG}.png`), clip: { x: 700, y: 0, width: 580, height: 120 } });
  // apos selecionar com MOUSE: o botao ganha anel? (informativo)
  await page.click('.lang-switch'); await page.click('.lang-menu li[data-lang="en"]');
  const mouse = await page.evaluate(() => { const b = document.querySelector('.lang-switch'); return { focused: document.activeElement === b, fv: b.matches(':focus-visible') }; });
  log[G + '/mouse-apos-selecionar'] = mouse;
  await ctx.close();
}

// ---------------- Seletor em TODAS as 8 paginas (desktop e mobile) ----------------
for (const mode of ['desktop', 'mobile']) {
  const vp = mode === 'desktop' ? { width: 1280, height: 800 } : { width: 375, height: 667 };
  for (const name of PAGES) {
    const G = `paginas/${mode}/${name}`;
    const { ctx, page, errors, bad } = await newPage(vp, 'en', name);
    if (mode === 'mobile') { await page.focus('.nav-toggle'); await page.keyboard.press('Enter'); }
    await page.focus('.lang-switch'); await page.keyboard.press('Enter');
    let s = await state(page);
    ck(G, 'Enter abre e foca a lista', s.open && s.focus === 'lang-menu', s);
    await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter'); await page.waitForTimeout(80);
    s = await state(page);
    ck(G, 'seleciona PT por teclado (lang, storage, titulo, foco)', s.htmlLang === 'pt-BR' && s.stored === 'pt' && s.focus === 'lang-switch' && /[a-zA-Z]/.test(s.title), s);
    const leftover = await page.evaluate(() => { // texto ingles remanescente conhecido no topo do documento
      const h = document.querySelector('h1'); return h ? h.textContent.trim() : ''; });
    log[G] = { h1PT: leftover, title: s.title };
    await page.keyboard.press('Enter'); await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter'); await page.waitForTimeout(80);
    s = await state(page); ck(G, 'seleciona DE por teclado', s.htmlLang === 'de' && s.stored === 'de', s);
    ck(G, 'console limpo', errors.length === 0, errors); ck(G, 'sem 4xx/5xx', bad.length === 0, bad);
    await ctx.close();
  }
}

// ---------------- Regressoes laterais ----------------
{
  const G = 'laterais';
  // privacy.html#internal-tools abre o accordion; e com idioma PT
  for (const l of ORDER) {
    const { ctx, page, errors } = await newPage({ width: 1280, height: 800 }, l, 'privacy', '#internal-tools');
    const open = await page.evaluate(() => document.querySelector('#internal-tools').open);
    ck(G, `privacy.html#internal-tools abre (${l})`, open, open);
    // abre/fecha por teclado ainda funciona
    await page.focus('#internal-tools > summary'); await page.keyboard.press('Enter'); const o2 = await page.evaluate(() => document.querySelector('#internal-tools').open);
    await page.keyboard.press('Space'); const o3 = await page.evaluate(() => document.querySelector('#internal-tools').open);
    ck(G, `accordion Enter/Espaco alterna (${l})`, o2 === false && o3 === true, { o2, o3 });
    ck(G, `privacy console limpo (${l})`, errors.length === 0, errors);
    await ctx.close();
  }
  // Esc nao interfere em outros controles: Esc no accordion/summary e no carrossel
  { const { ctx, page } = await newPage({ width: 1280, height: 800 }, 'en', 'about');
    const root = page.locator('[data-carousel]').first(); await root.locator('.carousel-track').focus();
    await page.keyboard.press('ArrowRight'); await page.waitForTimeout(150); await page.keyboard.press('Escape');
    const idx = await root.evaluate((r) => [...r.querySelectorAll('.carousel-dot')].findIndex((x) => x.getAttribute('aria-current') === 'true'));
    ck(G, 'carrossel: ArrowRight + Esc nao quebra', idx === 1, idx);
    await ctx.close(); }
  // Hamburguer: Esc com foco em link do menu devolve foco ao toggle; clicar no toggle fecha; clique fora (baseline: nao fecha?)
  { const { ctx, page } = await newPage({ width: 375, height: 667 }, 'en');
    await page.click('.nav-toggle'); let s = await state(page); ck(G, 'mouse abre hamburguer', s.navOpen, s);
    await page.focus('.main-nav a'); s = await key(page, 'Escape');
    ck(G, 'Esc com foco em link do menu: fecha e foca toggle', !s.navOpen && s.focus === 'nav-toggle', s);
    await page.click('.nav-toggle'); await page.mouse.click(30, 640); s = await state(page);
    log[G + '/hamburguer-clique-fora'] = { navOpenDepois: s.navOpen };
    await page.click('.nav-toggle'); s = await state(page);
    log[G + '/hamburguer-toggle-fecha'] = { navOpen: s.navOpen };
    // Esc sem hamburguer aberto: nao muda foco
    await page.focus('.nav-toggle'); await page.click('.nav-toggle'); await page.focus('.nav-toggle');
    s = await state(page); if (s.navOpen) { await page.click('.nav-toggle'); }
    await page.focus('.nav-toggle'); s = await key(page, 'Escape'); ck(G, 'Esc com hamburguer fechado: foco permanece', s.focus === 'nav-toggle' && !s.navOpen, s);
    // Esc com hamburguer aberto e foco no conteudo da pagina fora do header (mouse): fecha, foco nao roubado
    await page.click('.nav-toggle'); await page.evaluate(() => { const b = document.querySelector('main a, main button, main'); b.setAttribute('tabindex', '-1'); b.focus(); });
    s = await key(page, 'Escape'); ck(G, 'Esc com foco fora do header: fecha sem roubar o foco', !s.navOpen && s.focus !== 'nav-toggle', s);
    await ctx.close(); }
  // Seletor aberto com mouse + Esc (foco ja na lista): fecha, volta foco, hamburguer segue aberto
  { const { ctx, page } = await newPage({ width: 375, height: 667 }, 'en');
    await page.click('.nav-toggle'); await page.click('.lang-switch'); let s = await state(page);
    ck(G, 'mobile: seletor abre por clique dentro do hamburguer', s.open && s.navOpen, s);
    s = await key(page, 'Escape'); ck(G, 'mobile: Esc fecha so o seletor', !s.open && s.navOpen && s.focus === 'lang-switch', s);
    s = await key(page, 'Escape'); ck(G, 'mobile: 2o Esc fecha o hamburguer', !s.navOpen && s.focus === 'nav-toggle', s);
    await ctx.close(); }
  // Seletor aberto e foco FORA (usuario clicou no body sem fechar?) -> clique fora fecha; Esc com foco fora do seletor nao mexe no foco
  { const { ctx, page } = await newPage({ width: 1280, height: 800 }, 'en');
    await page.click('.lang-switch'); await page.evaluate(() => { const e = document.querySelector('h1'); e.setAttribute('tabindex', '-1'); e.focus(); });
    let s = await state(page); log[G + '/foco-fora-menu-aberto'] = { open: s.open, focus: s.focus };
    s = await key(page, 'Escape'); log[G + '/esc-foco-fora'] = { open: s.open, focus: s.focus };
    ck(G, 'seletor aberto + foco fora (programatico): Esc fecha sem roubar foco', !s.open && s.focus !== 'lang-switch', s);
    await ctx.close(); }
  // Resize: abre hamburguer, vai para desktop
  { const { ctx, page } = await newPage({ width: 375, height: 667 }, 'en');
    await page.click('.nav-toggle'); await page.setViewportSize({ width: 1280, height: 800 }); await page.waitForTimeout(100);
    const vis = await page.locator('.lang-switch').isVisible(); ck(G, 'resize mobile->desktop: seletor visivel', vis, vis);
    await page.focus('.lang-switch'); await page.keyboard.press('Enter'); const s = await state(page); ck(G, 'resize: seletor funciona', s.open, s); await ctx.close(); }
  // Tamanho do alvo / lang-menu dentro do viewport (desktop)
  { const { ctx, page } = await newPage({ width: 1280, height: 800 }, 'de');
    await page.focus('.lang-switch'); await page.keyboard.press('Enter');
    const box = await page.evaluate(() => { const r = document.querySelector('.lang-menu').getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom, vw: innerWidth, vh: innerHeight, scrollW: document.documentElement.scrollWidth }; });
    ck(G, 'desktop DE: menu aberto dentro do viewport, sem rolagem horizontal', box.r <= box.vw && box.l >= 0 && box.scrollW <= box.vw, box);
    await ctx.close(); }
}

const fails = checks.filter((c) => !c.ok);
fs.writeFileSync(path.join(OUT, 'evidencias', `teclado-idioma-${TAG}.json`), JSON.stringify({ base: BASE, total: checks.length, falhas: fails.length, fails, checks, log }, null, 2));
console.log(`checks=${checks.length} falhas=${fails.length}`);
await browser.close();
