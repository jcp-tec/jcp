// Agrega evidencias/layout/*.json -> matriz e listas (stdout + layout-resumo.json)
const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'..','fase-a11y-perf-2026-12-18','evidencias','layout');
const P=['index','solutions','team','about','contact','portfolio','privacy','privacy-social-posting-tool'];
const rows=[];
for(const f of fs.readdirSync(dir)) for(const r of JSON.parse(fs.readFileSync(path.join(dir,f)))) rows.push(r);
const total=rows.length, hov=rows.filter(r=>r.hOverflow), off=rows.filter(r=>r.offenders.length), clip=rows.filter(r=>r.clipped.length), out=rows.filter(r=>r.outside.length);
console.log('medicoes',total,'hOverflow',hov.length,'offenders',off.length,'clipped',clip.length,'outside',out.length);
const viewports=[...new Set(rows.map(r=>r.w+'x'+r.h))];
const group=(arr,keyf,valf)=>{const m={};for(const r of arr){const k=keyf(r);(m[k]=m[k]||new Map()).set(valf(r),r);}return m;};
console.log('\n== hOverflow ==');
for(const r of hov) console.log(r.page,r.lang,r.w+'x'+r.h,'sw',r.scrollWidth,'cw',r.clientWidth,'vw',r.vw,JSON.stringify(r.offenders.slice(0,3)));
console.log('\n== offenders (elementos fora da viewport, nao cortados) por pagina/idioma/viewport ==');
const g={};for(const r of off){const k=r.page+'|'+r.offenders[0].el;(g[k]=g[k]||[]).push(r.lang+'@'+r.w);}
for(const [k,v] of Object.entries(g)) console.log(k,v.length,v.slice(0,8).join(','));
console.log('\n== texto cortado ==');
const g2={};for(const r of clip){for(const c of r.clipped){const k=r.page+'|'+c.el+'|'+c.text;(g2[k]=g2[k]||new Set()).add(r.lang+'@'+r.w);}}
for(const [k,v] of Object.entries(g2)) console.log(k,[...v].slice(0,10).join(','),v.size);
console.log('\n== fora do container ==');
const g3={};for(const r of out){for(const c of r.outside){const k=r.page+'|'+c.el;(g3[k]=g3[k]||new Set()).add(r.lang+'@'+r.w);}}
for(const [k,v] of Object.entries(g3)) console.log(k,[...v].slice(0,8).join(','),v.size);
console.log('\n== zoom ==');
for(const r of rows.filter(r=>r.zoom)){ const z=r.zoom; const bad=[]; if(z.navToggle&&z.navToggle.display!=='none'&&!z.navToggle.inView)bad.push('toggle fora'); if(z.menuOpen){ if(z.menuOpen.expanded!=='true')bad.push('menu nao abre'); if(z.menuOpen.links.some(l=>!l.vis||!l.inView))bad.push('links do menu fora/ocultos'); if(z.menuOpen.scrollWidth>z.menuOpen.vw)bad.push('scrollW menu aberto '+z.menuOpen.scrollWidth);} if(r.hOverflow)bad.push('hOverflow '+r.scrollWidth); if(r.offenders.length)bad.push('offenders '+r.offenders.length); if(bad.length) console.log(r.page,r.lang,r.tag,r.w+'x'+r.h,bad.join('; '));}
fs.writeFileSync(path.join(__dirname,'..','fase-a11y-perf-2026-12-18','evidencias','layout-resumo.json'),JSON.stringify({total,hOverflow:hov.length,offenders:off.length,clipped:clip.length,outside:out.length},null,1));
// matriz pagina x viewport (qualquer idioma falhando = X)
const cols=['320x568','375x667','414x896','768x1024','1024x768','1280x720','1440x900','1920x1080'];
console.log('\nMATRIZ (OK/X por idioma en/pt/de)');console.log('pagina | '+cols.join(' | '));
for(const p of P){const cells=cols.map(c=>['en','pt','de'].map(l=>{const r=rows.find(x=>x.page===p&&x.lang===l&&x.w+'x'+x.h===c);return !r?'?':(r.fail?'X':'ok');}).join('/'));console.log(p+' | '+cells.join(' | '));}
