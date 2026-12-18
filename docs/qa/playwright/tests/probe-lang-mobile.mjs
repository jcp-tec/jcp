// Sonda: o menu de idiomas fica visivel/clicavel com o menu mobile aberto? (usa a API do playwright direto)
import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const srv = spawn(process.execPath, ['server.mjs'], { cwd: path.join(here, '..'), env: { ...process.env, QA_PORT: '4175' }, stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 1000));
const out = [];
try {
  const b = await chromium.launch({ channel: 'chrome' });
  for (const vp of [{ width: 375, height: 667 }, { width: 375, height: 500 }, { width: 800, height: 700 }]) {
    const ctx = await b.newContext({ viewport: vp, reducedMotion: 'reduce' });
    const p = await ctx.newPage(); await p.goto('http://127.0.0.1:4175/index.html'); await p.waitForLoadState('networkidle').catch(() => {});
    await p.locator('.nav-toggle').click(); await p.locator('.lang-switch').first().click(); await p.waitForTimeout(200);
    const r = await p.evaluate(() => {
      const lis = [...document.querySelectorAll('.lang-menu li')].map((li) => { const r = li.getBoundingClientRect(); const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return { t: li.textContent.trim(), top: Math.round(r.top), bottom: Math.round(r.bottom), w: Math.round(r.width), hit: top === li || li.contains(top) }; });
      const h = document.querySelector('.site-header').getBoundingClientRect();
      return { vh: innerHeight, headerBottom: Math.round(h.bottom), headerOverflowY: getComputedStyle(document.querySelector('.site-header')).overflowY, menuDisplay: getComputedStyle(document.querySelector('.lang-menu')).display, lis };
    });
    out.push({ vp, ...r });
    await p.screenshot({ path: path.join(here, '..', '..', 'fase-a11y-perf-2026-12-18', 'screenshots', `sonda-idioma-menu-mobile-${vp.width}x${vp.height}.png`) });
    await ctx.close();
  }
  await b.close();
} finally { srv.kill(); }
console.log(JSON.stringify(out, null, 1));
