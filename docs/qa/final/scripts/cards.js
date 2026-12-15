// Item 7: home PT, cards da seção "Nossas Soluções". Uso: node cards.js <base> <runs>
const {chromium}=require('playwright');const BASE=process.argv[2],RUNS=+process.argv[3]||3;
(async()=>{const b=await chromium.launch();const all=[];
for(let r=0;r<RUNS;r++)for(const w of [1440,1280,1024,961,960,768,721,720,414,375,320]){
 const ctx=await b.newContext({viewport:{width:w,height:800},locale:'pt-BR',reducedMotion:'reduce'});
 await ctx.addInitScript(()=>{try{localStorage.setItem('jcp-lang','pt')}catch(e){}});
 const pg=await ctx.newPage();await pg.goto(`${BASE}/index.html`,{waitUntil:'networkidle'});await pg.waitForTimeout(400);
 const m=await pg.evaluate(()=>{const sec=document.querySelector('section.section-aura');const cards=[...sec.querySelectorAll('.card')];
  return {h2:sec.querySelector('h2').textContent,cards:cards.map(c=>{const q=s=>c.querySelector(s).getBoundingClientRect();const r=c.getBoundingClientRect();return [Math.round(r.width*10)/10,Math.round(r.height*10)/10,Math.round(q('h3').height*10)/10,Math.round(q('p').height*10)/10,c.querySelector('h3').textContent]}),sw:document.documentElement.scrollWidth}});
 all.push({r,w,...m});await ctx.close();}
await b.close();
const key=x=>JSON.stringify([x.w,x.cards.map(c=>c.slice(0,4))]);
for(const w of [1440,1280,1024,961,960,768,721,720,414,375,320]){const rows=all.filter(x=>x.w===w);const ks=new Set(rows.map(key));
 console.log(w,'h2='+rows[0].h2,'distinct='+ks.size,'sw='+rows[0].sw,'cards[w,h,h3,p]='+JSON.stringify(rows[0].cards.map(c=>c.slice(0,4))));}})();
