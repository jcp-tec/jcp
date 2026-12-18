// Item 3: teclado. Tab sequencial, foco visivel, menu hamburguer, seletor de idioma, accordion, carrossel, skip link.
import { test, expect } from '@playwright/test';
import { PAGES, OUT, setLang, load, writeJSON, ensure } from './helpers.mjs';
import path from 'node:path';

const INFO = () => {
  const el = document.activeElement;
  if (!el || el === document.body || el === document.documentElement) return { body: true };
  const cs = getComputedStyle(el);
  const r = el.getBoundingClientRect();
  const snap = (e) => { const c = getComputedStyle(e); return { outlineStyle: c.outlineStyle, outlineWidth: c.outlineWidth, outlineColor: c.outlineColor, boxShadow: c.boxShadow, borderColor: c.borderTopColor, bg: c.backgroundColor, color: c.color, deco: c.textDecorationLine, transform: c.transform }; };
  const cur = snap(el);
  const prev = window.__prevFocus ? { el: window.__prevFocus, snap: snap(window.__prevFocus) } : null;
  window.__prevFocus = el;
  const vh = window.innerHeight, vw = window.innerWidth;
  const hasOutline = cur.outlineStyle !== 'none' && parseFloat(cur.outlineWidth) > 0 && !/rgba\(\d+, \d+, \d+, 0\)/.test(cur.outlineColor);
  return {
    tag: el.tagName.toLowerCase(), id: el.id, cls: (el.className && el.className.baseVal === undefined ? String(el.className) : '').slice(0, 40),
    text: (el.getAttribute('aria-label') || el.textContent || el.value || '').trim().replace(/\s+/g, ' ').slice(0, 40),
    href: el.getAttribute('href') || '', tabindex: el.getAttribute('tabindex'),
    x: Math.round(r.left), y: Math.round(r.top + window.scrollY), w: Math.round(r.width), h: Math.round(r.height),
    inViewport: r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw,
    opacity: cs.opacity, hasOutline,
    outline: cur.outlineStyle + ' ' + cur.outlineWidth + ' ' + cur.outlineColor, boxShadow: cur.boxShadow,
    __cur: cur,
  };
};

async function tabAll(page, max = 200) {
  await page.evaluate(() => { window.__prevFocus = null; document.activeElement && document.activeElement.blur && document.activeElement.blur(); window.scrollTo(0, 0); });
  const stops = [];
  const seen = new Set();
  for (let i = 0; i < max; i++) {
    await page.keyboard.press('Tab');
    await page.evaluate(() => new Promise((res) => { let last = -1, n = 0; const t = () => { if (window.scrollY === last) { if (++n >= 4) return res(); } else { n = 0; last = window.scrollY; } requestAnimationFrame(t); }; t(); }));
    const info = await page.evaluate(INFO);
    if (info.body) { stops.push({ body: true, i }); if (stops.filter((s) => s.body).length >= 2) break; continue; }
    // indicador de foco: outline OU mudanca de estilo versus o estado sem foco (lido no passo seguinte)
    const key = info.tag + info.id + info.href + info.text + info.x + info.y;
    if (seen.has(key)) { stops.push({ cycle: true, i }); break; }
    seen.add(key);
    // estilo sem foco do elemento anterior (para detectar indicadores nao-outline)
    stops.push(info);
  }
  // segunda passada: para cada stop sem outline, avalia mudanca por box-shadow/bg/color comparando com estado desfocado
  for (const s of stops) {
    if (s.body || s.cycle) continue;
    s.indicator = s.hasOutline || (s.boxShadow && s.boxShadow !== 'none');
  }
  return stops;
}

