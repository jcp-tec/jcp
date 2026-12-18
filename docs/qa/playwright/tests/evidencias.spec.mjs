// Capturas de evidencia (nao sao asserts): contraste, menu mobile, seletor de idioma, accordion.
import { test } from '@playwright/test';
import { OUT, setLang, load, ensure } from './helpers.mjs';
import path from 'node:path';

const shot = (name) => path.join(ensure(path.join(OUT, 'screenshots')), name);

test('evidencia: contraste cta-band, media-caption, eyebrow, whatsapp label', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
  await setLang(context, 'en');
  const page = await context.newPage();
  await load(page, 'index');
  await page.locator('.cta-band').first().scrollIntoViewIfNeeded();
  await page.locator('.cta-band').first().screenshot({ path: shot('contraste-cta-band-index.png') });
  const mc = page.locator('.media-caption').first();
  await mc.scrollIntoViewIfNeeded();
  await mc.locator('xpath=..').screenshot({ path: shot('contraste-media-caption-index.png') });
  await page.goto('/about.html'); await page.waitForLoadState('load');
  const c = page.locator('.cta-band--about');
  await c.scrollIntoViewIfNeeded(); await c.screenshot({ path: shot('contraste-cta-band-about.png') });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.locator('.whatsapp-float').screenshot({ path: shot('contraste-whatsapp-float.png') }).catch(() => {});
  await context.close();
});

test('evidencia: menu mobile e seletor de idioma', async ({ browser }) => {
  for (const lang of ['en', 'de']) {
    const context = await browser.newContext({ viewport: { width: 375, height: 667 }, reducedMotion: 'reduce' });
    await setLang(context, lang);
    const page = await context.newPage();
    await load(page, 'index');
    await page.locator('.nav-toggle').click(); await page.waitForTimeout(250);
    await page.screenshot({ path: shot(`menu-mobile-aberto-${lang}-375.png`) });
    await page.locator('.lang-switch').first().click(); await page.waitForTimeout(200);
    await page.screenshot({ path: shot(`menu-mobile-idioma-aberto-${lang}-375.png`) });
    await context.close();
  }
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
  await setLang(context, 'en');
  const page = await context.newPage();
  await load(page, 'index');
  await page.locator('.lang-switch').focus();
  await page.keyboard.press('Enter');
  await page.screenshot({ path: shot('idioma-aberto-teclado-1280.png'), clip: { x: 640, y: 0, width: 640, height: 260 } });
  await context.close();
});

test('evidencia: foco visivel (amostra) e accordion', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
  await setLang(context, 'en');
  const page = await context.newPage();
  await load(page, 'privacy', '#internal-tools');
  await page.locator('#internal-tools').scrollIntoViewIfNeeded();
  await page.locator('#internal-tools > summary').focus();
  await page.keyboard.press('Tab'); // foco no link dentro do grupo aberto
  await page.locator('#internal-tools').screenshot({ path: shot('accordion-aberto-foco-1280.png') });
  await load(page, 'index');
  await page.keyboard.press('Tab'); await page.keyboard.press('Tab');
  await page.screenshot({ path: shot('foco-nav-1280.png'), clip: { x: 0, y: 0, width: 1280, height: 120 } });
  await context.close();
});
