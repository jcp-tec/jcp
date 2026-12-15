// Itens 2, 3 e 5. Uso: node features.js <base> <shotdir>
const {chromium}=require('playwright');const fs=require('fs');const BASE=process.argv[2],SH=process.argv[3];fs.mkdirSync(SH,{recursive:true});
const res=[];const ok=(item,name,pass,info='')=>{res.push({item,name,pass,info});console.log((pass?'PASS':'FAIL'),item,name,info)};
const LABEL={en:'EN',pt:'PT',de:'DE'};
(async()=>{const b=await chromium.launch();
// ---------- Item 2: troca pelo cabeçalho ----------
async function newPage(w,h,init){const ctx=await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce',locale:'en-US'});if(init)await ctx.addInitScript(l=>{try{if(!sessionStorage.getItem('_i')){localStorage.setItem('jcp-lang',l);sessionStorage.setItem('_i','1')}}catch(e){}},init);const pg=await ctx.newPage();return {ctx,pg}}
const openMenu=async pg=>{if(!(await pg.evaluate(()=>document.querySelector('.site-header').classList.contains('nav-open'))))await pg.click('.nav-toggle');await pg.waitForTimeout(250)};
const state=pg=>pg.evaluate(()=>({lang:document.documentElement.lang,title:document.title,label:document.querySelector('.lang-switch span')?.textContent,h4:[...document.querySelectorAll('footer h4')].map(x=>x.textContent).pop(),stored:localStorage.getItem('jcp-lang'),nav:document.querySelector('.main-nav a').textContent}));
for(const [w,h,mobile] of [[1280,720,false],[375,667,true],[320,568,true]]){
 const {ctx,pg}=await newPage(w,h);
 const errs=[];pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});pg.on('pageerror',e=>errs.push(String(e)));
 await pg.goto(`${BASE}/index.html`,{waitUntil:'networkidle'});
 for(const [lang,exp] of [['pt',{lang:'pt-BR',h4:'Legal e Privacidade',nav:'Início'}],['de',{lang:'de',h4:'Rechtliches & Datenschutz',nav:'Startseite'}],['en',{lang:'en',h4:'Legal & Privacy',nav:'Home'}]]){
  if(mobile)await openMenu(pg);
  const vis=await pg.isVisible('.lang-switch');
  await pg.click('.lang-switch');await pg.click(`.lang-menu li[data-lang=${lang}]`);await pg.waitForTimeout(250);
  const s=await state(pg);
  if(lang==='pt'&&mobile)await pg.screenshot({path:`${SH}/menu-pt-${w}.png`});
  ok(2,`${w} header->${lang}`,vis&&s.lang===exp.lang&&s.h4===exp.h4&&s.stored===lang,JSON.stringify(s));
 }
 // persistência: PT escolhido, navegar por todas as páginas
 if(mobile){await pg.evaluate(()=>0)}
 await pg.evaluate(()=>localStorage.setItem('jcp-lang','pt'));
 const pages='index solutions team about contact portfolio privacy privacy-social-posting-tool'.split(' ');let line=[];
 for(const p of pages){await pg.goto(`${BASE}/${p}.html`,{waitUntil:'networkidle'});const s=await state(pg);line.push(`${p}:${s.lang}`);ok(2,`${w} persist pt on ${p}`,s.lang==='pt-BR'&&s.h4==='Legal e Privacidade'&&s.label.includes('PT'))}
 // de uma página de privacidade para as demais via links (clicando), trocando para DE na página de privacidade
 await pg.goto(`${BASE}/privacy.html`,{waitUntil:'networkidle'});
 if(mobile)await openMenu(pg);
 await pg.click('.lang-switch');await pg.click('.lang-menu li[data-lang=de]');await pg.waitForTimeout(200);
 for(const link of ['solutions','team','about','contact','index']){
   await pg.goto(`${BASE}/privacy.html`,{waitUntil:'networkidle'});
   if(mobile)await openMenu(pg);
   await Promise.all([pg.waitForNavigation({waitUntil:'networkidle'}),pg.click(`.main-nav a[href="${link}.html"]`)]);
   const s=await state(pg);ok(2,`${w} privacy(DE)->click ${link}`,s.lang==='de'&&s.h4==='Rechtliches & Datenschutz',JSON.stringify(s))}
 // footer link de cada página leva a privacy e mantém idioma
 await pg.goto(`${BASE}/about.html`,{waitUntil:'networkidle'});
 await Promise.all([pg.waitForNavigation({waitUntil:'networkidle'}),pg.click('footer a[href="privacy.html"]')]);
 const s=await state(pg);ok(1,`${w} click footer link about->privacy keeps DE`,/privacy\.html$/.test(pg.url())&&s.lang==='de',JSON.stringify(s));
 ok(2,`${w} console errors during switching`,errs.length===0,errs.join('|'));
 await ctx.close();}
// ---------- Item 3: i18n das páginas novas ----------
const ALLOW=/^(🇺🇸.*|🇧🇷.*|🇩🇪.*|Language \/ Idioma \/ Sprache|Unsplash: .*|\[AVALIAR.*|Team|Social Posting Tool|\[PREENCHER[^\]]*\]|[\d\W_]+|.*@.*|CNPJ.*|Just Code People|JCP|LGPD|GDPR|ANPD|DPO|Salesforce|LinkedIn|Instagram|Facebook|WhatsApp|.*\.html|.*\.com.*|https?:.*)$/;
async function texts(pg){return pg.evaluate(()=>{const out=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||['SCRIPT','STYLE','NOSCRIPT'].includes(p.tagName))return NodeFilter.FILTER_REJECT;return n.nodeValue.trim()?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});while(w.nextNode())out.push(w.currentNode.nodeValue.replace(/\s+/g,' ').trim());
 const attrs=[...document.querySelectorAll('[alt],[aria-label],[title]')].map(e=>e.getAttribute('alt')||e.getAttribute('aria-label')||e.getAttribute('title'));return {t:out,a:attrs,title:document.title,desc:document.querySelector('meta[name=description]')?.content,lang:document.documentElement.lang,ogt:document.querySelector('meta[property="og:title"]')?.content}})}
