// Cobertura i18n estatica: texto (e atributos) de cada pagina em EN sem entrada pt/de em i18n.js; chaves duplicadas por bloco.
import { chromium } from '@playwright/test';
import fs from 'node:fs'; import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(here, '..', '..', '..', '..');
const OUT = path.resolve(here, '..', '..', 'fase-a11y-correcoes-2026-12-21');
const PAGES = ['index', 'solutions', 'team', 'about', 'contact', 'portfolio', 'privacy', 'privacy-social-posting-tool'];
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const res = { semTraducao: {}, duplicadas: {} };
for (const name of PAGES) {
  const ctx = await browser.newContext({ locale: 'en-US' });
  await ctx.addInitScript(() => localStorage.setItem('jcp-lang', 'en'));
  const page = await ctx.newPage();
  await page.goto(`http://127.0.0.1:4180/${name}.html`); await page.waitForTimeout(400);
  const r = await page.evaluate(() => {
    const I = window.JCP_I18N; const skip = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'SVG']); const out = { pt: [], de: [] };
    const seen = new Set();
    const check = (txt, where) => { if (!txt || seen.has(txt)) return; seen.add(txt); if (!/[A-Za-z]{3}/.test(txt)) return; for (const l of ['pt', 'de']) if (!I[l][txt]) out[l].push(where + ': ' + txt.slice(0, 110)); };
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n; while ((n = w.nextNode())) { const p = n.parentElement; if (!p || skip.has(p.tagName) || !n.nodeValue.trim()) continue; check(n.nodeValue.trim(), 'texto'); }
    document.querySelectorAll('[placeholder],[alt],[aria-label],[title]').forEach((e) => ['placeholder', 'alt', 'aria-label', 'title'].forEach((a) => { const v = e.getAttribute(a); if (v && v.trim()) check(v.trim(), a); }));
    return out;
  });
  res.semTraducao[name] = r; await ctx.close();
}
await browser.close();
// duplicatas por bloco (pt/de/meta) no codigo-fonte
const src = fs.readFileSync(path.join(REPO, 'assets/js/i18n.js'), 'utf8').split(/\r?\n/);
let block = 'topo'; const seen = {};
src.forEach((ln, i) => {
  const b = ln.match(/^  (\w+): \{/); if (b) { block = b[1]; return; }
  const m = ln.match(/^    ((?:'(?:[^'\\]|\\.)*')|(?:"(?:[^"\\]|\\.)*")):/); if (!m) return;
  const k = block + '|' + m[1]; (seen[k] = seen[k] || []).push(i + 1);
});
res.duplicadas = Object.fromEntries(Object.entries(seen).filter(([, v]) => v.length > 1).map(([k, v]) => [k.slice(0, 120), v]));
fs.writeFileSync(path.join(OUT, 'evidencias', 'i18n-cobertura.json'), JSON.stringify(res, null, 2));
for (const [p, r] of Object.entries(res.semTraducao)) console.log(p, 'pt sem entrada:', r.pt.length, 'de sem entrada:', r.de.length, r.pt.slice(0, 3), r.de.slice(0, 3));
console.log('duplicadas', Object.keys(res.duplicadas).length, JSON.stringify(res.duplicadas).slice(0, 400));