for (const name of PAGES) {
  test(`teclado Tab sequencial ${name} @1280 e @375`, async ({ browser }) => {
    const res = {};
    for (const vp of [{ w: 1280, h: 800 }, { w: 375, h: 667 }]) {
      const context = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, reducedMotion: 'reduce' });
      await setLang(context, 'en');
      const page = await context.newPage();
      await load(page, name);
      const stops = await tabAll(page);
      const real = stops.filter((s) => !s.body && !s.cycle);
      const noIndicator = [];
      // Para os que nao tem outline/box-shadow, compara estilo focado x desfocado diretamente
      for (let k = 0; k < real.length; k++) {
        if (real[k].indicator) continue;
        // re-foca e compara
        const diff = await page.evaluate(({ tag, id, href, text }) => {
          const els = [...document.querySelectorAll(tag)];
          const el = els.find((e) => (id && e.id === id) || (e.getAttribute('href') || '') === href && (e.getAttribute('aria-label') || e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40) === text) || els[0];
          if (!el) return null;
          const s = (e) => { const c = getComputedStyle(e); return [c.backgroundColor, c.color, c.borderTopColor, c.textDecorationLine, c.transform, c.boxShadow].join('|'); };
          el.blur(); const before = s(el); el.focus({ focusVisible: true }); const after = s(el); el.blur();
          return before !== after;
        }, real[k]);
        real[k].changedStyle = diff;
        if (!diff) noIndicator.push(real[k]);
      }
      const hiddenFocus = real.filter((s) => !s.inViewport || s.opacity === '0');
      const positiveTab = real.filter((s) => s.tabindex && Number(s.tabindex) > 0);
      // ordem logica: saltos para tras > 150px no eixo y (exceto elementos fixos do fim, como WhatsApp)
      const backJumps = [];
      for (let k = 1; k < real.length; k++) if (real[k].y < real[k - 1].y - 150 && real[k].y > 120 && !/whatsapp/.test(real[k].cls + real[k].href)) backJumps.push({ from: real[k - 1], to: real[k] });
      const trap = !stops.some((s) => s.cycle || s.body);
      res[vp.w] = { total: real.length, cycled: stops.some((s) => s.cycle), reachedBody: stops.some((s) => s.body), trap, noIndicator: noIndicator.map(({ __cur, ...r }) => r), hiddenFocus: hiddenFocus.map(({ __cur, ...r }) => r), positiveTab: positiveTab.length, backJumps: backJumps.map((b) => ({ from: b.from.text, to: b.to.text, dy: b.to.y - b.from.y })),
        sequence: real.map((s) => `${s.tag}${s.tabindex !== null ? '[tabindex=' + s.tabindex + ']' : ''} "${s.text}" ${s.href}`) };
      if (noIndicator.length || trap) { ensure(path.join(OUT, 'screenshots')); await page.screenshot({ path: path.join(OUT, `screenshots/teclado-${name}-${vp.w}.png`) }).catch(() => {}); }
      await context.close();
    }
    writeJSON(`evidencias/teclado/tab-${name}.json`, res);
    expect.soft(res[1280].trap, 'armadilha de teclado @1280').toBe(false);
    expect.soft(res[1280].noIndicator, 'foco sem indicador @1280').toEqual([]);
    expect.soft(res[375].noIndicator, 'foco sem indicador @375').toEqual([]);
  });
}

