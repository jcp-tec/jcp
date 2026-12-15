// Itens 1,2,3,5,6 da Fase 5. Uso: BASE=http://127.0.0.1:8812 NODE_PATH=.../node_modules node funcional.js
const { chromium } = require('playwright'); const fs=require('fs'), path=require('path');
const BASE=process.env.BASE||'http://127.0.0.1:8812'; const OUT=path.resolve(__dirname,'..');
const AXE=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');
const ROOT=path.resolve(__dirname,'..','..','..','..');
const PAGES=fs.readdirSync(ROOT).filter(f=>f.endsWith('.html')).map(f=>f.slice(0,-5)).sort();
const OLD=PAGES.filter(p=>!p.startsWith('privacy'));
const R={footer:[],privacy:{},tool:{},i18n:{},a11y:{},net:{console:[],http:[],failed:[],links:[],broken:[]},axe:{}};
const EXP={en:'Privacy Policy',pt:'Política de Privacidade',de:'Datenschutzerklärung'};
async function open(browser,p,lang,w=1280,h=800,opts={}){
  const ctx=await browser.newContext({viewport:{width:w,height:h},reducedMotion:'reduce',...opts});
  await ctx.addInitScript(l=>{try{localStorage.setItem('jcp-lang',l)}catch(e){}},lang);
  const page=await ctx.newPage(); const log={console:[],http:[],failed:[]};
  page.on('console',m=>{if(['error','warning'].includes(m.type()))log.console.push(m.type()+': '+m.text())});
  page.on('pageerror',e=>log.console.push('pageerror: '+e));
  page.on('response',r=>{if(r.status()>=400)log.http.push(r.status()+' '+r.url())});
  page.on('requestfailed',r=>log.failed.push(r.url()+' '+(r.failure()||{}).errorText));
  await page.goto(`${BASE}/${p}.html${opts.hash||''}`,{waitUntil:'networkidle'}); await page.waitForTimeout(300);
  return {ctx,page,log};
}
const lum=c=>{const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};return 0.2126*f(c[0])+0.7152*f(c[1])+0.0722*f(c[2])};
(async()=>{
const browser=await chromium.launch(); R.browser=browser.version();
// ---------- ITEM 1: rodape ----------
for(const p of PAGES) for(const lang of ['en','pt','de']) for(const [w,h] of [[1280,720],[375,667]]){
  const {ctx,page}=await open(browser,p,lang,w,h);
  const a=page.locator('footer a[href="privacy.html"]'); const n=await a.count();
  const rec={page:p,lang,vp:`${w}x${h}`,count:n};
  if(n){ rec.text=(await a.first().textContent()).trim(); rec.ok_text=rec.text===EXP[lang];
    await a.first().scrollIntoViewIfNeeded(); const b=await a.first().boundingBox(); rec.box=b&&{w:Math.round(b.width),h:Math.round(b.height)};
    rec.sibling=await page.evaluate(()=>{const l=document.querySelector('footer a[href^="https://www.linkedin"]');const b=l.getBoundingClientRect();return {w:Math.round(b.width),h:Math.round(b.height)}});
    rec.visible=await a.first().isVisible();
    rec.style=await a.first().evaluate(e=>{const s=getComputedStyle(e);let bg=null,x=e;while(x){const c=getComputedStyle(x).backgroundColor;if(c&&c!=='rgba(0, 0, 0, 0)'){bg=c;break}x=x.parentElement}return {color:s.color,bg,fs:s.fontSize,font:s.fontFamily.slice(0,20)}});
    const c1=rec.style.color.match(/[\d.]+/g).map(Number), c2=rec.style.bg.match(/[\d.]+/g).map(Number);
    const L1=lum(c1),L2=lum(c2); rec.contrast=+((Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05)).toFixed(2);
    await Promise.all([page.waitForURL('**/privacy.html'),a.first().click()]); rec.navigated=page.url().endsWith('/privacy.html');
    rec.h1After=(await page.locator('h1').first().textContent()).trim();
    rec.langAfter=await page.evaluate(()=>document.documentElement.lang);
  }
  R.footer.push(rec); await ctx.close();
}
// ---------- ITEM 2: privacy.html ----------
{
 const {ctx,page}=await open(browser,'privacy','en'); const P=R.privacy;
 P.h1=await page.locator('h1').count(); P.sections=await page.locator('.policy-section').count();
 P.sectionH2=await page.$$eval('.policy-section > h2',e=>e.map(x=>x.textContent.trim()));
 P.tocLinks=await page.$$eval('.policy-toc a',e=>e.map(a=>a.getAttribute('href')));
 P.lastSection=await page.$$eval('.policy-section',e=>e[e.length-1].id);
 P.specificIsLastInMain=await page.evaluate(()=>{const s=document.getElementById('politicas-especificas');const all=[...document.querySelectorAll('.policy-container, .policy > *')];return s.nextElementSibling===null||s.nextElementSibling.className});
 P.accordionInsideLast=await page.evaluate(()=>!!document.querySelector('#politicas-especificas .policy-accordion'));
 P.accordionIsAfterAllOtherSections=await page.evaluate(()=>{const acc=document.querySelector('.policy-accordion').getBoundingClientRect().top;return [...document.querySelectorAll('.policy-section')].every(s=>s.id==='politicas-especificas'||s.getBoundingClientRect().top<acc)});
 // ancoras
 P.anchors=[]; for(const href of P.tocLinks){ await page.goto(`${BASE}/privacy.html`,{waitUntil:'networkidle'}); await page.click(`.policy-toc a[href="${href}"]`); await page.waitForTimeout(250);
   const r=await page.evaluate(h=>{const t=document.getElementById(h.slice(1));const b=t.getBoundingClientRect();const hd=document.querySelector('.site-header').getBoundingClientRect();return {exists:true,top:Math.round(b.top),headerBottom:Math.round(hd.bottom),visible:b.top>=hd.bottom-1&&b.top<innerHeight,hash:location.hash}},href);
   P.anchors.push({href,...r}); }
 // accordion
 await page.goto(`${BASE}/privacy.html`,{waitUntil:'networkidle'});
 const d=page.locator('details.policy-group'); P.groups=await d.count(); P.nameAttr=await d.evaluateAll(e=>e.map(x=>x.getAttribute('name')));
 P.initialOpen=await d.evaluateAll(e=>e.map(x=>x.open));
 P.hiddenListInitially=!(await page.locator('.policy-links a').first().isVisible());
 const sum=page.locator('details.policy-group > summary');
 await sum.scrollIntoViewIfNeeded();
 await sum.click(); P.afterClick1=await d.first().evaluate(x=>x.open); await sum.click(); P.afterClick2=await d.first().evaluate(x=>x.open);
 await sum.focus(); await page.keyboard.press('Enter'); P.afterEnter1=await d.first().evaluate(x=>x.open); await page.keyboard.press('Enter'); P.afterEnter2=await d.first().evaluate(x=>x.open);
 await page.keyboard.press('Space'); P.afterSpace1=await d.first().evaluate(x=>x.open); await page.keyboard.press('Space'); P.afterSpace2=await d.first().evaluate(x=>x.open);
 // abre; posicao da lista abaixo da linha
 await page.keyboard.press('Enter');
 P.listBelowSummary=await page.evaluate(()=>{const s=document.querySelector('details > summary').getBoundingClientRect(),l=document.querySelector('.policy-links').getBoundingClientRect();return {summaryBottom:Math.round(s.bottom),listTop:Math.round(l.top),below:l.top>=s.bottom-1,summaryH:Math.round(s.height),summaryW:Math.round(s.width)}});
 P.links=await page.$$eval('.policy-links a',e=>e.map(a=>({text:a.textContent.trim(),href:a.getAttribute('href')})));
 // AX tree (estado expandido)
 const cdp=await ctx.newCDPSession(page); const ax=await cdp.send('Accessibility.getFullAXTree');
 P.axSummary=ax.nodes.filter(n=>n.name&&n.name.value==='Privacy Policy for Internal Tools').map(n=>({role:n.role&&n.role.value,props:(n.properties||[]).map(p=>p.name+'='+JSON.stringify(p.value.value))}));
 await page.screenshot({path:`${OUT}/screenshots/privacy-accordion-aberto-1280.png`}); 
 await sum.click(); // fecha
 P.axClosed=await (async()=>{const a=await cdp.send('Accessibility.getFullAXTree');return a.nodes.filter(n=>n.name&&n.name.value==='Privacy Policy for Internal Tools').map(n=>(n.properties||[]).map(p=>p.name+'='+JSON.stringify(p.value.value)))})();
 // ancora #internal-tools
 await page.goto(`${BASE}/privacy.html#internal-tools`,{waitUntil:'networkidle'}); await page.waitForTimeout(300);
 P.hashOpens=await d.first().evaluate(x=>x.open); P.hashTop=await page.evaluate(()=>Math.round(document.getElementById('internal-tools').getBoundingClientRect().top));
 await page.screenshot({path:`${OUT}/screenshots/privacy-hash-internal-tools-1280.png`});
 // hashchange na mesma pagina
 await page.goto(`${BASE}/privacy.html`,{waitUntil:'networkidle'}); await page.evaluate(()=>{location.hash='#internal-tools'}); await page.waitForTimeout(200); P.hashchangeOpens=await d.first().evaluate(x=>x.open);
 // clique no link -> ferramenta
 await page.goto(`${BASE}/privacy.html`,{waitUntil:'networkidle'}); await sum.click(); await Promise.all([page.waitForURL('**/privacy-social-posting-tool.html'),page.click('.policy-links a')]); P.linkNavigates=page.url();
 // Voltar: deve voltar com grupo aberto?
 await ctx.close();
 // sem JS
 const nj=await open(browser,'privacy','en',1280,800,{javaScriptEnabled:false}); const dj=nj.page.locator('details.policy-group');
 P.noJs={initial:await dj.first().evaluate(x=>x.open)}; await nj.page.locator('summary').click(); P.noJs.afterClick=await dj.first().evaluate(x=>x.open); P.noJs.linkVisible=await nj.page.locator('.policy-links a').isVisible();
 await nj.ctx.close();
 // teclado: tab ate o summary e foco visivel; ordem
 const k=await open(browser,'privacy','en'); const seq=[]; let trap=false; let prev=null; let stuck=0;
 for(let i=0;i<120;i++){ await k.page.keyboard.press('Tab'); const s=await k.page.evaluate(()=>{const e=document.activeElement;if(!e||e===document.body)return null;const c=getComputedStyle(e);const b=e.getBoundingClientRect();return {tag:e.tagName,txt:(e.textContent||'').trim().slice(0,30),href:e.getAttribute('href'),outline:c.outlineStyle+' '+c.outlineWidth+' '+c.outlineColor,shadow:c.boxShadow!=='none',inView:b.width>0&&b.height>0}});
   if(!s){seq.push(null);break} const key=JSON.stringify([s.tag,s.txt,s.href]); if(key===prev){stuck++;} else stuck=0; if(stuck>2){trap=true;break} prev=key; seq.push(s);}
 P.tabCount=seq.length; P.tabTrap=trap; P.tabEndedAtBody=seq[seq.length-1]===null;
 P.tabOrder=seq.filter(Boolean).map(s=>`${s.tag}:${s.txt}`.slice(0,40));
 P.focusNoIndicator=seq.filter(s=>s&&!(/^(solid|auto|dotted|dashed)/.test(s.outline)&&!/ 0px/.test(s.outline))&&!s.shadow).map(s=>`${s.tag}:${s.txt}`);
 // foco visivel no summary e links (screenshot)
 await k.page.goto(`${BASE}/privacy.html`,{waitUntil:'networkidle'}); await k.page.evaluate(()=>document.querySelector('summary').scrollIntoView({block:'center'})); 
 await k.page.keyboard.press('Tab'); // reposiciona foco: usa foco programatico via teclado
 await k.page.evaluate(()=>{document.querySelector('summary').focus()}); await k.page.keyboard.press('Shift+Tab'); await k.page.keyboard.press('Tab');
 P.summaryFocus=await k.page.evaluate(()=>{const e=document.activeElement;const c=getComputedStyle(e);return {tag:e.tagName,outline:c.outlineStyle+' '+c.outlineWidth+' '+c.outlineColor,offset:c.outlineOffset,focusVisible:e.matches(':focus-visible')}});
 await k.page.screenshot({path:`${OUT}/screenshots/privacy-foco-summary-1280.png`}); await k.ctx.close();
}
// ---------- pagina da ferramenta ----------
{ const {ctx,page}=await open(browser,'privacy-social-posting-tool','en'); const T=R.tool;
 T.h1=await page.$$eval('h1',e=>e.map(x=>x.textContent.trim())); T.h2=await page.$$eval('main h2',e=>e.map(x=>x.textContent.trim()));
 T.breadcrumb=await page.$$eval('.policy-breadcrumb a',e=>e.map(a=>({t:a.textContent.trim(),h:a.getAttribute('href')}))); T.breadcrumbCurrent=await page.$$eval('.policy-breadcrumb [aria-current]',e=>e.map(x=>x.textContent.trim()));
 T.back=await page.$$eval('.policy-back a',e=>e.map(a=>({t:a.textContent.trim(),h:a.getAttribute('href')})));
 T.generalLink=await page.$$eval('main a[href="privacy.html"]',e=>e.map(a=>a.textContent.trim()));
 // clicar voltar -> abre grupo
 await page.click('.policy-back a'); await page.waitForURL('**/privacy.html*'); await page.waitForTimeout(300); T.backUrl=page.url(); T.backOpensGroup=await page.locator('details.policy-group').first().evaluate(x=>x.open);
 await page.goto(`${BASE}/privacy-social-posting-tool.html`,{waitUntil:'networkidle'}); await page.click('.policy-breadcrumb a[href="privacy.html"]'); await page.waitForURL('**/privacy.html'); T.breadcrumbRootOk=page.url().endsWith('/privacy.html');
 await page.goto(`${BASE}/privacy-social-posting-tool.html`,{waitUntil:'networkidle'}); await page.click('.policy-breadcrumb a[href="privacy.html#internal-tools"]'); await page.waitForTimeout(300); T.breadcrumbGroupOpens=await page.locator('details.policy-group').first().evaluate(x=>x.open);
 await page.goto(`${BASE}/privacy-social-posting-tool.html`,{waitUntil:'networkidle'}); await page.click('main a[href="privacy.html"]:not(.policy-breadcrumb a)').catch(()=>{}); T.generalLinkUrl=page.url();
 await ctx.close(); }
// ---------- ITEM 3: i18n ----------
const textNodes=async page=>page.evaluate(()=>{const out=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||['SCRIPT','STYLE','NOSCRIPT'].includes(p.tagName))return 3;return n.textContent.trim()?1:3}});let n;while(n=w.nextNode())out.push(n.textContent.trim().replace(/\s+/g,' '));
 document.querySelectorAll('[aria-label],[title],[alt],[placeholder]').forEach(e=>['aria-label','title','alt','placeholder'].forEach(a=>{if(e.getAttribute(a))out.push('@'+a+': '+e.getAttribute(a))}));out.push('@title: '+document.title);const m=document.querySelector('meta[name=description]');if(m)out.push('@meta: '+m.content);return out});
