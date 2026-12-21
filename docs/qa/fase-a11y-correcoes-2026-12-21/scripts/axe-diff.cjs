// Compara axe (working tree, rodada atual) x axe do commit a837be9 (git show). Lista novas violacoes e as que sumiram.
const { execSync } = require('node:child_process'); const fs = require('node:fs'); const path = require('node:path');
const REPO = path.resolve(__dirname, '..', '..', '..', '..');
const DIR = 'docs/qa/fase-a11y-perf-2026-12-18/axe';
const OUT = path.join(REPO, 'docs/qa/fase-a11y-correcoes-2026-12-21');
const files = fs.readdirSync(path.join(REPO, DIR)).filter((f) => f.endsWith('.json'));
const triples = (j) => { const s = new Set(); for (const kind of ['violations', 'incomplete']) for (const v of j[kind] || []) for (const n of v.nodes) s.add(`${kind}|${v.id}|${v.impact}|${n.target.join(' ')}`); return s; };
const novas = [], sumiram = {}, restam = {};
let n = 0;
fs.mkdirSync(path.join(OUT, 'axe'), { recursive: true });
for (const f of files) {
  const cur = JSON.parse(fs.readFileSync(path.join(REPO, DIR, f), 'utf8'));
  let base; try { base = JSON.parse(execSync(`git show a837be9:${DIR}/${f}`, { cwd: REPO, stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 28 }).toString()); } catch { base = null; }
  fs.copyFileSync(path.join(REPO, DIR, f), path.join(OUT, 'axe', f));
  const c = triples(cur), b = base ? triples(base) : new Set(); n++;
  for (const t of c) { const k = t.split('|').slice(0, 3).join('|'); restam[k] = (restam[k] || 0) + 1; if (!b.has(t)) novas.push(f + ' :: ' + t); }
  for (const t of b) if (!c.has(t)) { const k = t.split('|').slice(0, 3).join('|'); sumiram[k] = (sumiram[k] || 0) + 1; }
}
const res = { arquivos: n, novas, sumiram, restam };
fs.writeFileSync(path.join(OUT, 'evidencias', 'axe-diff.json'), JSON.stringify(res, null, 2));
console.log('arquivos', n, '\nNOVAS', novas.length, novas.slice(0, 20), '\nSUMIRAM(grupos de nos)', sumiram, '\nRESTAM', restam);