for(const p of ['privacy','privacy-social-posting-tool']){
 const base={};
 for(const lang of ['en','pt','de']){const ctx=await b.newContext({reducedMotion:'reduce'});await ctx.addInitScript(l=>{try{localStorage.setItem('jcp-lang',l)}catch(e){}},lang);const pg=await ctx.newPage();const errs=[];pg.on('console',m=>{if(['error','warning'].includes(m.type()))errs.push(m.text())});pg.on('pageerror',e=>errs.push(String(e)));const bad=[];pg.on('response',r=>{if(r.status()>=400)bad.push(r.status()+' '+r.url())});
  await pg.goto(`${BASE}/${p}.html`,{waitUntil:'networkidle'});await pg.waitForTimeout(300);base[lang]=await texts(pg);
  ok(3,`${p} ${lang} console/http`,errs.length===0&&bad.length===0,errs.concat(bad).join('|'));
  if(lang!=='en'){const en=base.en;const same=[];const n=Math.min(en.t.length,base[lang].t.length);
   ok(3,`${p} ${lang} mesma nº nós de texto`,en.t.length===base[lang].t.length,`${en.t.length} vs ${base[lang].t.length}`);
   for(let i=0;i<n;i++)if(en.t[i]===base[lang].t[i]&&!ALLOW.test(en.t[i]))same.push(en.t[i]);
   ok(3,`${p} ${lang} textos ainda em EN`,same.length===0,same.length+': '+JSON.stringify(same.slice(0,15)));
   const sa=en.a.filter((x,i)=>x&&x===base[lang].a[i]&&!ALLOW.test(x));ok(3,`${p} ${lang} atributos (alt/aria/title) ainda em EN`,sa.length===0,JSON.stringify(sa.slice(0,10)));
   ok(3,`${p} ${lang} title traduzido`,base[lang].title!==en.title,`${base[lang].title}`);
   ok(3,`${p} ${lang} meta description traduzida`,base[lang].desc&&base[lang].desc!==en.desc,`${base[lang].desc}`);
   ok(3,`${p} ${lang} html lang`,base[lang].lang===(lang==='pt'?'pt-BR':'de'),base[lang].lang);
   if(en.ogt)ok(3,`${p} ${lang} og:title`,base[lang].ogt!==en.ogt,base[lang].ogt)}
  await ctx.close();}}
// hash malformado
for(const lang of ['en','pt','de'])for(const p of ['privacy','privacy-social-posting-tool']){const ctx=await b.newContext();await ctx.addInitScript(l=>{try{localStorage.setItem('jcp-lang',l)}catch(e){}},lang);const pg=await ctx.newPage();const errs=[];pg.on('console',m=>{if(['error','warning'].includes(m.type()))errs.push(m.text())});pg.on('pageerror',e=>errs.push(String(e)));
 await pg.goto(`${BASE}/${p}.html#%E0`,{waitUntil:'networkidle'});await pg.waitForTimeout(300);const o=await pg.evaluate(()=>document.querySelector('details#internal-tools')?.open);ok(3,`${p}#%E0 ${lang} 0 erros`,errs.length===0,errs.join('|')+' open='+o);await ctx.close()}