for(const p of PAGES){ const I=R.i18n[p]={}; const en=await open(browser,p,'en'); const enN=await textNodes(en.page); I.en={lang:await en.page.evaluate(()=>document.documentElement.lang),title:await en.page.title()}; await en.ctx.close();
  for(const lang of ['pt','de']){ const x=await open(browser,p,lang); const nn=await textNodes(x.page); const enSet=new Set(enN);
   const same=[...new Set(nn.filter(t=>enSet.has(t)&&/[A-Za-zÀ-ÿ]{4,}/.test(t.replace(/^@\w+: /,''))))];
   I[lang]={lang:await x.page.evaluate(()=>document.documentElement.lang),title:await x.page.title(),total:nn.length,untranslated:same,placeholders:nn.filter(t=>/PREENCHER|AVALIAR/.test(t)).length,
     phNotTranslatedKeys:[]}; await x.page.screenshot({path:`${OUT}/screenshots/i18n-${p}-${lang}-1280-topo.png`}); await x.ctx.close(); } }
// persistencia via UI
{ const ctx=await browser.newContext({viewport:{width:1280,height:800},reducedMotion:'reduce'}); const page=await ctx.newPage(); await page.goto(`${BASE}/index.html`,{waitUntil:'networkidle'});
  R.persist=[]; await page.locator('.lang-switch').click(); await page.locator('.lang-menu [data-lang="de"]').click(); await page.waitForTimeout(300);
  R.persist.push({step:'index apos escolher DE',lang:await page.evaluate(()=>document.documentElement.lang),ls:await page.evaluate(()=>localStorage.getItem('jcp-lang'))});
  for(const n of ['solutions','privacy','privacy-social-posting-tool','privacy','contact']){ await page.goto(`${BASE}/${n}.html`,{waitUntil:'networkidle'}); await page.waitForTimeout(200); R.persist.push({step:n,lang:await page.evaluate(()=>document.documentElement.lang),h1:(await page.locator('h1').first().textContent()).trim()}); }
  // navegar por clique (rodape -> privacy)
  await page.goto(`${BASE}/team.html`,{waitUntil:'networkidle'}); await page.locator('footer a[href="privacy.html"]').click(); await page.waitForURL('**/privacy.html'); await page.waitForTimeout(300); R.persist.push({step:'team->clique rodape->privacy',lang:await page.evaluate(()=>document.documentElement.lang),h1:(await page.locator('h1').first().textContent()).trim()});
  // trocar na privacy para PT e voltar para index
  await page.locator('.lang-switch').click(); await page.locator('.lang-menu [data-lang="pt"]').click(); await page.waitForTimeout(300); await page.goto(`${BASE}/privacy-social-posting-tool.html`,{waitUntil:'networkidle'}); R.persist.push({step:'privacy->PT->tool',lang:await page.evaluate(()=>document.documentElement.lang),h1:(await page.locator('h1').first().textContent()).trim()});
  await ctx.close(); }
