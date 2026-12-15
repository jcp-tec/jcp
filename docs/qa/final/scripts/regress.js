// Regressão 6 páginas: captura (mesmo método do capture.js) e compara com docs/qa/baseline.
// Uso: NODE_PATH=<pw>/node_modules:/tmp/pw/node_modules node regress.js <label> <base-url> <runs> <outdir> [full]
// 'full' = compara a imagem inteira (use em HEAD limpo); sem 'full' compara só acima do <footer>.
const {chromium}=require('playwright');const {PNG}=require('pngjs');const fs=require('fs'),path=require('path');
const [label,BASE,runs,OUT,mode]=process.argv.slice(2);
const BL=path.resolve(__dirname,'..','..','baseline');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await chromium.launch();const res=[];
const PG=(process.env.PAGES||'index solutions team about contact portfolio').split(' ');const VV=process.env.VPS?process.env.VPS.split(',').map(v=>v==='1280'?[1280,720]:v==='768'?[768,1024]:[375,667]):[[1280,720],[768,1024],[375,667]];
for(let run=1;run<=+runs;run++)for(const p of PG)for(const [w,h] of VV){
 const ctx=await b.newContext({viewport:{width:w,height:h},locale:'en-US',reducedMotion:'reduce'});const pg=await ctx.newPage();
 await pg.addInitScript(l=>{try{localStorage.setItem('jcp-lang',l)}catch(e){}},'en');
 await pg.goto(`${BASE}/${p}.html`,{waitUntil:'networkidle'}).catch(()=>{});
 await pg.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=400){scrollTo(0,y);await new Promise(r=>setTimeout(r,60))}scrollTo(0,0)});
 await sleep(500);
 const ft=await pg.evaluate(()=>Math.round(document.querySelector('footer').getBoundingClientRect().top+scrollY));
 const buf=await pg.screenshot({fullPage:true});
 const A=PNG.sync.read(fs.readFileSync(`${BL}/${p}/${w}x${h}.png`)),B=PNG.sync.read(buf);
 const n=mode==='full'?Math.min(A.height,B.height):Math.min(ft,A.height,B.height);
 let rows=[],minx=1e9,maxx=-1,px=0;
 for(let y=0;y<n;y++){let d=false;for(let x=0;x<w;x++){const o=(y*w+x)*4;if(A.data[o]!==B.data[o]||A.data[o+1]!==B.data[o+1]||A.data[o+2]!==B.data[o+2]||A.data[o+3]!==B.data[o+3]){d=true;px++;minx=Math.min(minx,x);maxx=Math.max(maxx,x)}}if(d)rows.push(y)}
 let el=null;
 if(rows.length){const y=rows[0];await pg.evaluate(yy=>scrollTo(0,yy-100),y);
  el=await pg.evaluate(({x,y})=>{window.scrollTo(0,y-100);const e=document.elementsFromPoint(x,100).filter(e=>!['HTML','BODY'].includes(e.tagName)).slice(0,3);return e.map(e=>e.tagName.toLowerCase()+'.'+(e.className||'').toString().split(' ')[0])},{x:Math.round((minx+maxx)/2),y});
  fs.mkdirSync(OUT,{recursive:true});fs.writeFileSync(`${OUT}/${label}-r${run}-${p}-${w}.png`,buf)}
 res.push({label,run,page:p,vp:w,footerTop:ft,hA:A.height,hB:B.height,diffRows:rows.length,diffPx:px,firstRow:rows[0]??null,lastRow:rows.length?rows[rows.length-1]:null,xr:rows.length?[minx,maxx]:null,el});
 await ctx.close();}
await b.close();fs.mkdirSync(OUT,{recursive:true});fs.writeFileSync(`${OUT}/${label}.json`,JSON.stringify(res,null,1));
const bad=res.filter(r=>r.diffRows||r.hA!==r.hB&&mode==='full');console.log(label,'comparisons',res.length,'with diffs',bad.length);bad.forEach(r=>console.log(JSON.stringify(r)));})();