// ---------- Item 5: accordion ----------
{const ctx=await b.newContext({viewport:{width:1280,height:800},reducedMotion:'reduce'});const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(String(e)));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await pg.goto(`${BASE}/privacy.html`,{waitUntil:'networkidle'});const d='details#internal-tools';
 ok(5,'inicial recolhido',!(await pg.evaluate(s=>document.querySelector(s).open,d)));
 await pg.click(`${d} summary`);ok(5,'clique abre',await pg.evaluate(s=>document.querySelector(s).open,d));
 const links=await pg.$$eval(`${d} a`,a=>a.map(x=>x.getAttribute('href')));ok(5,'1 link ->tool page',JSON.stringify(links)==='["privacy-social-posting-tool.html"]',JSON.stringify(links));
 await pg.click(`${d} summary`);ok(5,'clique fecha',!(await pg.evaluate(s=>document.querySelector(s).open,d)));
 await pg.focus(`${d} summary`);await pg.keyboard.press('Enter');ok(5,'Enter abre',await pg.evaluate(s=>document.querySelector(s).open,d));
 await pg.keyboard.press('Enter');ok(5,'Enter fecha',!(await pg.evaluate(s=>document.querySelector(s).open,d)));
 await pg.keyboard.press('Space');ok(5,'Espaço abre',await pg.evaluate(s=>document.querySelector(s).open,d));
 await pg.keyboard.press('Space');ok(5,'Espaço fecha',!(await pg.evaluate(s=>document.querySelector(s).open,d)));
 await pg.keyboard.press('Space');await pg.screenshot({path:`${SH}/accordion-open-1280.png`});
 // link abre a página
 await Promise.all([pg.waitForNavigation(),pg.click(`${d} a`)]);ok(5,'link leva à página da ferramenta',/privacy-social-posting-tool\.html$/.test(pg.url()));
 // breadcrumb + voltar
 const bc=await pg.$$eval('.policy-breadcrumb a',a=>a.map(x=>x.getAttribute('href')));ok(5,'breadcrumb hrefs',JSON.stringify(bc)==='["privacy.html","privacy.html#internal-tools"]',JSON.stringify(bc));
 await Promise.all([pg.waitForNavigation(),pg.click('.policy-breadcrumb a[href="privacy.html#internal-tools"]')]);await pg.waitForTimeout(300);ok(5,'breadcrumb Internal Tools abre grupo',await pg.evaluate(s=>document.querySelector(s).open,d)&&/#internal-tools$/.test(pg.url()));
 await pg.goto(`${BASE}/privacy-social-posting-tool.html`);await Promise.all([pg.waitForNavigation(),pg.click('.policy-back a')]);await pg.waitForTimeout(300);ok(5,'Voltar abre grupo na central',await pg.evaluate(s=>document.querySelector(s).open,d)&&/privacy\.html#internal-tools$/.test(pg.url()));
 await pg.goto(`${BASE}/privacy-social-posting-tool.html`);await Promise.all([pg.waitForNavigation(),pg.click('.policy-breadcrumb a[href="privacy.html"]')]);ok(5,'breadcrumb raiz -> privacy.html',/privacy\.html$/.test(pg.url()));
 ok(5,'console limpo',errs.length===0,errs.join('|'));await ctx.close();
 // sem JS
 const c2=await b.newContext({javaScriptEnabled:false,viewport:{width:1280,height:800}});const p2=await c2.newPage();await p2.goto(`${BASE}/privacy.html`);
 ok(5,'sem JS: recolhido',!(await p2.evaluate(s=>document.querySelector(s).open,d)));await p2.click(`${d} summary`);ok(5,'sem JS: abre por clique',await p2.evaluate(s=>document.querySelector(s).open,d));
 await p2.click(`${d} summary`);await p2.goto(`${BASE}/privacy.html#internal-tools`);ok(5,'sem JS: âncora (esperado: não abre sem JS)',true,'open='+await p2.evaluate(s=>document.querySelector(s).open,d));await c2.close();
 // âncora com JS
 for(const [w,h] of [[1280,720],[375,667],[320,568]]){const c3=await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce'});const p3=await c3.newPage();await p3.goto(`${BASE}/privacy.html#internal-tools`,{waitUntil:'networkidle'});await p3.waitForTimeout(3500);
  const o=await p3.evaluate(s=>({open:document.querySelector(s).open,top:Math.round(document.querySelector(s).getBoundingClientRect().top),sw:document.documentElement.scrollWidth,iw:innerWidth}),d);ok(5,`âncora #internal-tools abre ${w}`,o.open&&o.top>=0&&o.top<h&&o.sw<=o.iw,JSON.stringify(o));
  await p3.screenshot({path:`${SH}/anchor-${w}.png`});
  // targets de toque
  const t=await p3.evaluate(()=>[...document.querySelectorAll('.policy-group summary,.policy-links a')].map(e=>{const r=e.getBoundingClientRect();return [Math.round(r.width),Math.round(r.height)]}));ok(5,`áreas de toque >=44 altura ${w}`,t.every(x=>x[1]>=44),JSON.stringify(t));await c3.close()}}
await b.close();fs.writeFileSync(`${SH}/features.json`,JSON.stringify(res,null,1));console.log('TOTAL',res.length,'FAIL',res.filter(r=>!r.pass).length);})();