// ---------- ITEM 5: a11y ----------
for(const p of PAGES.filter(x=>x.startsWith('privacy'))){ const {ctx,page}=await open(browser,p,'en'); const A=R.a11y[p]={};
  A.lang=await page.evaluate(()=>document.documentElement.lang); A.h1=await page.locator('h1').count();
  A.headings=await page.$$eval('h1,h2,h3,h4,h5,h6',e=>e.map(h=>({l:+h.tagName[1],t:h.textContent.trim().slice(0,40),inFooter:!!h.closest('footer')})));
  A.skips=[];let last=0;A.headings.filter(h=>!h.inFooter).forEach(h=>{if(last&&h.l>last+1)A.skips.push(`${last}->${h.l} (${h.t})`);last=h.l});
  A.imgsNoAlt=await page.$$eval('img:not([alt])',e=>e.length);
  A.contrast=await page.evaluate(()=>{
    const lum=c=>{const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};
    const parse=s=>s.match(/[\d.]+/g).map(Number);const res={};
    const bgOf=e=>{while(e){const c=getComputedStyle(e).backgroundColor;const m=parse(c);if(m.length<4||m[3]>0.99)if(c!=='rgba(0, 0, 0, 0)')return m.slice(0,3);e=e.parentElement}return [255,255,255]};
    document.querySelectorAll('main *, footer *').forEach(e=>{if(![...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))return;if(e.closest('.hero'))return;const s=getComputedStyle(e);const fg=parse(s.color);const bg=bgOf(e);const L1=lum(fg),L2=lum(bg);const r=(Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05);const big=parseFloat(s.fontSize)>=24||(parseFloat(s.fontSize)>=18.66&&+s.fontWeight>=700);const k=e.tagName.toLowerCase()+'.'+e.className.toString().split(' ')[0]+(e.closest('footer')?' [footer]':'')+(e.closest('.policy-toc')?' [toc]':'')+(e.closest('.policy-breadcrumb')?' [crumb]':'')+(e.closest('.policy-links')?' [links]':'');const need=big?3:4.5;if(!res[k]||r<res[k].ratio)res[k]={ratio:+r.toFixed(2),need,fail:r<need,fg:s.color,bg:'rgb('+bg+')'};});return res});
  A.contrastFails=Object.entries(A.contrast).filter(([k,v])=>v.fail).map(([k,v])=>k+' '+v.ratio);
  await page.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));
  await page.addScriptTag({content:AXE}); const ax=await page.evaluate(async()=>{const r=await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','best-practice']});return {violations:r.violations.map(v=>({id:v.id,impact:v.impact,help:v.help,nodes:v.nodes.slice(0,4).map(n=>n.target.join(' ')+' | '+(n.any[0]?n.any[0].message:(n.all[0]||n.none[0]||{}).message))})),passes:r.passes.length,incomplete:r.incomplete.map(i=>i.id)}});
  R.axe[p]=ax; await ctx.close(); }
// axe nas paginas existentes (so para comparar: violacao pre-existente x nova)
for(const p of ['contact']){ const {ctx,page}=await open(browser,p,'en'); await page.addScriptTag({content:AXE}); R.axe[p+' (modelo)']=await page.evaluate(async()=>{const r=await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','best-practice']});return {violations:r.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.length}))}}); await ctx.close(); }
// ---------- ITEM 6: console/rede/links ----------
for(const p of PAGES) for(const lang of ['en','pt','de']){ const {ctx,page,log}=await open(browser,p,lang); log.console.forEach(c=>R.net.console.push({p,lang,c})); log.http.forEach(c=>R.net.http.push({p,lang,c})); log.failed.forEach(c=>R.net.failed.push({p,lang,c}));
  if(lang==='en') R.net.links.push(...(await page.$$eval('a[href]',e=>e.map(a=>a.getAttribute('href')))).map(h=>({p,h}))); await ctx.close(); }
{ const ctx=await browser.newContext(); const idc={}; const ids=async f=>{if(!idc[f]){const pg=await ctx.newPage();await pg.goto(`${BASE}/${f}`,{waitUntil:'domcontentloaded'});idc[f]=new Set(await pg.$$eval('[id]',e=>e.map(x=>x.id)));await pg.close()}return idc[f]}; const st={};
  for(const l of R.net.links){const h=l.h; if(/^(mailto:|tel:|javascript:|https?:)/.test(h))continue; const [f0,hash]=h.split('#'); const f=f0||l.p+'.html'; if(!(f in st)){st[f]=(await ctx.request.get(`${BASE}/${f}`)).status()} if(st[f]>=400)R.net.broken.push({...l,why:'HTTP '+st[f]}); else if(hash&&!(await ids(f)).has(hash))R.net.broken.push({...l,why:'ancora ausente'});}
  R.net.internalLinkCount=R.net.links.filter(l=>!/^(mailto:|tel:|javascript:|https?:)/.test(l.h)).length; R.net.checkedFiles=st; await ctx.close(); }
await browser.close(); fs.writeFileSync(`${OUT}/funcional.json`,JSON.stringify(R,null,1)); console.log('ok');
})().catch(e=>{console.error(e);process.exit(1)});
