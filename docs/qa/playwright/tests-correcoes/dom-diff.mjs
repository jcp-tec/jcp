// Regressao estrutural: para cada pagina x idioma x viewport, compara baseline x atual elemento a elemento
// (tag, texto, retangulo e estilos computados chave). Independe de timing de imagens/animacoes.
import { chromium } from '@playwright/test';
import fs from 'node:fs'; import path from 'node:path';
import { fileURLToPath } from 'node:url';
const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'fase-a11y-correcoes-2026-12-21');
const S = { baseline: 'http://127.0.0.1:4181', atual: 'http://127.0.0.1:4180' };
const PAGES = ['index', 'solutions', 'team', 'about', 'contact', 'portfolio', 'privacy', 'privacy-social-posting-tool'];
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const snap = async (side, name, lang, w, h) => {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce', locale: 'en-US' });
  await ctx.addInitScript((l) => localStorage.setItem('jcp-lang', l), lang);
  const page = await ctx.newPage();
  await page.goto(S[side] + `/${name}.html`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready); await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {}); await page.waitForTimeout(800);
  const r = await page.evaluate(() => {
    const props = ['color', 'backgroundColor', 'fontSize', 'fontWeight', 'fontFamily', 'display', 'visibility', 'borderTopColor', 'borderTopWidth', 'boxShadow', 'opacity', 'position', 'marginTop', 'paddingTop', 'lineHeight'];
    return [...document.body.querySelectorAll('*')].filter((e) => !e.closest('.carousel, .marquee, .hero-visual, svg')).map((e, i) => {
      const c = getComputedStyle(e), b = e.getBoundingClientRect();
      const o = { i, p: e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (e.className && typeof e.className === 'string' ? '.' + e.className.split(' ').join('.') : ''), t: ([...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.nodeValue.trim()).join(' ')).slice(0, 80), r: [Math.round(b.left), Math.round(b.top + scrollY), Math.round(b.width), Math.round(b.height)] };
      props.forEach((k) => { o[k] = c[k]; }); o.al = e.getAttribute('aria-label') || ''; return o;
    });
  });
  await ctx.close(); return r;
};
const rows = [], diffsAll = [];
for (const name of PAGES) for (const lang of ['en', 'pt', 'de']) for (const [w, h] of [[375, 667], [768, 1024], [1280, 800]]) {
  const a = await snap('baseline', name, lang, w, h), b = await snap('atual', name, lang, w, h);
  const diffs = [];
  if (a.length !== b.length) diffs.push({ tipo: 'numero-de-elementos', a: a.length, b: b.length });
  const n = Math.min(a.length, b.length);
  for (let k = 0; k < n; k++) {
    if (a[k].p !== b[k].p) { diffs.push({ tipo: 'seletor', i: k, a: a[k].p, b: b[k].p }); if (diffs.length > 12) break; continue; }
    const d = Object.keys(a[k]).filter((x) => x !== 'i' && JSON.stringify(a[k][x]) !== JSON.stringify(b[k][x]));
    if (d.length) diffs.push({ tipo: 'estilo/texto', el: a[k].p.slice(0, 70), t: a[k].t.slice(0, 40), campos: d.map((x) => `${x}: ${JSON.stringify(a[k][x])} -> ${JSON.stringify(b[k][x])}`.slice(0, 120)) });
  }
  const nw = diffs.filter((d) => !(d.el && /whatsapp-float/.test(d.el)));
  rows.push({ page: name, lang, vp: w, total: diffs.length, foraDoWhatsapp: nw.length, amostra: nw.slice(0, 6) });
  console.log(name, lang, w, 'difs', diffs.length, 'fora do whatsapp', nw.length);
  diffsAll.push({ page: name, lang, vp: w, diffs });
}
fs.writeFileSync(path.join(OUT, 'evidencias', 'dom-diff.json'), JSON.stringify({ resumo: rows, detalhe: diffsAll }, null, 1));
await browser.close();