test('teclado: menu hamburguer, seletor de idioma, skip link', async ({ browser }) => {
  const out = {};
  const context = await browser.newContext({ viewport: { width: 375, height: 667 }, reducedMotion: 'reduce' });
  await setLang(context, 'en');
  const page = await context.newPage();
  await load(page, 'index');
  const state = () => page.evaluate(() => ({ expanded: document.querySelector('.nav-toggle').getAttribute('aria-expanded'), navOpen: document.querySelector('.site-header').classList.contains('nav-open'), active: document.activeElement.tagName + '.' + (document.activeElement.className || '') + ' "' + (document.activeElement.textContent || '').trim().slice(0, 25) + '"' }));
  await page.focus('.nav-toggle');
  out.menu = { inicial: await state() };
  await page.keyboard.press('Enter'); out.menu.aposEnter = await state();
  await page.keyboard.press('Enter'); out.menu.aposEnter2 = await state();
  await page.keyboard.press('Space'); out.menu.aposEspaco = await state();
  // foco apos abrir: Tab leva para os links do menu?
  await page.keyboard.press('Tab'); out.menu.tabAposAbrir = await state();
  await page.keyboard.press('Tab'); out.menu.tab2 = await state();
  // lang-switch visivel com menu aberto?
  out.menu.langSwitchVisivelAberto = await page.locator('.lang-switch').isVisible();
  await page.focus('.nav-toggle');
  await page.keyboard.press('Escape'); out.menu.aposEsc = await state();
  // menu fechado: links do nav sao focaveis? (display:none => nao)
  await page.focus('.nav-toggle');
  if ((await state()).navOpen) await page.keyboard.press('Enter');
  out.menu.fechadoLinksVisiveis = await page.locator('.main-nav a').first().isVisible();
  out.menu.fechadoLangSwitchVisivel = await page.locator('.lang-switch').isVisible();
  await context.close();

  // Seletor de idioma por teclado (desktop 1280)
  const c2 = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
  await setLang(c2, 'en');
  const p2 = await c2.newPage();
  await load(p2, 'index');
  const sw = () => p2.evaluate(() => ({ open: document.querySelector('.lang-switcher').classList.contains('open'), expanded: document.querySelector('.lang-switch').getAttribute('aria-expanded'), lang: document.documentElement.lang, stored: localStorage.getItem('jcp-lang'), active: document.activeElement.tagName + '.' + (document.activeElement.className || '') + ' "' + (document.activeElement.textContent || '').trim().slice(0, 25) + '"' }));
  await p2.focus('.lang-switch');
  out.lang = { inicial: await sw() };
  await p2.keyboard.press('Enter'); out.lang.aposEnter = await sw();
  await p2.keyboard.press('Tab'); out.lang.tab1 = await sw();
  await p2.focus('.lang-switch');
  await p2.keyboard.press('ArrowDown'); out.lang.arrowDown = await sw();
  await p2.keyboard.press('Enter'); out.lang.arrowDownEnter = await sw();
  out.lang.optionsFocusable = await p2.evaluate(() => [...document.querySelectorAll('.lang-menu li')].map((li) => ({ text: li.textContent.trim(), tabindex: li.getAttribute('tabindex'), role: li.getAttribute('role') })));
  // tentativa completa: abrir e tentar escolher DE so com teclado (Tab/Setas/Enter/Space)
  await p2.focus('.lang-switch'); await p2.keyboard.press('Escape');
  await p2.focus('.lang-switch'); await p2.keyboard.press('Enter');
  for (const k of ['ArrowDown', 'ArrowDown', 'Space', 'Enter']) { await p2.keyboard.press(k); }
  out.lang.tentativaTrocarSoComTeclado = await sw();
  await p2.keyboard.press('Escape'); out.lang.aposEsc = await sw();
  out.lang.conseguiuTrocarPorTeclado = out.lang.tentativaTrocarSoComTeclado.lang !== 'en';
  await c2.close();

  // Skip link
  const c3 = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const p3 = await c3.newPage();
  await load(p3, 'index');
  await p3.keyboard.press('Tab');
  out.skip = await p3.evaluate(() => ({ primeiroFoco: document.activeElement.tagName + ' "' + (document.activeElement.textContent || '').trim().slice(0, 30) + '" ' + (document.activeElement.getAttribute('href') || ''), temMain: !!document.querySelector('main'), mainId: (document.querySelector('main') || {}).id || null, linkAncora: [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href')).slice(0, 5) }));
  await c3.close();
  writeJSON('evidencias/teclado/menu-idioma-skip.json', out);
  expect.soft(out.lang.conseguiuTrocarPorTeclado, 'trocar idioma por teclado').toBe(true);
});

test('teclado: accordion de privacy.html (Enter, Espaco, hash, hashchange)', async ({ browser }) => {
  const out = {};
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
  await setLang(context, 'en');
  const page = await context.newPage();
  const open = () => page.evaluate(() => document.querySelector('#internal-tools').open);
  await load(page, 'privacy');
  out.inicial = await open();
  await page.locator('#internal-tools > summary').focus();
  out.focoSummary = await page.evaluate(() => document.activeElement.tagName);
  await page.keyboard.press('Enter'); out.enter1 = await open();
  await page.keyboard.press('Enter'); out.enter2 = await open();
  await page.keyboard.press('Space'); out.espaco1 = await open();
  await page.keyboard.press('Space'); out.espaco2 = await open();
  await page.keyboard.press('Enter');
  out.links = await page.locator('#internal-tools a').evaluateAll((as) => as.map((a) => ({ t: a.textContent.trim(), href: a.getAttribute('href') })));
  out.ariaExpandedOuSummary = await page.evaluate(() => { const s = document.querySelector('#internal-tools > summary'); return { role: s.getAttribute('role'), ariaExpanded: s.getAttribute('aria-expanded') }; });
  // Tab dentro do grupo aberto chega nos links
  await page.keyboard.press('Tab'); out.tabAposAbrir = await page.evaluate(() => document.activeElement.tagName + ' ' + (document.activeElement.getAttribute('href') || ''));
  // Hash no load
  const c2 = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
  await setLang(c2, 'en');
  const p2 = await c2.newPage();
  await load(p2, 'privacy', '#internal-tools');
  out.hashNoLoad = await p2.evaluate(() => document.querySelector('#internal-tools').open);
  // hashchange
  await p2.evaluate(() => { document.querySelector('#internal-tools').open = false; location.hash = 'top-x'; });
  await p2.waitForTimeout(100);
  out.fechadoAntes = await p2.evaluate(() => document.querySelector('#internal-tools').open);
  await p2.evaluate(() => { location.hash = 'internal-tools'; });
  await p2.waitForTimeout(150);
  out.hashchange = await p2.evaluate(() => document.querySelector('#internal-tools').open);
  await c2.close(); await context.close();
  writeJSON('evidencias/teclado/accordion.json', out);
  expect.soft(out.inicial).toBe(false);
  expect.soft([out.enter1, out.enter2, out.espaco1, out.espaco2]).toEqual([true, false, true, false]);
  expect.soft(out.hashNoLoad).toBe(true);
  expect.soft(out.hashchange).toBe(true);
});

test('teclado: carrossel (about e portfolio)', async ({ browser }) => {
  const out = {};
  for (const name of ['about', 'portfolio']) {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
    await setLang(context, 'en');
    const page = await context.newPage();
    await load(page, name);
    const root = page.locator('[data-carousel]').first();
    const cur = () => root.evaluate((r) => { const d = [...r.querySelectorAll('.carousel-dot')]; return d.findIndex((x) => x.getAttribute('aria-current') === 'true'); });
    const o = { inicial: await cur() };
    await root.locator('.carousel-track').focus();
    await page.keyboard.press('ArrowRight'); await page.waitForTimeout(150); o.arrowRight = await cur();
    await page.keyboard.press('ArrowLeft'); await page.waitForTimeout(150); o.arrowLeft = await cur();
    await root.locator('.carousel-next').focus();
    o.nextFocusavel = await root.locator('.carousel-next').evaluate((b) => document.activeElement === b);
    await page.keyboard.press('Enter'); await page.waitForTimeout(150); o.nextEnter = await cur();
    await root.locator('.carousel-prev').focus(); await page.keyboard.press('Space'); await page.waitForTimeout(150); o.prevSpace = await cur();
    await root.locator('.carousel-dot').nth(2).focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(150); o.dot3Enter = await cur();
    o.trackLabel = await root.evaluate((r) => ({ regionLabel: r.getAttribute('aria-label'), trackRole: r.querySelector('.carousel-track').getAttribute('role'), trackLabel: r.querySelector('.carousel-track').getAttribute('aria-label') }));
    out[name] = o;
    await context.close();
    expect.soft([o.arrowRight, o.arrowLeft, o.nextEnter]).toEqual([1, 0, 1]);
  }
  // index: marquee de tecnologias e outros focaveis
  writeJSON('evidencias/teclado/carrossel.json', out);
});
