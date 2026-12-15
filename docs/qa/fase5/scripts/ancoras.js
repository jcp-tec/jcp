const { chromium } = require('playwright'); const fs=require('fs'),path=require('path');
const BASE=process.env.BASE||'http://127.0.0.1:8812';
(async()=>{const b=await chromium.launch();const out=[];
for(const [w,h] of [[1280,720],[375,667]]){const ctx=await b.newContext({viewport:{width:w,height:h}});const page=await ctx.newPage();await page.goto(BASE+'/privacy.html',{waitUntil:'networkidle'});
 const hrefs=await page.$$eval('.policy-toc a',e=>e.map(a=>a.getAttribute('href')));
 for(const href of hrefs){await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(900);await page.click(`.policy-toc a[href="${href}"]`);
  let last=-1,st=0;for(let i=0;i<40&&st<4;i++){await page.waitForTimeout(150);const y=await page.evaluate(()=>scrollY);st=(y===last)?st+1:0;last=y}
  const r=await page.evaluate(id=>{const t=document.getElementById(id);const b=t.getBoundingClientRect();const hd=document.querySelector('.site-header').getBoundingClientRect();return {top:Math.round(b.top),hdr:Math.round(hd.bottom),hash:location.hash,atBottom:Math.ceil(scrollY+innerHeight)>=document.documentElement.scrollHeight-1,hscroll:document.documentElement.scrollWidth>innerWidth}},href.slice(1));
  out.push({vp:`${w}x${h}`,href,...r,ok:r.hash===href&&(r.top>=r.hdr-1&&r.top<h||r.atBottom&&r.top<h&&r.top>0)})}
 await ctx.close()}
await b.close();fs.writeFileSync(path.resolve(__dirname,'..','ancoras.json'),JSON.stringify(out,null,1));
console.log(out.filter(o=>!o.ok).length,'falhas de',out.length);out.filter(o=>!o.ok).forEach(o=>console.log(JSON.stringify(o)));
console.log(out.slice(0,3).concat(out.slice(-3)).map(o=>`${o.vp} ${o.href} top=${o.top} hdr=${o.hdr}`).join('\n'))})();
