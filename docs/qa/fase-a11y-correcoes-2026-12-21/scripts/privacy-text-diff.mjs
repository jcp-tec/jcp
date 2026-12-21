// Diferenca de texto visivel nas paginas de privacidade (baseline x atual), por idioma. Mudanca de conteudo, nao de visual.
import { chromium } from '@playwright/test';
import fs from 'node:fs'; import path from 'node:path';
import { fileURLToPath } from 'node:url';
const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'fase-a11y-correcoes-2026-12-21');
const S = { baseline: 'http://127.0.0.1:4181', atual: 'http://127.0.0.1:4180' };
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const res = {};
for (const name of ['privacy', 'privacy-social-posting-tool']) for (const lang of ['en', 'pt', 'de']) {
  const t = {};
  for (const side of Object.keys(S)) {
    const ctx = await browser.newContext({ locale: 'en-US' }); await ctx.addInitScript((l) => localStorage.setItem('jcp-lang', l), lang);
    const p = await ctx.newPage(); await p.goto(S[side] + `/${name}.html`); await p.waitForTimeout(500);
    t[side] = await p.evaluate(() => { document.querySelectorAll('details').forEach((d) => { d.open = true; }); return document.body.innerText.split(/\n+/).map((s) => s.trim()).filter(Boolean); });
    await ctx.close();
  }
  const A = new Set(t.baseline), B = new Set(t.atual);
  res[`${name}/${lang}`] = { removidas: t.baseline.filter((x) => !B.has(x)), adicionadas: t.atual.filter((x) => !A.has(x)) };
}
fs.writeFileSync(path.join(OUT, 'evidencias', 'privacy-text-diff.json'), JSON.stringify(res, null, 1));
for (const [k, v] of Object.entries(res)) console.log(k, 'removidas', v.removidas.length, 'adicionadas', v.adicionadas.length);
console.log(JSON.stringify(res['privacy/en'], null, 1).slice(0, 2500));
await browser.close();
