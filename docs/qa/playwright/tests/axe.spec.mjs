// Item 5: axe-core por pagina x idioma x viewport e por estado interativo.
import { test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { PAGES, LANGS, setLang, load, writeJSON } from './helpers.mjs';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'];

async function run(page) {
  const r = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  const slim = (arr) => arr.map((v) => ({ id: v.id, impact: v.impact, help: v.help, helpUrl: v.helpUrl, tags: v.tags.filter((t) => /wcag|best/.test(t)), nodes: v.nodes.map((n) => ({ target: n.target, html: (n.html || '').slice(0, 220), summary: (n.failureSummary || '').slice(0, 300), data: n.any && n.any[0] && n.any[0].data && (n.any[0].data.contrastRatio ? { contrastRatio: n.any[0].data.contrastRatio, fg: n.any[0].data.fgColor, bg: n.any[0].data.bgColor, expected: n.any[0].data.expectedContrastRatio, fontSize: n.any[0].data.fontSize } : undefined) })) }));
  return { axeVersion: r.testEngine && r.testEngine.version, url: r.url, violations: slim(r.violations), incomplete: slim(r.incomplete), passes: r.passes.length, inapplicable: r.inapplicable.length };
}

for (const name of PAGES) {
  for (const lang of LANGS) {
    for (const w of [1280, 375]) {
      test(`axe ${name} [${lang}] @${w}`, async ({ browser }) => {
        const context = await browser.newContext({ viewport: { width: w, height: w === 375 ? 667 : 800 }, reducedMotion: 'reduce' });
        await setLang(context, lang);
        const page = await context.newPage();
        await load(page, name);
        await page.waitForTimeout(400);
        writeJSON(`axe/${name}-${lang}-${w}.json`, { page: name, lang, width: w, state: 'padrao', ...(await run(page)) });
        await context.close();
      });
    }
  }
}

for (const name of PAGES) {
  for (const lang of ['en', 'de']) {
    test(`axe menu mobile aberto ${name} [${lang}]`, async ({ browser }) => {
      const context = await browser.newContext({ viewport: { width: 375, height: 667 }, reducedMotion: 'reduce' });
      await setLang(context, lang);
      const page = await context.newPage();
      await load(page, name);
      await page.locator('.nav-toggle').click();
      await page.waitForTimeout(300);
      writeJSON(`axe/estado-menu-${name}-${lang}-375.json`, { page: name, lang, width: 375, state: 'menu-mobile-aberto', ...(await run(page)) });
      // com seletor de idioma aberto dentro do menu
      await page.locator('.lang-switch').first().click(); await page.waitForTimeout(200);
      writeJSON(`axe/estado-menu-idioma-${name}-${lang}-375.json`, { page: name, lang, width: 375, state: 'menu-mobile+seletor-idioma-aberto', ...(await run(page)) });
      await context.close();
    });
  }
}

for (const lang of LANGS) {
  test(`axe accordion aberto privacy [${lang}]`, async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
    await setLang(context, lang);
    const page = await context.newPage();
    await load(page, 'privacy', '#internal-tools');
    await page.waitForFunction(() => document.querySelector('#internal-tools').open);
    await page.waitForTimeout(300);
    writeJSON(`axe/estado-accordion-privacy-${lang}-1280.json`, { page: 'privacy', lang, width: 1280, state: 'accordion-aberto', ...(await run(page)) });
    await context.close();
  });
}

for (const name of ['about', 'portfolio']) {
  for (const w of [1280, 375]) {
    test(`axe carrossel (slide 2 + seletor idioma aberto desktop) ${name} @${w}`, async ({ browser }) => {
      const context = await browser.newContext({ viewport: { width: w, height: w === 375 ? 667 : 800 }, reducedMotion: 'reduce' });
      await setLang(context, 'en');
      const page = await context.newPage();
      await load(page, name);
      const root = page.locator('[data-carousel]').nth(name === 'portfolio' ? 1 : 0);
      await root.scrollIntoViewIfNeeded();
      await root.locator('.carousel-next').click({ force: true }); await page.waitForTimeout(400);
      writeJSON(`axe/estado-carrossel-${name}-en-${w}.json`, { page: name, lang: 'en', width: w, state: 'carrossel-slide-2', ...(await run(page)) });
      await context.close();
    });
  }
}

test('axe seletor de idioma aberto (desktop)', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
  await setLang(context, 'en');
  const page = await context.newPage();
  await load(page, 'index');
  await page.locator('.lang-switch').click(); await page.waitForTimeout(200);
  writeJSON('axe/estado-idioma-index-en-1280.json', { page: 'index', lang: 'en', width: 1280, state: 'seletor-idioma-aberto', ...(await run(page)) });
  await context.close();
});
