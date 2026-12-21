// Fase legendas da sede + hover do WhatsApp. Node puro + Playwright (Chrome do sistema).
// Uso: node tests-correcoes/legendas-sede-hover.mjs [baseURL]   (padrao http://127.0.0.1:4181)
import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(here, '..', '..', 'fase-legendas-sede-2026-12-21');
const BASE = process.argv[2] || 'http://127.0.0.1:4181';
const result = { legendas: [], hover: [] };
const browser = await chromium.launch({ channel: 'chrome', headless: true });

// 1) carrossel sem legendas, em 3 larguras x EN/PT (e DE so na checagem de texto)
for (const lang of ['en', 'pt', 'de']) {
  for (const width of [375, 768, 1280]) {
    if (lang === 'de' && width !== 1280) continue;
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    await ctx.addInitScript((l) => localStorage.setItem('jcp-lang', l), lang);
    const page = await ctx.newPage();
    await page.goto(`${BASE}/about.html`, { waitUntil: 'load' });
    const carousel = page.locator('.carousel');
    await carousel.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const info = await page.evaluate(() => {
      const c = document.querySelector('.carousel');
      const slides = [...c.querySelectorAll('.carousel-slide')];
      return {
        htmlLang: document.documentElement.lang,
        figcaptions: c.querySelectorAll('figcaption, .media-caption').length,
        slideCount: slides.length,
        slideSizes: slides.map((s) => { const r = s.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; }),
        imgFills: slides.map((s) => { const i = s.querySelector('img').getBoundingClientRect(), r = s.getBoundingClientRect(); return Math.abs(i.height - r.height) < 1 && Math.abs(i.width - r.width) < 1; }),
        bodyHasKitchen: /kitchen counter|balc[aã]o da cozinha|k[uü]chentheke/i.test(c.textContent),
        hScroll: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      };
    });
    result.legendas.push({ lang, width, ...info });
    if (lang !== 'de') await carousel.screenshot({ path: path.join(OUT, `carrossel-${lang}-${width}.png`) });
    await ctx.close();
  }
}

// 2) hover do WhatsApp: transform/filter computados (motion normal e reduced)
for (const reducedMotion of ['no-preference', 'reduce']) {
  for (const width of [375, 1280]) {
    const ctx = await browser.newContext({ viewport: { width, height: 800 }, reducedMotion });
    const page = await ctx.newPage();
    await page.goto(`${BASE}/index.html`, { waitUntil: 'load' });
    await page.waitForTimeout(1500); // fim da animacao de entrada (0.6s + 0.5s)
    const el = page.locator('.whatsapp-float');
    const read = () => el.evaluate((e) => { const s = getComputedStyle(e); return { transform: s.transform, filter: s.filter, opacity: s.opacity, bg: s.backgroundColor }; });
    await page.mouse.move(5, 5);
    await page.waitForTimeout(400);
    const before = await read();
    await el.hover();
    await page.waitForTimeout(500);
    const during = await read();
    result.hover.push({ reducedMotion, width, before, during, mudou: before.transform !== during.transform || before.filter !== during.filter });
    await ctx.close();
  }
}
await browser.close();
fs.writeFileSync(path.join(OUT, 'medicoes.json'), JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
