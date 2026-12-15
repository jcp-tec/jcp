// Compara cards "Nossas solucoes" (home PT) entre HEAD (porta 8811) e working tree (8812).
const { chromium } = require('playwright'); const fs=require('fs'), path=require('path');
const OUT = path.resolve(__dirname,'..'); const SH=path.join(OUT,'screenshots');
const A='https://www.justcodepeople.com', B='http://127.0.0.1:8812';
const VPS=[[1280,720],[1024,768],[768,1024],[375,667]];
async function measure(browser, base, w, h, hover){
  const ctx = await browser.newContext({viewport:{width:w,height:h},reducedMotion:'reduce'});
  await ctx.addInitScript(()=>localStorage.setItem('jcp-lang','pt'));
  const p = await ctx.newPage(); await p.goto(base+'/index.html',{waitUntil:'networkidle'});
  await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=400){scrollTo(0,y);await new Promise(r=>setTimeout(r,50));}});
  const sec = p.locator('h2:text("Nossas Soluções")').locator('xpath=ancestor::section');
  await sec.scrollIntoViewIfNeeded(); await p.waitForTimeout(600);
  const cards = sec.locator('.card');
  if (hover) { await cards.nth(1).hover(); await p.waitForTimeout(700); }
  const data = await p.evaluate(()=>{
    const sec=[...document.querySelectorAll('h2')].find(h=>h.textContent.trim()==='Nossas Soluções').closest('section');
    const r=e=>{const b=e.getBoundingClientRect();return {t:+(b.top+scrollY).toFixed(2),l:+b.left.toFixed(2),w:+b.width.toFixed(2),h:+b.height.toFixed(2)}};
    const cs=e=>{const s=getComputedStyle(e);return {tr:s.transform,pad:s.padding,mb:s.marginBottom,bs:s.boxShadow,bc:s.borderColor,fs:s.fontSize}};
    return {sec:r(sec),secPad:getComputedStyle(sec).padding,grid:(()=>{const g=sec.querySelector('.card').parentElement;const s=getComputedStyle(g);return {cls:g.className,cols:s.gridTemplateColumns,gap:s.gap,ai:s.alignItems}})(),
      cards:[...sec.querySelectorAll('.card')].map(c=>({card:r(c),css:cs(c),h3:r(c.querySelector('h3')),p:r(c.querySelector('p')),more:r(c.querySelector('.btn-link')),moreTxt:c.querySelector('.btn-link').textContent.trim(),icon:r(c.querySelector('.icon-tile'))}))};
  });
  const tag=`${w}x${h}${hover?'-hover':''}`;
  await sec.screenshot({path:path.join(SH,`__tmp_${base.includes('8812')?'wt':'pub'}_${tag}.png`)});
  await ctx.close(); return {data,tag};
}
(async()=>{
  const browser=await chromium.launch(); const res=[];
  for(const [w,h] of VPS) for(const hover of [false,true]){
    const a=await measure(browser,A,w,h,hover), b=await measure(browser,B,w,h,hover);
    const same = JSON.stringify(a.data)===JSON.stringify(b.data);
    // diferencas numericas
    const diffs=[]; (function walk(x,y,p){ if(typeof x==='object'&&x){for(const k in x) walk(x[k],y?.[k],p+'.'+k)} else if(x!==y) diffs.push({path:p,head:x,work:y}); })(a.data,b.data,'');
    res.push({tag:a.tag,identical:same,diffs,head:a.data,work:b.data});
    console.log(a.tag,'identico:',same,'difs:',diffs.length, JSON.stringify(diffs.slice(0,6)));
  }
  fs.writeFileSync(path.join(OUT,'item8-publicado-vs-local.json'),JSON.stringify(res,null,1)); await browser.close();
})();
