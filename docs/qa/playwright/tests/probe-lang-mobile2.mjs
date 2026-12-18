import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const srv = spawn(process.execPath, ['server.mjs'], { cwd: path.join(here, '..'), env: { ...process.env, QA_PORT: '4175' }, stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 1000));
try {
  const b = await chromium.launch({ channel: 'chrome' });
  const ctx = await b.newContext({ viewport: { width: 375, height: 667 }, reducedMotion: 'reduce', hasTouch: true });
  const p = await ctx.newPage(); await p.goto('http://127.0.0.1:4175/index.html'); await p.waitForLoadState('networkidle').catch(() => {});
  await p.locator('.nav-toggle').click(); await p.locator('.lang-switch').first().click(); await p.waitForTimeout(200);
  const r1 = await p.evaluate(() => { const h = document.querySelector('.site-header'); return { scrollH: h.scrollHeight, clientH: h.clientHeight }; });
  // tentativa real de usuario: rolar o header e clicar em Deutsch
  await p.evaluate(() => { document.querySelector('.site-header').scrollTop = 200; });
  await p.waitForTimeout(150);
  const vis = await p.evaluate(() => { const li = [...document.querySelectorAll('.lang-menu li')][2]; const r = li.getBoundingClientRect(); const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return { top: Math.round(r.top), hit: li.contains(t) }; });
  await p.screenshot({ path: path.join(here, '..', '..', 'fase-a11y-perf-2026-12-18', 'screenshots', 'sonda-idioma-menu-mobile-rolado-375.png') });
  let clicked = false;
  try { await p.locator('.lang-menu li', { hasText: 'Deutsch' }).click({ timeout: 2000 }); clicked = true; } catch (e) { clicked = String(e).slice(0, 120); }
  const lang = await p.evaluate(() => document.documentElement.lang);
  console.log(JSON.stringify({ r1, vis, clicked, lang }));
  await b.close();
} finally { srv.kill(); }
