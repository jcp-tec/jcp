// Dropdown de idiomas dentro do hamburguer (375x667 e 320x568): geometria, visibilidade e clicabilidade. Baseline x atual.
import { chromium } from '@playwright/test';
import fs from 'node:fs'; import path from 'node:path';
import { fileURLToPath } from 'node:url';
const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'fase-a11y-correcoes-2026-12-21');
const S = { baseline: 'http://127.0.0.1:4181', atual: 'http://127.0.0.1:4180' };
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const res = {};
for (const side of ['baseline', 'atual']) for (const [w, h] of [[375, 667], [320, 568], [414, 896], [768, 1024]]) for (const how of ['mouse', 'teclado']) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(S[side] + '/index.html'); await page.waitForTimeout(500);
  await page.click('.nav-toggle'); await page.waitForTimeout(150);
  if (how === 'mouse') await page.click('.lang-switch'); else { await page.focus('.lang-switch'); await page.keyboard.press('Enter'); }
  await page.waitForTimeout(300);
  const r = await page.evaluate(() => {
    const m = document.querySelector('.lang-menu'); const mr = m.getBoundingClientRect(); const hd = document.querySelector('.site-header'); const hr = hd.getBoundingClientRect();
    const opts = [...m.querySelectorAll('li')].map((li) => { const b = li.getBoundingClientRect(); const cx = Math.min(Math.max(b.left + b.width / 2, 1), innerWidth - 1), cy = b.top + b.height / 2; const el = document.elementFromPoint(cx, cy); return { lang: li.dataset.lang, left: Math.round(b.left), right: Math.round(b.right), top: Math.round(b.top), bottom: Math.round(b.bottom), fullyInViewport: b.left >= 0 && b.right <= innerWidth && b.top >= 0 && b.bottom <= innerHeight, hit: el === li || li.contains(el) }; });
    return { menu: { left: Math.round(mr.left), right: Math.round(mr.right), top: Math.round(mr.top), bottom: Math.round(mr.bottom), w: Math.round(mr.width) }, vw: innerWidth, vh: innerHeight, headerScrollTop: hd.scrollTop, headerScrollH: hd.scrollHeight, headerClientH: hd.clientHeight, opts, anyClippedLeft: mr.left < 0 };
  });
  res[`${side}/${w}x${h}/${how}`] = r;
  if (w === 375 || w === 320) await page.screenshot({ path: path.join(OUT, 'screenshots', side, `menu-mobile-idioma-${how}-${w}.png`) });
  await ctx.close();
}
fs.writeFileSync(path.join(OUT, 'evidencias', 'menu-mobile-dropdown.json'), JSON.stringify(res, null, 2));
for (const [k, v] of Object.entries(res)) console.log(k, 'menu', JSON.stringify(v.menu), 'opts totalmente visiveis:', v.opts.filter((o) => o.fullyInViewport).length + '/3', 'clicaveis:', v.opts.filter((o) => o.hit).length + '/3', 'hdrScroll', v.headerScrollTop);
await browser.close();
