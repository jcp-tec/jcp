// Item 4: JavaScript desativado.
import { test, expect } from '@playwright/test';
import { PAGES, OUT, writeJSON, ensure } from './helpers.mjs';
import path from 'node:path';

for (const name of PAGES) {
  test(`JS desativado ${name}`, async ({ browser }) => {
    const res = {};
    for (const vp of [{ w: 1280, h: 800 }, { w: 375, h: 667 }]) {
      const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: vp.w, height: vp.h }, reducedMotion: 'reduce' });
      const page = await context.newPage();
      const resp = await page.goto(`/${name}.html`, { waitUntil: 'load' });
      await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {});
      const r = { status: resp.status() };
      // Sem JS nao ha evaluate; usa locators/atributos
      r.h1 = await page.locator('h1').count();
      r.h1Visivel = await page.locator('h1').first().isVisible();
      r.bodyTextLen = (await page.locator('body').innerText()).length;
      r.lang = await page.locator('html').getAttribute('lang');
      const navLinks = page.locator('.main-nav a');
      r.navLinksTotal = await navLinks.count();
      r.navLinksVisiveis = 0;
      for (let i = 0; i < r.navLinksTotal; i++) if (await navLinks.nth(i).isVisible()) r.navLinksVisiveis++;
      r.hamburguerVisivel = await page.locator('.nav-toggle').isVisible();
      r.langSwitchVisivel = await page.locator('.lang-switch').first().isVisible();
      r.langSwitchTexto = (await page.locator('.lang-switch').first().innerText()).trim();
      // links de navegacao no rodape / corpo que levam a paginas internas
      r.linksInternosVisiveis = await page.locator('a[href$=".html"]:visible').count();
      // conteudo invisivel por depender de JS (reveal): elementos com opacity:0 e texto
      r.opacity0ComTexto = await page.locator('body *').evaluateAll(() => []).catch(() => []);
      r.carrosselControlesMortos = await page.locator('[data-carousel] .carousel-prev:visible, [data-carousel] .carousel-next:visible').count();
      r.carrosselDotsGerados = await page.locator('.carousel-dot').count();
      r.form = (await page.locator('form').count()) ? await page.locator('form').first().evaluate((f) => ({ action: f.getAttribute('action'), method: f.getAttribute('method') })) : null;
      // Navegacao funciona (somente desktop): clicar em cada link do nav leva a 200
      if (vp.w === 1280) {
        r.navegacao = [];
        const hrefs = await navLinks.evaluateAll((as) => as.map((a) => a.getAttribute('href')));
        for (const h of hrefs) { const rr = await page.request.get('/' + h); r.navegacao.push({ href: h, status: rr.status() }); }
        const l0 = page.locator('.main-nav a[href="solutions.html"]');
        await l0.click(); await page.waitForURL(/solutions\.html/);
        r.cliqueNav = page.url().endsWith('solutions.html');
      }
      // Accordion nativo (privacy)
      if (name === 'privacy' && vp.w === 1280) {
        await page.goto('/privacy.html');
        const d = page.locator('#internal-tools');
        r.acc = { inicial: await d.evaluate ? null : null };
        r.acc.inicial = await d.getAttribute('open');
        await d.locator('> summary').click();
        r.acc.aposClique = await d.getAttribute('open');
        const link = d.locator('a').first();
        r.acc.linkVisivel = await link.isVisible();
        await link.click(); await page.waitForURL(/privacy-social-posting-tool\.html/);
        r.acc.navegou = page.url().endsWith('privacy-social-posting-tool.html');
        await page.goto('/privacy.html#internal-tools');
        r.acc.hashSemJS = await page.locator('#internal-tools').getAttribute('open');
        await page.keyboard.press('Tab');
        await page.locator('#internal-tools > summary').focus();
        await page.keyboard.press('Enter');
        r.acc.enterSemJS = await page.locator('#internal-tools').getAttribute('open');
      }
      if (vp.w === 375) { ensure(path.join(OUT, 'screenshots')); await page.screenshot({ path: path.join(OUT, `screenshots/nojs-${name}-375.png`), fullPage: false }); }
      delete r.opacity0ComTexto;
      res[vp.w] = r;
      await context.close();
    }
    writeJSON(`evidencias/nojs/${name}.json`, res);
    expect.soft(res[1280].status).toBe(200);
    expect.soft(res[1280].h1).toBe(1);
    expect.soft(res[1280].h1Visivel).toBe(true);
    expect.soft(res[1280].navLinksVisiveis).toBe(res[1280].navLinksTotal);
    if (name === 'privacy') expect.soft(res[1280].acc.aposClique).not.toBeNull();
  });
}
