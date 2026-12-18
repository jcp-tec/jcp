// Itens 6 e 7: alvos de toque, html lang, h1, alt, links, rel noopener, imagens, console/rede.
import { test, expect } from '@playwright/test';
import { PAGES, LANGS, OUT, setLang, load, writeJSON, ensure } from './helpers.mjs';
import path from 'node:path';

const HTML_LANG = { en: 'en', pt: 'pt-BR', de: 'de' };
const GENERIC = /^(click here|here|read more|more|learn more|learn more →|saiba mais|saiba mais →|mehr|mehr erfahren|mehr erfahren →|clique aqui|hier|ler mais|see project →|ver projeto →|projekt ansehen →|contact us|fale conosco|kontakt aufnehmen)$/i;

async function touchTargets(page) {
  return page.evaluate(() => {
    const sel = 'a[href], button, input:not([type=hidden]), select, textarea, summary, [role=button], [role=option], [tabindex="0"]';
    const out = [];
    const label = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '');
    for (const el of document.querySelectorAll(sel)) {
      if (el.closest('.form-honeypot') || el.getAttribute('tabindex') === '-1') continue;
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      // links em linha dentro de um bloco de texto: excecao do WCAG 2.5.8 (inline)
      let inline = false;
      if (el.tagName === 'A' && cs.display === 'inline') {
        const p = el.parentElement; const own = [...p.childNodes].filter((n) => n.nodeType === 3 && n.nodeValue.trim().length > 3);
        inline = own.length > 0;
      }
      const small44 = r.width < 43.5 || r.height < 43.5;
      const small24 = r.width < 24 || r.height < 24;
      if (small44) out.push({ el: label(el), text: (el.getAttribute('aria-label') || el.textContent || el.value || '').trim().replace(/\s+/g, ' ').slice(0, 30), w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10, inline, below24: small24 });
    }
    return out;
  });
}

for (const name of PAGES) {
  test(`alvos de toque ${name}`, async ({ browser }) => {
    const res = {};
    for (const vp of [{ w: 375, h: 667, lang: 'en' }, { w: 375, h: 667, lang: 'de' }, { w: 414, h: 896, lang: 'en' }, { w: 768, h: 1024, lang: 'en' }, { w: 960, h: 800, lang: 'en' }]) {
      const context = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, reducedMotion: 'reduce', hasTouch: true });
      await setLang(context, vp.lang);
      const page = await context.newPage();
      await load(page, name);
      const key = `${vp.w}-${vp.lang}`;
      res[key] = { fechado: await touchTargets(page) };
      const tog = page.locator('.nav-toggle');
      if (await tog.isVisible()) {
        await tog.click(); await page.waitForTimeout(100);
        res[key].menuAberto = await touchTargets(page);
        // seletor de idioma aberto (no menu mobile)
        const sw = page.locator('.lang-switch').first();
        if (await sw.isVisible()) { await sw.click(); await page.waitForTimeout(100); res[key].idiomaAberto = (await touchTargets(page)).filter((x) => /lang-menu|option|li/.test(x.el)); }
      } else {
        const sw = page.locator('.lang-switch').first();
        if (await sw.isVisible()) { await sw.click(); await page.waitForTimeout(100); res[key].idiomaAberto = (await touchTargets(page)).filter((x) => /^li/.test(x.el)); }
      }
      if (name === 'privacy') {
        await page.evaluate(() => { document.querySelector('#internal-tools').open = true; });
        await page.waitForTimeout(100);
        res[key].accordionAberto = await touchTargets(page);
      }
      await context.close();
    }
    writeJSON(`evidencias/alvos-toque/${name}.json`, res);
  });
}

