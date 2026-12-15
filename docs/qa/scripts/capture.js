#!/usr/bin/env node
// Captura de screenshots + checagens (console, requests, links) do site estático.
// Uso: node capture.js <saida: baseline|atual> [--pages a,b] [--base http://127.0.0.1:8080]
// Requer: playwright (instalado FORA do repo; defina NODE_PATH=<dir>/node_modules) e um servidor estático na raiz do site.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const outName = process.argv[2] || 'baseline';
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i+1] : d; };
const BASE = arg('--base', 'http://127.0.0.1:8080');
const ROOT = path.resolve(__dirname, '..', '..', '..');
const OUT = path.resolve(__dirname, '..', outName);
const pages = (arg('--pages', '') || fs.readdirSync(ROOT).filter(f => f.endsWith('.html')).map(f => f.replace('.html','')).sort().join(',')).split(',');
const VIEWPORTS = [[1280,720],[768,1024],[375,667]];
const LANGS = ['en','pt','de'];
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function load(ctx, p, lang, w, h, findings) {
  const page = await ctx.newPage();
  await page.setViewportSize({ width: w, height: h });
  const tag = `${p}|${lang}|${w}x${h}`;
  page.on('console', m => { if (['error','warning'].includes(m.type())) findings.console.push({ tag, type: m.type(), text: m.text(), url: m.location().url }); });
  page.on('pageerror', e => findings.console.push({ tag, type: 'pageerror', text: String(e) }));
  page.on('response', r => { if (r.status() >= 400) findings.http.push({ tag, status: r.status(), url: r.url() }); });
  page.on('requestfailed', r => findings.failed.push({ tag, url: r.url(), err: r.failure() && r.failure().errorText }));
  await page.addInitScript(l => { try { localStorage.setItem('jcp-lang', l); } catch(e){} }, lang);
  await page.goto(`${BASE}/${p}.html`, { waitUntil: 'networkidle' }).catch(() => {});
  // percorre a página para disparar reveals/lazy
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } window.scrollTo(0, 0); });
  await sleep(500);
  return page;
}

(async () => {
  const browser = await chromium.launch();
  const findings = { console: [], http: [], failed: [], links: [], metrics: [] };
  const info = { browser: browser.version(), date: new Date().toISOString(), base: BASE, pages, viewports: VIEWPORTS, langs: LANGS };
  for (const p of pages) for (const lang of LANGS) for (const [w,h] of VIEWPORTS) {
    // EN: página inteira nos 3 viewports. PT/DE: cabeçalho (topo) + rodapé, nos 3 viewports.
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, locale: lang === 'en' ? 'en-US' : lang === 'pt' ? 'pt-BR' : 'de-DE', reducedMotion: 'reduce' });
    const page = await load(ctx, p, lang, w, h, findings);
    const dir = path.join(OUT, p); fs.mkdirSync(dir, { recursive: true });
    const m = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth, lang: document.documentElement.lang, title: document.title, font: getComputedStyle(document.body).fontFamily, h1: document.querySelectorAll('h1').length }));
    findings.metrics.push({ page: p, lang, vp: `${w}x${h}`, ...m, hscroll: m.sw > m.iw });
    if (lang === 'en') {
      await page.screenshot({ path: path.join(dir, `${w}x${h}.png`), fullPage: true });
      if (w === 1280) {
        // coleta links (apenas uma vez por página)
        findings.links.push(...await page.evaluate(() => [...document.querySelectorAll('a[href]')].map(a => ({ href: a.getAttribute('href'), text: a.textContent.trim().slice(0,40) }))).then(l => l.map(x => ({ page: p, ...x }))));
      }
    } else {
      await page.screenshot({ path: path.join(dir, `${lang}-header-${w}x${h}.png`) });
      const f = await page.$('footer');
      if (f) { await f.scrollIntoViewIfNeeded(); await sleep(300); await f.screenshot({ path: path.join(dir, `${lang}-footer-${w}x${h}.png`) }); }
    }
    await ctx.close();
  }
  // verificação de links internos (HTTP + âncoras)
  const ctx = await browser.newContext();
  const seen = new Map(), idCache = new Map();
  findings.brokenLinks = [];
  const ids = async (file) => { if (!idCache.has(file)) { const r = await ctx.request.get(`${BASE}/${file}`); const t = r.ok() ? await r.text() : ''; idCache.set(file, new Set([...t.matchAll(/\sid=["']([^"']+)["']/g)].map(x => x[1]))); } return idCache.get(file); };
  for (const l of findings.links) {
    const h = l.href;
    if (/^(mailto:|tel:|javascript:|https?:\/\/(?!127\.0\.0\.1|localhost))/.test(h)) { if (/^https?:/.test(h)) findings.external = (findings.external||new Set()).add(h); continue; }
    const [pathPart, hash] = h.split('#');
    const file = pathPart || `${l.page}.html`;
    const key = file;
    if (!seen.has(key)) { const r = await ctx.request.get(`${BASE}/${file}`); seen.set(key, r.status()); }
    if (seen.get(key) >= 400) findings.brokenLinks.push({ ...l, reason: `HTTP ${seen.get(key)}` });
    else if (hash && !(await ids(file)).has(hash)) findings.brokenLinks.push({ ...l, reason: `âncora #${hash} inexistente` });
  }
  findings.external = [...(findings.external || [])];
  await ctx.close(); await browser.close();
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, 'findings.json'), JSON.stringify({ info, ...findings }, null, 2));
  console.log(`ok: ${OUT}\nconsole:${findings.console.length} http>=400:${findings.http.length} failed:${findings.failed.length} brokenLinks:${findings.brokenLinks.length} hscroll:${findings.metrics.filter(m=>m.hscroll).length}`);
})();
