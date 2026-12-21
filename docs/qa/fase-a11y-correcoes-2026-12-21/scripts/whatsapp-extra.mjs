// (1) valida em pagina (sem tocar no codigo) que animation-fill-mode:backwards faz o hover scale funcionar
// (2) foco do WhatsApp sobre o rodape escuro
import { chromium } from '@playwright/test';
import path from 'node:path'; import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'fase-a11y-correcoes-2026-12-21');
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'no-preference' });
const page = await ctx.newPage();
await page.goto('http://127.0.0.1:4180/index.html'); await page.waitForTimeout(1800);
const q = () => page.evaluate(() => getComputedStyle(document.querySelector('.whatsapp-float')).transform);
const res = {};
await page.hover('.whatsapp-float'); await page.waitForTimeout(400); res.hoverAtual = await q();
await page.mouse.move(2, 2);
await page.addStyleTag({ content: '.whatsapp-float{animation-fill-mode:backwards !important}' });
await page.waitForTimeout(300); res.normalComFix = await q();
await page.hover('.whatsapp-float'); await page.waitForTimeout(400); res.hoverComFix = await q();
await page.mouse.move(2, 2);
// foco sobre o rodape
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await page.waitForTimeout(300);
await page.focus('.whatsapp-float'); await page.keyboard.press('Tab'); await page.keyboard.press('Shift+Tab'); await page.waitForTimeout(300);
await page.screenshot({ path: path.join(OUT, 'screenshots', 'atual', 'whatsapp-foco-sobre-rodape-1280.png'), clip: { x: 880, y: 640, width: 400, height: 160 } });
res.footerBg = await page.evaluate(() => getComputedStyle(document.querySelector('.site-footer, footer')).backgroundColor);
fs.writeFileSync(path.join(OUT, 'evidencias', 'whatsapp-hover-animacao.json'), JSON.stringify(res, null, 2));
console.log(res);
await browser.close();
