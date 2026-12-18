// Item 5 (contraste): complementa o axe, que deixa "incompleto" tudo que tem gradiente/pseudo-elemento/sobreposicao.
// Metodo: esconde o texto (color transparente), tira screenshot full-page, amostra os pixels de fundo sob o retangulo
// de cada texto e calcula a razao WCAG contra a cor real do texto no PIOR pixel. Aproximacao: hover/foco nao medidos,
// header sticky medido em scroll 0, botao flutuante do WhatsApp medido a parte (axe).
import { test, expect } from '@playwright/test';
import { PAGES, LANGS, setLang, load, writeJSON } from './helpers.mjs';

async function analyze(page) {
  // 1) coleta elementos de texto + cor
  const items = await page.evaluate(() => {
    const parse = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p[3] === undefined ? 1 : p[3] }; };
    const out = [];
    const label = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '');
    for (const el of document.body.querySelectorAll('*')) {
      if (['SCRIPT', 'STYLE', 'NOSCRIPT', 'SVG', 'PATH'].includes(el.tagName.toUpperCase())) continue;
      if (el.closest('.whatsapp-float, .form-honeypot, [aria-hidden="true"], svg, .lang-caret')) continue;
      const own = [...el.childNodes].filter((n) => n.nodeType === 3 && n.nodeValue.trim().length > 0);
      if (!own.length) continue;
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      // opacidade efetiva
      let op = 1; for (let a = el; a; a = a.parentElement) op *= parseFloat(getComputedStyle(a).opacity);
      if (op === 0) continue;
      const range = document.createRange(); range.selectNodeContents(own[0]);
      const rects = own.map((n) => { const r = document.createRange(); r.selectNodeContents(n); return r.getBoundingClientRect(); }).filter((r) => r.width > 1 && r.height > 1);
      if (!rects.length) continue;
      const x0 = Math.min(...rects.map((r) => r.left)), y0 = Math.min(...rects.map((r) => r.top)), x1 = Math.max(...rects.map((r) => r.right)), y1 = Math.max(...rects.map((r) => r.bottom));
      const fg = parse(cs.color); if (!fg) continue;
      const fs = parseFloat(cs.fontSize), fw = parseInt(cs.fontWeight, 10);
      const large = fs >= 24 || (fs >= 18.66 && fw >= 700);
      const dark = el.closest('.hero, .cta-band, .quote-banner, .site-footer, .page-hero, [class*="dark"]');
      out.push({ el: label(el), text: own.map((n) => n.nodeValue.trim()).join(' ').slice(0, 40), x: Math.max(0, Math.floor(x0 + scrollX)), y: Math.max(0, Math.floor(y0 + scrollY)), w: Math.ceil(x1 - x0), h: Math.ceil(y1 - y0), fg, op, fs, large, section: dark ? label(dark) : '' });
    }
    return out;
  });
  // 2) oculta texto e captura
  await page.addStyleTag({ content: '*{color:transparent !important;-webkit-text-fill-color:transparent !important;text-shadow:none !important;caret-color:transparent !important} .whatsapp-float{visibility:hidden !important} input::placeholder,textarea::placeholder{color:transparent !important}' });
  await page.waitForTimeout(150);
  const buf = await page.screenshot({ fullPage: true, animations: 'disabled' });
  // 3) amostragem no navegador
  const b64 = buf.toString('base64');
  return page.evaluate(async ({ b64, items }) => {
    const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
    const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height;
    const ctx = cv.getContext('2d', { willReadFrequently: true }); ctx.drawImage(img, 0, 0);
    const lum = (r, g, b) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
    const res = [];
    for (const it of items) {
      const w = Math.min(it.w, img.width - it.x), h = Math.min(it.h, img.height - it.y);
      if (w <= 0 || h <= 0) continue;
      const d = ctx.getImageData(it.x, it.y, w, h).data;
      let worst = 99, worstBg = null, best = 0;
      const step = Math.max(1, Math.floor((w * h) / 600));
      for (let i = 0; i < w * h; i += step) {
        const bg = { r: d[i * 4], g: d[i * 4 + 1], b: d[i * 4 + 2] };
        const a = it.fg.a * it.op;
        const fr = it.fg.r * a + bg.r * (1 - a), fgc = it.fg.g * a + bg.g * (1 - a), fb = it.fg.b * a + bg.b * (1 - a);
        const L1 = lum(fr, fgc, fb), L2 = lum(bg.r, bg.g, bg.b);
        const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
        if (ratio < worst) { worst = ratio; worstBg = bg; }
        if (ratio > best) best = ratio;
      }
      res.push({ el: it.el, text: it.text, section: it.section, large: it.large, fs: it.fs, ratio: Math.round(worst * 100) / 100, bestRatio: Math.round(best * 100) / 100, fg: `rgb(${it.fg.r},${it.fg.g},${it.fg.b})` + (it.fg.a < 1 ? ` a=${it.fg.a}` : '') + (it.op < 1 ? ` op=${it.op}` : ''), bg: worstBg ? `rgb(${worstBg.r},${worstBg.g},${worstBg.b})` : '', req: it.large ? 3 : 4.5 });
    }
    return res;
  }, { b64, items });
}

for (const name of PAGES) {
  for (const lang of ['en', 'de']) {
    for (const w of [1280, 375]) {
      test(`contraste ${name} [${lang}] @${w}`, async ({ browser }) => {
        const context = await browser.newContext({ viewport: { width: w, height: w === 375 ? 667 : 800 }, reducedMotion: 'reduce' });
        await setLang(context, lang);
        const page = await context.newPage();
        await load(page, name);
        await page.waitForTimeout(400);
        const res = await analyze(page);
        const fails = res.filter((r) => r.ratio < r.req);
        writeJSON(`contraste/${name}-${lang}-${w}.json`, { page: name, lang, width: w, medidos: res.length, falhas: fails, secoesEscuras: res.filter((r) => r.section).length, piorEscura: res.filter((r) => r.section).sort((a, b) => a.ratio - b.ratio).slice(0, 5) });
        await context.close();
      });
    }
  }
}