for (const name of PAGES) {
  for (const lang of LANGS) {
    test(`estatico a11y + console ${name} [${lang}]`, async ({ browser }) => {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
      await setLang(context, lang);
      const page = await context.newPage();
      const consoleMsgs = [], pageErrors = [], bad = [], failed = [], reqHosts = new Set();
      page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) consoleMsgs.push({ type: m.type(), text: m.text().slice(0, 300), url: m.location().url }); });
      page.on('pageerror', (e) => pageErrors.push(String(e).slice(0, 300)));
      page.on('response', (r) => { try { reqHosts.add(new URL(r.url()).host); } catch (e) {} if (r.status() >= 400) bad.push({ url: r.url(), status: r.status() }); });
      page.on('requestfailed', (r) => failed.push({ url: r.url(), err: (r.failure() || {}).errorText }));
      await load(page, name);
      await page.waitForTimeout(500);
      const d = await page.evaluate(() => {
        const L = {};
        L.htmlLang = document.documentElement.lang;
        L.title = document.title;
        L.desc = (document.querySelector('meta[name=description]') || {}).content || null;
        L.h1 = [...document.querySelectorAll('h1')].map((h) => h.textContent.trim().slice(0, 50));
        const heads = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((h) => Number(h.tagName[1]));
        L.headingSkips = heads.map((h, i) => (i > 0 && h - heads[i - 1] > 1 ? `h${heads[i - 1]}->h${h}` : null)).filter(Boolean);
        L.landmarks = { main: document.querySelectorAll('main').length, header: document.querySelectorAll('header').length, nav: document.querySelectorAll('nav').length, footer: document.querySelectorAll('footer').length };
        L.imgs = [...document.images].map((i) => {
          const r = i.getBoundingClientRect(); const cs = getComputedStyle(i);
          return { src: i.getAttribute('src').slice(0, 90), alt: i.getAttribute('alt'), hasWH: i.hasAttribute('width') && i.hasAttribute('height'), aspectCss: cs.aspectRatio, loading: i.getAttribute('loading'), fetchpriority: i.getAttribute('fetchpriority'), natW: i.naturalWidth, natH: i.naturalHeight, loaded: i.complete && i.naturalWidth > 0, dispW: Math.round(r.width), dispH: Math.round(r.height), top: Math.round(r.top + scrollY), fit: cs.objectFit, srcset: !!i.getAttribute('srcset') };
        });
        L.imgsSemAlt = L.imgs.filter((i) => i.alt === null).length;
        L.imgsAltVazio = L.imgs.filter((i) => i.alt === '').length;
        L.links = [...document.querySelectorAll('a[href]')].map((a) => {
          const name = (a.getAttribute('aria-label') || a.textContent || '').trim().replace(/\s+/g, ' ');
          return { text: name.slice(0, 60), href: a.getAttribute('href'), target: a.getAttribute('target'), rel: a.getAttribute('rel'), hasImgOnly: !a.textContent.trim() && !!a.querySelector('img,svg') , ariaLabel: a.getAttribute('aria-label'), title: a.getAttribute('title') };
        });
        L.linksSemNome = L.links.filter((l) => !l.text && !l.title).length;
        L.blank = L.links.filter((l) => l.target === '_blank');
        L.blankSemNoopener = L.blank.filter((l) => !/noopener|noreferrer/.test(l.rel || ''));
        const ext = L.links.filter((l) => /^https?:/.test(l.href) && !/wa\.me/.test(l.href) && !l.href.includes(location.host));
        L.externosSemTargetBlank = ext.filter((l) => l.target !== '_blank').length;
        L.formControlsSemLabel = [...document.querySelectorAll('input:not([type=hidden]):not(.form-honeypot), select, textarea')].filter((c) => !c.closest('.form-honeypot') && !(c.labels && c.labels.length) && !c.getAttribute('aria-label') && !c.getAttribute('aria-labelledby')).map((c) => c.name || c.id);
        L.scripts = [...document.scripts].filter((s) => s.src).map((s) => ({ src: s.getAttribute('src'), defer: s.defer, async: s.async, inHead: !!s.closest('head') }));
        return L;
      });
      const generic = d.links.filter((l) => GENERIC.test(l.text) && !l.ariaLabel).map((l) => l.text + ' -> ' + l.href);
      const hostsExt = [...reqHosts].filter((h) => !h.startsWith('127.0.0.1'));
      const rec = { page: name, lang, ...d, linksGenericos: generic, console: consoleMsgs, pageErrors, respostas4xx5xx: bad, requisicoesFalhas: failed, hostsRequisitados: hostsExt };
      writeJSON(`evidencias/estatico/${name}-${lang}.json`, rec);
      expect.soft(d.htmlLang, 'html lang').toBe(HTML_LANG[lang]);
      expect.soft(d.h1.length, 'h1').toBe(1);
      expect.soft(d.imgsSemAlt, 'img sem alt').toBe(0);
      expect.soft(d.blankSemNoopener, 'target=_blank sem rel').toEqual([]);
      expect.soft(d.linksSemNome, 'links sem nome').toBe(0);
      expect.soft(pageErrors, 'pageerror').toEqual([]);
      expect.soft(consoleMsgs.filter((m) => m.type === 'error'), 'console.error').toEqual([]);
      expect.soft(bad.filter((b) => b.url.includes('127.0.0.1')), '4xx/5xx locais').toEqual([]);
      await context.close();
    });
  }
}
