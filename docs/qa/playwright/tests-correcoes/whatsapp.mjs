// Contraste do botao do WhatsApp (721/960/1280 + mobile) e feedback de hover/focus. Baseline x atual.
import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(here, '..', '..', 'fase-a11y-correcoes-2026-12-21');
const SERVERS = { baseline: 'http://127.0.0.1:4181', atual: 'http://127.0.0.1:4180' };
const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return +((x + 0.05) / (y + 0.05)).toFixed(2); };
const rgb = (s) => s.match(/[\d.]+/g).slice(0, 3).map(Number);
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const out = {};
for (const side of ['baseline', 'atual']) {
  out[side] = {};
  for (const [w, h] of [[375, 667], [720, 800], [721, 800], [960, 800], [1280, 800]]) {
    for (const reduced of ['no-preference', 'reduce']) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: reduced, serviceWorkers: 'block' });
      const page = await ctx.newPage();
      await page.goto(SERVERS[side] + '/index.html', { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(1500);
      const q = () => page.evaluate(() => { const e = document.querySelector('.whatsapp-float'); const c = getComputedStyle(e); const l = document.querySelector('.whatsapp-float-label'); const r = e.getBoundingClientRect();
        return { bg: c.backgroundColor, color: c.color, transform: c.transform, outline: c.outlineStyle + ' ' + c.outlineWidth + ' ' + c.outlineColor, shadow: c.boxShadow, labelVisible: l && getComputedStyle(l).display !== 'none', fontSize: getComputedStyle(l).fontSize, w: Math.round(r.width), h: Math.round(r.height), op: c.opacity }; });
      const normal = await q();
      await page.hover('.whatsapp-float'); await page.waitForTimeout(400);
      const hover = await q();
      await page.mouse.move(2, 2); await page.waitForTimeout(400);
      await page.focus('.whatsapp-float'); await page.keyboard.press('Tab'); await page.keyboard.press('Shift+Tab'); await page.waitForTimeout(400);
      const focus = await page.evaluate(() => document.activeElement.classList.contains('whatsapp-float')) ? await q() : null;
      const key = `${w}${reduced === 'reduce' ? '-reduce' : ''}`;
      out[side][key] = { normal, hover, focus, contrastNormal: ratio(rgb(normal.color), rgb(normal.bg)), contrastHover: ratio(rgb(hover.color), rgb(hover.bg)),
        hoverMudaAlgo: hover.bg !== normal.bg || hover.transform !== normal.transform || hover.shadow !== normal.shadow,
        focusTemAnel: !!focus && !/^none/.test(focus.outline) };
      if (side === 'atual' && reduced === 'no-preference' && (w === 721 || w === 1280 || w === 375)) {
        const el = page.locator('.whatsapp-float'); const b = await el.boundingBox();
        const clip = { x: Math.max(0, b.x - 40), y: Math.max(0, b.y - 30), width: Math.min(w - Math.max(0, b.x - 40), b.width + 80), height: b.height + 60 };
        await page.mouse.move(2, 2); await page.waitForTimeout(500);
        await page.screenshot({ path: path.join(OUT, 'screenshots', side, `whatsapp-normal-${w}.png`), clip });
        await page.hover('.whatsapp-float'); await page.waitForTimeout(500);
        await page.screenshot({ path: path.join(OUT, 'screenshots', side, `whatsapp-hover-${w}.png`), clip });
        await page.mouse.move(2, 2); await page.focus('.whatsapp-float'); await page.keyboard.press('Tab'); await page.keyboard.press('Shift+Tab'); await page.waitForTimeout(500);
        await page.screenshot({ path: path.join(OUT, 'screenshots', side, `whatsapp-focus-${w}.png`), clip });
      }
      await ctx.close();
    }
  }
}
fs.writeFileSync(path.join(OUT, 'evidencias', 'whatsapp-contraste-hover.json'), JSON.stringify(out, null, 2));
for (const s of Object.keys(out)) for (const k of Object.keys(out[s])) { const o = out[s][k]; console.log(s, k, 'cor', o.normal.bg, 'contraste', o.contrastNormal, 'label', o.normal.labelVisible, o.normal.fontSize, 'hoverMuda', o.hoverMudaAlgo, 'anelFoco', o.focusTemAnel, o.focus && o.focus.outline); }
await browser.close();
