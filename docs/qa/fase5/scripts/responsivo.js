// Item 4: matriz de viewports nas paginas novas (EN/PT/DE) + alvos de toque em mobile emulado.
const { chromium } = require('playwright'); const fs=require('fs'), path=require('path');
const BASE=process.env.BASE||'http://127.0.0.1:8812'; const OUT=path.resolve(__dirname,'..');
const BP=[1010,960,720,560,480,380,360]; const set=new Set([[320,568],[375,667],[414,896],[768,1024],[820,1180],[1024,768],[1280,720],[1440,900],[1920,1080],[2560,1440]].map(x=>x.join('x')));
BP.forEach(b=>[b-1,b,b+1].forEach(w=>set.add(w+'x800'))); set.add('640x720'); // 640 ~ zoom 200% em 1280
const VPS=[...set].map(s=>s.split('x').map(Number)).sort((a,b)=>a[0]-b[0]);
const PAGES=['privacy','privacy-social-posting-tool']; const R={vps:VPS.map(v=>v.join('x')),layout:[],touch:[]};
const SHOT=new Set(['320x568','375x667','414x896','768x1024','1024x768','1280x720','1440x900']);
(async()=>{ const b=await chromium.launch();
 for(const p of PAGES) for(const lang of ['en','pt','de']) for(const [w,h] of VPS){
  const ctx=await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce'}); await ctx.addInitScript(l=>localStorage.setItem('jcp-lang',l),lang);
  const page=await ctx.newPage(); await page.goto(`${BASE}/${p}.html`,{waitUntil:'networkidle'}); await page.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true)); await page.waitForTimeout(150);
  const m=await page.evaluate(()=>{const iw=innerWidth;const over=[];
    document.querySelectorAll('body *').forEach(e=>{if(e.closest('.hero-glow')||e.classList.contains('hero-glow')||e.closest('.whatsapp-float'))return;const s=getComputedStyle(e);if(s.display==='none'||s.visibility==='hidden')return;const r=e.getBoundingClientRect();if(r.width===0)return;if(r.right>iw+1||r.left<-1)over.push(e.tagName+'.'+(e.className.toString().split(' ')[0])+' L'+Math.round(r.left)+' R'+Math.round(r.right))});
    const clipped=[];document.querySelectorAll('main *, footer *').forEach(e=>{const s=getComputedStyle(e);if(e.scrollWidth>e.clientWidth+1&&e.clientWidth>0&&s.overflowX!=='visible'&&!e.closest('svg'))clipped.push(e.tagName+'.'+e.className.toString().split(' ')[0]);
      if(['H1','H2','H3','P','LI','A','SUMMARY'].includes(e.tagName)&&e.scrollWidth>e.clientWidth+1&&s.display!=='inline')clipped.push('TXT '+e.tagName+':'+e.textContent.trim().slice(0,30))});
    const nav=document.querySelector('.nav-toggle');const mainNav=document.querySelector('.main-nav');const nv=getComputedStyle(nav).display!=='none';
    const cont=document.querySelector('.policy');const cw=cont?Math.round(cont.getBoundingClientRect().width):null;
    const fs=parseFloat(getComputedStyle(document.querySelector('.policy-section p, .lead')).fontSize);
    const pp=document.querySelector('.policy-section p');const cpl=pp?Math.round(pp.getBoundingClientRect().width/ (parseFloat(getComputedStyle(pp).fontSize)*0.5)):null;
    return {sw:document.documentElement.scrollWidth,iw,over:over.slice(0,6),clipped:[...new Set(clipped)].slice(0,6),hamburger:nv,policyW:cw,pFont:fs,charsPerLine:cpl};});
  const rec={page:p,lang,vp:`${w}x${h}`,...m,hscroll:m.sw>m.iw}; R.layout.push(rec);
  if(lang==='en'&&SHOT.has(rec.vp)){ const d=path.join(OUT,'screenshots',p); fs.mkdirSync(d,{recursive:true}); await page.screenshot({path:path.join(d,`${rec.vp}.png`),fullPage:true}); }
  await ctx.close(); }
 // alvos de toque + hamburguer, mobile emulado (pointer: coarse)
 for(const p of PAGES) for(const [w,h] of [[320,568],[375,667],[414,896],[768,1024]]){
  const ctx=await b.newContext({viewport:{width:w,height:h},isMobile:true,hasTouch:true,deviceScaleFactor:2,reducedMotion:'reduce'}); const page=await ctx.newPage(); await page.goto(`${BASE}/${p}.html`,{waitUntil:'networkidle'});
  await page.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));
  const t=await page.evaluate(()=>{const o={coarse:matchMedia('(pointer: coarse)').matches,small:[]};document.querySelectorAll('main a, main summary, footer a, .site-header a, .site-header button, .whatsapp-float').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width)return;const s=getComputedStyle(e);if(s.display==='none'||s.visibility==='hidden')return;if(r.height<43.5||r.width<43.5)o.small.push({el:e.tagName+':'+(e.textContent.trim().slice(0,28)||e.className),w:+r.width.toFixed(1),h:+r.height.toFixed(1),inFooter:!!e.closest('footer'),inHeader:!!e.closest('.site-header')})});return o});
  R.touch.push({page:p,vp:`${w}x${h}`,coarse:t.coarse,small:t.small});
  // menu hamburguer
  if(w<=1010){ const tg=page.locator('.nav-toggle'); const before=await tg.getAttribute('aria-expanded'); await tg.click(); await page.waitForTimeout(300); const open=await tg.getAttribute('aria-expanded'); const navVis=await page.locator('.main-nav').isVisible(); if(w===375||w===320) await page.screenshot({path:path.join(OUT,'screenshots',`menu-aberto-${p}-${w}.png`)}); await tg.click(); await page.waitForTimeout(250); R.touch[R.touch.length-1].menu={before,open,navVisibleWhenOpen:navVis,after:await tg.getAttribute('aria-expanded')}; }
  await ctx.close(); }
 // paisagem
 R.landscape=[]; for(const p of PAGES) for(const [w,h] of [[667,375],[812,375],[896,414],[1024,768]]){ const ctx=await b.newContext({viewport:{width:w,height:h},isMobile:w<900,hasTouch:w<900,reducedMotion:'reduce'}); const page=await ctx.newPage(); await page.goto(`${BASE}/${p}.html`,{waitUntil:'networkidle'}); const m=await page.evaluate(()=>({sw:document.documentElement.scrollWidth,iw:innerWidth})); R.landscape.push({p,vp:`${w}x${h}`,...m,hscroll:m.sw>m.iw}); if(w===667) await page.screenshot({path:path.join(OUT,'screenshots',`paisagem-${p}-667x375.png`)}); await ctx.close(); }
 await b.close(); fs.writeFileSync(path.join(OUT,'responsivo.json'),JSON.stringify(R,null,1)); console.log('ok'); })();
