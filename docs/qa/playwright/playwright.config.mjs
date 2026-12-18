import { defineConfig } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.QA_PORT || 4173);

export default defineConfig({
  testDir: path.join(here, 'tests'),
  outputDir: path.join(here, '..', 'fase-a11y-perf-2026-12-18', 'test-results'),
  timeout: 180_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  workers: 4,
  retries: 0,
  reporter: [['list'], ['json', { outputFile: path.join(here, '..', 'fase-a11y-perf-2026-12-18', 'evidencias', 'playwright-report.json') }]],
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    channel: 'chrome',            // Chrome do sistema; nao baixa navegadores
    headless: true,
    reducedMotion: 'reduce',      // animacoes reduzidas: menos flakiness
    locale: 'en-US',
    serviceWorkers: 'block',
  },
  webServer: {
    command: 'node server.mjs',
    cwd: here,
    port: PORT,
    reuseExistingServer: false,
    timeout: 20_000,
  },
});
