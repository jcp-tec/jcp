// Item 8: Lighthouse (mobile e desktop) nas 8 paginas, servidas por HTTP local (server.mjs, porta 4174).
// Uso: node run-lighthouse.mjs [pagina ...]   (sem args = as 8 paginas)
// Saida: ../fase-a11y-perf-2026-12-18/lighthouse/<pagina>-<mobile|desktop>.{html,summary.json} + lighthouse-resumo.json
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import lighthouse from 'lighthouse';
import desktopConfig from 'lighthouse/core/config/desktop-config.js';
import * as chromeLauncher from 'chrome-launcher';

const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(here, '..', 'fase-a11y-perf-2026-12-18', 'lighthouse');
fs.mkdirSync(OUT, { recursive: true });
const PORT = 4174;
const CHROME = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const LANG = process.env.LH_LANG || 'en-US';            // idioma do Chrome (navigator.language): o site escolhe o idioma por ele
const SUF = LANG === 'en-US' ? '' : '-' + LANG.slice(0, 2);
const MODES = (process.env.LH_MODES || 'mobile,desktop').split(',');
const PAGES = process.argv.slice(2).length ? process.argv.slice(2) : ['index', 'solutions', 'team', 'about', 'contact', 'portfolio', 'privacy', 'privacy-social-posting-tool'];

const server = spawn(process.execPath, ['server.mjs'], { cwd: here, env: { ...process.env, QA_PORT: String(PORT) }, stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 1200));
const summary = [];
try {
  for (const name of PAGES) {
    for (const mode of MODES) {
      const chrome = await chromeLauncher.launch({ chromePath: CHROME, chromeFlags: ['--headless=new', '--lang=' + LANG, '--disable-gpu', '--no-first-run'] });
      try {
        const flags = { port: chrome.port, output: ['html', 'json'], logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'], locale: 'en' };
        const res = await lighthouse(`http://127.0.0.1:${PORT}/${name}.html`, flags, mode === 'desktop' ? desktopConfig : undefined);
        const lhr = res.lhr;
        fs.writeFileSync(path.join(OUT, `${name}-${mode}${SUF}.html`), res.report[0]);
        const a = lhr.audits;
        const num = (id) => (a[id] ? a[id].numericValue : null);
        const reqs = a['network-requests'] && a['network-requests'].details ? a['network-requests'].details.items : [];
        const issues = Object.values(a).filter((x) => x.score !== null && x.score !== undefined && x.score < 0.9 && !['informative', 'notApplicable', 'manual'].includes(x.scoreDisplayMode))
          .map((x) => ({ id: x.id, title: x.title, score: x.score, displayValue: x.displayValue || '', items: x.details && Array.isArray(x.details.items) ? x.details.items.length : 0,
            sample: x.details && Array.isArray(x.details.items) ? x.details.items.slice(0, 4).map((i) => i.url || (i.node && i.node.snippet) || i.label || i.groupLabel || i.entity || '').filter(Boolean).map((s) => String(s).slice(0, 140)) : [] }));
        const rec = {
          page: name, mode, chromeLang: LANG, lighthouse: lhr.lighthouseVersion, runWarnings: lhr.runWarnings, finalUrl: lhr.finalDisplayedUrl,
          scores: Object.fromEntries(Object.entries(lhr.categories).map(([k, v]) => [k, Math.round(v.score * 100)])),
          metrics: { LCP_ms: Math.round(num('largest-contentful-paint')), FCP_ms: Math.round(num('first-contentful-paint')), CLS: Math.round(num('cumulative-layout-shift') * 1000) / 1000, TBT_ms: Math.round(num('total-blocking-time')), SI_ms: Math.round(num('speed-index')), TTI_ms: Math.round(num('interactive') || 0) },
          totalBytes: num('total-byte-weight'), requests: reqs.length,
          externalHosts: [...new Set(reqs.map((r) => { try { return new URL(r.url).host; } catch (e) { return ''; } }).filter((h) => h && !h.startsWith('127.0.0.1')))],
          lcpElement: a['largest-contentful-paint-element'] && a['largest-contentful-paint-element'].details && a['largest-contentful-paint-element'].details.items && JSON.stringify(a['largest-contentful-paint-element'].details.items[0] && a['largest-contentful-paint-element'].details.items[0].items && a['largest-contentful-paint-element'].details.items[0].items[0] && a['largest-contentful-paint-element'].details.items[0].items[0].node && a['largest-contentful-paint-element'].details.items[0].items[0].node.snippet),
          issues,
        };
        fs.writeFileSync(path.join(OUT, `${name}-${mode}${SUF}.summary.json`), JSON.stringify(rec, null, 2));
        summary.push(rec);
        console.log(name, mode, JSON.stringify(rec.scores), JSON.stringify(rec.metrics), Math.round((rec.totalBytes || 0) / 1024) + 'KB', rec.requests + ' req');
      } catch (e) {
        console.log('FALHOU', name, mode, String(e).slice(0, 300));
        summary.push({ page: name, mode, error: String(e).slice(0, 500) });
      } finally {
        try { await chrome.kill(); } catch (e) { /* EPERM ao limpar perfil temporario no Windows: ignorar */ }
      }
    }
  }
} finally {
  fs.writeFileSync(path.join(OUT, `lighthouse-resumo${SUF}.json`), JSON.stringify(summary, null, 2));
  server.kill();
}
