// Itens 1 e 2: matriz de viewports (breakpoints +-1px e dispositivos) e zoom 200%, EN/PT/DE.
import { test, expect } from '@playwright/test';
import { PAGES, LANGS, OUT, setLang, load, writeJSON, ensure, slug } from './helpers.mjs';
import path from 'node:path';

// Breakpoints reais de assets/css/style.css (grep @media): 360, 380(carousel dot), 480, 560, 720, 960, 1010
const BPS = [360, 480, 560, 720, 960, 1010];
const VPS = [];
for (const b of BPS) for (const d of [-1, 0, 1]) VPS.push({ w: b + d, h: 800, tag: `bp${b}${d >= 0 ? '+' : ''}${d}` });
VPS.push({ w: 320, h: 568 }, { w: 375, h: 667 }, { w: 390, h: 844 }, { w: 414, h: 896 },
  { w: 768, h: 1024 }, { w: 820, h: 1180 }, { w: 1024, h: 768 }, { w: 1280, h: 720 },
  { w: 1440, h: 900 }, { w: 1920, h: 1080 }, { w: 2560, h: 1440 },
  { w: 667, h: 375, tag: 'land' }, { w: 844, h: 390, tag: 'land' });

// Zoom 200% = viewport de metade da largura em CSS px (1.4.10 Reflow: 320 CSS px = 400% em 1280)
const ZOOM = [
  { w: 640, h: 360, tag: 'zoom200-de-1280' }, { w: 512, h: 384, tag: 'zoom200-de-1024' },
  { w: 384, h: 512, tag: 'zoom200-de-768' }, { w: 188, h: 334, tag: 'zoom200-de-375' },
  { w: 320, h: 256, tag: 'zoom400-de-1280' },
];

async function measure(page) {
  return page.evaluate(() => {
    const vw = window.innerWidth;
    const de = document.documentElement;
    const out = { vw, scrollWidth: de.scrollWidth, clientWidth: de.clientWidth, bodyScrollWidth: document.body.scrollWidth, offenders: [], clipped: [], outside: [] };
    const label = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).slice(0, 3).join('.') : '');
    const clipsX = (el) => { const o = getComputedStyle(el).overflowX; return o === 'hidden' || o === 'auto' || o === 'scroll' || o === 'clip'; };
    const clippedByAncestor = (el) => {
      for (let a = el.parentElement; a && a !== document.documentElement; a = a.parentElement) {
        if (a === document.body) { if (clipsX(a)) return true; continue; }
        if (clipsX(a)) return true;
        if (getComputedStyle(a).position === 'fixed') return false;
      }
      return false;
    };
    for (const el of document.body.querySelectorAll('*')) {
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      if (['SCRIPT', 'STYLE', 'TITLE', 'META', 'LINK', 'HEAD'].includes(el.tagName)) continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) continue;
      if (el.closest('.form-honeypot')) continue;
      if ((r.right > vw + 1 || r.left < -1) && !clippedByAncestor(el)) {
        // texto/elementos que de fato estouram a viewport
        out.offenders.push({ el: label(el), left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width), text: (el.textContent || '').trim().slice(0, 40) });
      }
      // fora do .container
      const c = el.closest('.container');
      if (c && c !== el && !clippedByAncestor(el)) {
        const cr = c.getBoundingClientRect();
        if (r.width > 0 && (r.right > cr.right + 1.5 || r.left < cr.left - 1.5) && cs.position !== 'fixed' && cs.position !== 'absolute') {
          out.outside.push({ el: label(el), left: Math.round(r.left), right: Math.round(r.right), cLeft: Math.round(cr.left), cRight: Math.round(cr.right) });
        }
      }
    }
    // texto realmente cortado: retangulo do texto fora do retangulo de um ancestral com overflow hidden/clip
    const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n = tw.nextNode(); n; n = tw.nextNode()) {
      const txt = n.nodeValue.trim();
      if (!txt) continue;
      const pe = n.parentElement;
      if (!pe || ['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(pe.tagName) || pe.closest('.tech-marquee, .carousel-track, .marquee, .form-honeypot')) continue;
      const pcs = getComputedStyle(pe);
      if (pcs.display === 'none' || pcs.visibility === 'hidden') continue;
      const range = document.createRange(); range.selectNodeContents(n);
      const rects = [...range.getClientRects()].filter((r) => r.width > 0);
      if (!rects.length) continue;
      for (let a = pe; a && a !== document.documentElement; a = a.parentElement) {
        const acs = getComputedStyle(a);
        if (acs.overflowX === 'hidden' || acs.overflowX === 'clip') {
          const ar = a.getBoundingClientRect();
          if (ar.width === 0) break;
          if (rects.some((r) => r.right > ar.right + 1.5 || r.left < ar.left - 1.5)) {
            out.clipped.push({ el: label(a), text: txt.slice(0, 40), textRight: Math.round(Math.max(...rects.map((r) => r.right))), clipRight: Math.round(ar.right) });
          }
          break;
        }
      }
    }
    for (const k of ['offenders', 'clipped', 'outside']) {
      const seen = new Set(); out[k] = out[k].filter((o) => { const key = o.el + o.right; if (seen.has(key)) return false; seen.add(key); return true; }).slice(0, 8);
    }
    return out;
  });
}

