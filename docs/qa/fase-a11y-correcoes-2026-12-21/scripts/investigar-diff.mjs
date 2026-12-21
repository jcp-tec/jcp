import { chromium } from '@playwright/test';
import path from 'node:path'; import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'fase-a11y-correcoes-2026-12-21');
const S = { baseline: 'http://127.0.0.1:4181', atual: 'http://127.0.0.1:4180' };
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const out = {};
for (const side of ['baseline', 'atual']) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce', locale: 'en-US' });
  await ctx.addInitScript(() => localStorage.setItem('jcp-lang', 'pt'));
  const page = await ctx.newPage();
  const reqs = [];
  page.on('requestfailed', (r) => reqs.push('FAILED ' + r.url()));
  await page.goto(S[side] + '/index.html', { waitUntil: 'load' });
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } });
  await page.waitForTimeout(3000);
  out[side] = await page.evaluate(() => [...document.images].map((i) => ({ src: i.getAttribute('src').slice(-40), loading: i.loading, complete: i.complete, nat: i.naturalWidth, w: Math.round(i.getBoundingClientRect().width) })));
  out[side + 'Failed'] = reqs;
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.locator('#portfolio, .project-card').first().scrollIntoViewIfNeeded();
  await page.screenshot({ path: path.join(OUT, 'screenshots', side, 'index-pt-portfolio-1280.png') });
  await ctx.close();
}
fs.writeFileSync(path.join(OUT, 'evidencias', 'investigacao-diff-index-pt.json'), JSON.stringify(out, null, 1));
console.log(JSON.stringify(out.baseline.filter(i=>!i.complete||!i.nat)), JSON.stringify(out.atual.filter(i=>!i.complete||!i.nat)), out.baselineFailed, out.atualFailed);
await browser.close();
