import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
export const OUT = path.resolve(here, '..', '..', 'fase-a11y-perf-2026-12-18');
export const PAGES = ['index', 'solutions', 'team', 'about', 'contact', 'portfolio', 'privacy', 'privacy-social-posting-tool'];
export const LANGS = ['en', 'pt', 'de'];

export function ensure(dir) { fs.mkdirSync(dir, { recursive: true }); return dir; }
export function writeJSON(rel, data) {
  const f = path.join(OUT, rel);
  ensure(path.dirname(f));
  fs.writeFileSync(f, JSON.stringify(data, null, 2));
}

/** Define o idioma ANTES de qualquer script da pagina rodar. */
export async function setLang(context, lang) {
  await context.addInitScript((l) => { try { localStorage.setItem('jcp-lang', l); } catch (e) {} }, lang);
}

/** Carrega a pagina e espera DOM, JS inicial, fontes e rede ociosa (com teto). */
export async function load(page, name, hash = '') {
  await page.goto(`/${name}.html${hash}`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts && document.fonts.ready);
  await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {});
  // main.js roda em DOMContentLoaded; garante que o idioma foi aplicado
  await page.waitForFunction(() => document.querySelector('.lang-switcher') !== null, null, { timeout: 5000 }).catch(() => {});
}

export const slug = (s) => String(s).replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '');