async function settle(page) {
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  await page.waitForTimeout(60);
}

for (const name of PAGES) {
  for (const lang of LANGS) {
    test(`viewports ${name} [${lang}]`, async ({ browser }) => {
      const context = await browser.newContext({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' });
      await setLang(context, lang);
      const page = await context.newPage();
      await load(page, name);
      const results = [];
      for (const v of [...VPS, ...ZOOM]) {
        await page.setViewportSize({ width: v.w, height: v.h });
        await settle(page);
        const m = await measure(page);
        const hOverflow = m.scrollWidth > m.clientWidth || m.scrollWidth > m.vw || m.bodyScrollWidth > m.vw;
        const fail = hOverflow || m.offenders.length > 0;
        const rec = { page: name, lang, w: v.w, h: v.h, tag: v.tag || '', hOverflow, fail, ...m };
        // Zoom: funcionalidade do cabecalho/menu
        if (v.tag && v.tag.startsWith('zoom')) {
          rec.zoom = await page.evaluate(() => {
            const vw = window.innerWidth;
            const vis = (s) => { const e = document.querySelector(s); if (!e) return null; const cs = getComputedStyle(e); const r = e.getBoundingClientRect(); return { display: cs.display, left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width), h: Math.round(r.height), inView: r.left >= -1 && r.right <= vw + 1 }; };
            return { navToggle: vis('.nav-toggle'), mainNav: vis('.main-nav'), langSwitch: vis('.lang-switch'), cta: vis('.btn-outline'), logo: vis('.logo') };
          });
          const tog = page.locator('.nav-toggle');
          if (await tog.isVisible()) {
            await tog.click();
            await settle(page);
            rec.zoom.menuOpen = await page.evaluate(() => {
              const vw = window.innerWidth;
              const links = [...document.querySelectorAll('.main-nav a')].map((a) => { const r = a.getBoundingClientRect(); return { t: a.textContent.trim(), vis: r.width > 0 && r.height > 0, inView: r.left >= -1 && r.right <= vw + 1 }; });
              return { expanded: document.querySelector('.nav-toggle').getAttribute('aria-expanded'), links, scrollWidth: document.documentElement.scrollWidth, vw };
            });
            await tog.click();
          }
        }
        if (fail) {
          rec.shot = `screenshots/layout-${name}-${lang}-${v.w}x${v.h}.png`;
          ensure(path.join(OUT, 'screenshots'));
          await page.screenshot({ path: path.join(OUT, rec.shot), fullPage: false }).catch(() => {});
        }
        results.push(rec);
      }
      await context.close();
      writeJSON(`evidencias/layout/${name}-${lang}.json`, results);
      // 188px (200% de um celular de 375) esta abaixo dos 320 CSS px do WCAG 1.4.10: fica registrado, mas nao reprova
      expect.soft(results.filter((r) => r.w >= 320 && r.fail).map((r) => `${r.w}x${r.h} sw=${r.scrollWidth} ${r.offenders[0] ? r.offenders[0].el : ''}`), 'rolagem horizontal / elemento fora da viewport').toEqual([]);
    });
  }
}
