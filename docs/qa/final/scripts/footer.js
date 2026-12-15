// Item 1: rodapé nas 8 páginas x EN/PT/DE x viewports. Só mede (sem screenshots, exceto amostras).
// Uso: NODE_PATH=... node footer.js <base> <outjson>
const {chromium}=require('playwright');const fs=require('fs');
const BASE=process.argv[2],OUT=process.argv[3];
const PAGES='index solutions team about contact portfolio privacy privacy-social-posting-tool'.split(' ');
const EXP={en:['Legal & Privacy','Privacy Policy'],pt:['Legal e Privacidade','Política de Privacidade'],de:['Rechtliches & Datenschutz','Datenschutzerklärung']};
const VPS=[1440,1280,1011,1010,1009,961,960,959,768,721,720,719,561,560,559,481,480,479,414,381,380,379,375,361,360,359,320];
(async()=>{const b=await chromium.launch();const fails=[];let n=0;
for(const lang of ['en','pt','de'])for(const w of VPS){
 const ctx=await b.newContext({viewport:{width:w,height:800},reducedMotion:'reduce'});
 await ctx.addInitScript(l=>{try{localStorage.setItem('jcp-lang',l)}catch(e){}},lang);
 for(const p of PAGES){const pg=await ctx.newPage();
  await pg.goto(`${BASE}/${p}.html`,{waitUntil:'networkidle'}).catch(()=>{});await pg.waitForTimeout(150);
  const r=await pg.evaluate(()=>{const f=document.querySelector('footer');const cols=[...f.querySelectorAll('.footer-top > *')].map(c=>{const r=c.getBoundingClientRect();return {l:Math.round(r.left),t:Math.round(r.top),w:Math.round(r.width),r:Math.round(r.right),b:Math.round(r.bottom)}});
   const h4=[...f.querySelectorAll('h4')].map(x=>x.textContent.trim());const a=[...f.querySelectorAll('a[href="privacy.html"]')];
   return {h4,links:a.map(x=>x.textContent.trim()),radios:document.querySelectorAll('input[type=radio]').length,fradios:f.querySelectorAll('input,[data-lang-select]').length,cols,sw:document.documentElement.scrollWidth,iw:innerWidth,lang:document.documentElement.lang,allPriv:document.querySelectorAll('a[href="privacy.html"]').length,footerLinksPriv:f.querySelectorAll('a[href^="privacy"]').length}});
  n++;const e=EXP[lang];const bad=[];
  if(r.h4[r.h4.length-1]!==e[0])bad.push(`h4 col3 '${r.h4[r.h4.length-1]}' != '${e[0]}'`);
  if(r.links.length!==1)bad.push(`links privacy.html=${r.links.length}`);else if(r.links[0]!==e[1])bad.push(`link text '${r.links[0]}' != '${e[1]}'`);
  if(r.radios||r.fradios)bad.push(`radios=${r.radios}/${r.fradios}`);
  if(r.sw>r.iw)bad.push(`hscroll ${r.sw}>${r.iw}`);
  if(r.cols.length!==3)bad.push(`cols=${r.cols.length}`);else{const [a,c2,c3]=r.cols;
   const stacked=w<=960;
   if(stacked){if(!(a.l===c2.l&&c2.l===c3.l))bad.push('stack left misaligned '+JSON.stringify(r.cols));if(!(a.b<=c2.t+1&&c2.b<=c3.t+1))bad.push('stack overlap')}
   else{if(!(a.t===c2.t&&c2.t===c3.t))bad.push('tops misaligned '+JSON.stringify(r.cols.map(c=>c.t)));if(!(a.r<=c2.l&&c2.r<=c3.l))bad.push('cols overlap')}
   if(r.cols.some(c=>c.r>w||c.l<0))bad.push('col outside viewport')}
  if(bad.length)fails.push({lang,w,p,bad});
  await pg.close();}
 await ctx.close();}
await b.close();fs.writeFileSync(OUT,JSON.stringify({checked:n,fails},null,1));console.log('checked',n,'fails',fails.length);fails.slice(0,20).forEach(f=>console.log(JSON.stringify(f)));})();
