// Regressao visual: baseline (a837be9 extraido) x working tree. 8 paginas x 3 idiomas x 3 viewports.
// Uso: node tests-correcoes/visual.mjs   (servidores: 4181=baseline, 4180=atual; ver scripts/server-root.mjs)
import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(here, '..', '..', 'fase-a11y-correcoes-2026-12-21');
const PAGES = ['index', 'solutions', 'team', 'about', 'contact', 'portfolio', 'privacy', 'privacy-social-posting-tool'];
const LANGS = ['en', 'pt', 'de'];
const VPS = [[375, 667], [768, 1024], [1280, 800]];
const SERVERS = { baseline: 'http://127.0.0.1:4181', atual: 'http://127.0.0.1:4180' };

const browser = await chromium.launch({ channel: 'chrome', headless: true });
async function shot(side, name, lang, [w, h]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce', locale: 'en-US', serviceWorkers: 'block' });
  await ctx.addInitScript((l) => { try { localStorage.setItem('jcp-lang', l); } catch (e) {} }, lang);
  const page = await ctx.newPage();
  await page.goto(`${SERVERS[side]}/${name}.html`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts && document.fonts.ready);
  await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(Number(process.env.WAIT||1600));
  // rola ate o fim e volta (dispara lazy images) e congela hero-motion/marquee
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } window.scrollTo(0, 0); });
  await page.waitForTimeout(500);
  const dir = path.join(OUT, 'screenshots', side, name, lang);
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `${w}x${h}.png`);
  await page.screenshot({ path: file, fullPage: true });
  await ctx.close();
  return file;
}
const cmpCtx = await browser.newContext();
const cmp = await cmpCtx.newPage();
await cmp.goto('about:blank');
async function compare(a, b, out) {
  const A = fs.readFileSync(a).toString('base64'), B = fs.readFileSync(b).toString('base64');
  const r = await cmp.evaluate(async ([A, B]) => {
    const load = (s) => new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.src = 'data:image/png;base64,' + s; });
    const [ia, ib] = await Promise.all([load(A), load(B)]);
    const W = Math.max(ia.width, ib.width), H = Math.max(ia.height, ib.height);
    const mk = (img) => { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#ff00ff'; x.fillRect(0, 0, W, H); x.drawImage(img, 0, 0); return x.getImageData(0, 0, W, H); };
    const da = mk(ia), db = mk(ib);
    const dc = document.createElement('canvas'); dc.width = W; dc.height = H; const dx = dc.getContext('2d'); const od = dx.createImageData(W, H);
    let n = 0; const cells = new Map(); const CS = 40;
    let minx = 1e9, miny = 1e9, maxx = -1, maxy = -1;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      const d = Math.abs(da.data[i] - db.data[i]) + Math.abs(da.data[i + 1] - db.data[i + 1]) + Math.abs(da.data[i + 2] - db.data[i + 2]);
      if (d > 12) { n++; od.data[i] = 255; od.data[i + 1] = 0; od.data[i + 2] = 0; od.data[i + 3] = 255; if (x < minx) minx = x; if (x > maxx) maxx = x; if (y < miny) miny = y; if (y > maxy) maxy = y; const k = Math.floor(x / CS) + ',' + Math.floor(y / CS); cells.set(k, (cells.get(k) || 0) + 1); }
      else { od.data[i] = od.data[i + 1] = od.data[i + 2] = Math.round((da.data[i] + da.data[i + 1] + da.data[i + 2]) / 3 * 0.3 + 180); od.data[i + 3] = 255; }
    }
    dx.putImageData(od, 0, 0);
    return { sizeA: [ia.width, ia.height], sizeB: [ib.width, ib.height], diffPixels: n, ratio: n / (W * H), bbox: n ? [minx, miny, maxx, maxy] : null, cells: cells.size, png: n ? dc.toDataURL('image/png').split(',')[1] : null };
  }, [A, B]);
  if (r.png) { fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, Buffer.from(r.png, 'base64')); }
  delete r.png;
  return r;
}
const results = [];
const ONLY = process.env.ONLY ? process.env.ONLY.split(",") : null;
for (const name of PAGES) for (const lang of LANGS) for (const vp of VPS) {
  if (ONLY && !ONLY.includes(`${name}:${lang}:${vp[0]}`)) continue;
  const a = await shot('baseline', name, lang, vp);
  const b = await shot('atual', name, lang, vp);
  const r = await compare(a, b, path.join(OUT, 'screenshots', 'diff', name, lang, `${vp[0]}x${vp[1]}.png`));
  results.push({ page: name, lang, vp: vp.join('x'), ...r });
  console.log(name, lang, vp.join('x'), r.diffPixels, JSON.stringify(r.bbox), r.sizeA.join('x'), r.sizeB.join('x'));
}
fs.writeFileSync(path.join(OUT, "evidencias", ONLY ? "visual-diff-rerun.json" : "visual-diff.json"), JSON.stringify(results, null, 2));
await browser.close(); await cmpCtx.close().catch(() => {});
