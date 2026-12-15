const { chromium } = require('playwright'); const fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch();const out={};
for(const p of ['about','contact','index','portfolio','solutions','team']) for(const [w,h] of [[1280,720],[768,1024],[375,667]]){
 for(const [k,base] of [['wt','http://127.0.0.1:8812'],['head','http://127.0.0.1:8811']]){
  const ctx=await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce'});const pg=await ctx.newPage();await pg.goto(`${base}/${p}.html`,{waitUntil:'networkidle'});
  const r=await pg.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=400){scrollTo(0,y);await new Promise(r=>setTimeout(r,60))}scrollTo(0,0);await new Promise(r=>setTimeout(r,500));const f=document.querySelector('footer').getBoundingClientRect();return {top:Math.round(f.top+scrollY),h:Math.round(f.height),total:document.documentElement.scrollHeight}});
  out[`${p}|${w}x${h}${k==='head'?'|head':''}`]=r;await ctx.close();}
}
await b.close();const o={};for(const k in out)if(!k.endsWith('|head')){o[k]={...out[k],head:out[k+'|head']}}
fs.writeFileSync(path.resolve(__dirname,'..','footer_tops.json'),JSON.stringify(o,null,1));console.log(JSON.stringify(o).slice(0,400))})();
