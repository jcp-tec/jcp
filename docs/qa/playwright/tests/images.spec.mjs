// Item 6/G: todas as imagens carregam (forca loading=eager para vencer o lazy) e nao ha 404 local.
import { test, expect } from '@playwright/test';
import { PAGES, load, writeJSON } from './helpers.mjs';

test('imagens carregam em todas as paginas', async ({ browser }) => {
  const res = {};
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
  for (const name of PAGES) {
    const page = await context.newPage();
    const bad = [];
    page.on('response', (r) => { if (r.status() >= 400) bad.push(r.url() + ' ' + r.status()); });
    await load(page, name);
    await page.evaluate(() => document.querySelectorAll('img[loading="lazy"]').forEach((i) => { i.loading = 'eager'; }));
    await page.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 15000 }).catch(() => {});
    const broken = await page.evaluate(() => [...document.images].filter((i) => !(i.complete && i.naturalWidth > 0)).map((i) => i.getAttribute('src')));
    res[name] = { total: await page.locator('img').count(), quebradas: broken, respostas4xx5xx: bad };
    await page.close();
  }
  await context.close();
  writeJSON('evidencias/imagens.json', res);
  for (const n of PAGES) { expect.soft(res[n].quebradas, `${n}: imagens quebradas`).toEqual([]); expect.soft(res[n].respostas4xx5xx.filter((u) => u.includes('127.0.0.1'))).toEqual([]); }
});
