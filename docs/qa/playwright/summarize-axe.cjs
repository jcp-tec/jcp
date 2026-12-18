// Agrega os JSONs do axe por regra (contagem, paginas, elementos) -> evidencias/axe-resumo.json e .md
const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'..','fase-a11y-perf-2026-12-18','axe');
const rules={};let runs=0;
for(const f of fs.readdirSync(dir)){ if(!f.endsWith('.json'))continue; const r=JSON.parse(fs.readFileSync(path.join(dir,f))); runs++;
 for(const kind of ['violations','incomplete']) for(const v of r[kind]){ const k=kind+':'+v.id; const o=rules[k]=rules[k]||{kind,id:v.id,impact:v.impact,help:v.help,tags:v.tags,runs:0,nodes:0,pages:new Set(),langs:new Set(),states:new Set(),samples:new Map()};
  o.runs++;o.nodes+=v.nodes.length;o.pages.add(r.page);o.langs.add(r.lang);o.states.add(r.state+'@'+r.width);
  for(const n of v.nodes){const t=n.target.join(' ');if(!o.samples.has(t))o.samples.set(t,{html:n.html,data:n.data,file:f});}
 }}
const list=Object.values(rules).map(o=>({...o,pages:[...o.pages],langs:[...o.langs],states:[...o.states],uniqueElements:o.samples.size,samples:[...o.samples].slice(0,6).map(([t,s])=>({target:t,...s}))}));
fs.writeFileSync(path.join(dir,'..','evidencias','axe-resumo.json'),JSON.stringify({runs,rules:list},null,2));
const sev={critical:'Alta',serious:'Alta',moderate:'Media',minor:'Baixa'};
let md=`runs: ${runs}\n\n`;
for(const o of list.sort((a,b)=>a.kind.localeCompare(b.kind)||['critical','serious','moderate','minor'].indexOf(a.impact)-['critical','serious','moderate','minor'].indexOf(b.impact))){
 md+=`${o.kind} | ${o.id} | ${o.impact} (${sev[o.impact]||'-'}) | runs ${o.runs} | elementos unicos ${o.uniqueElements} | paginas ${o.pages.join(',')} | langs ${o.langs.join(',')}\n   ${o.help}\n`;
 for(const s of o.samples.slice(0,3)) md+=`     - ${s.target.slice(0,90)} ${s.data?JSON.stringify(s.data):''}\n`;
}
fs.writeFileSync(path.join(dir,'..','evidencias','axe-resumo.txt'),md);
console.log(md);
