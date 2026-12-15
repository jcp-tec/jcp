// Prova de layout idêntico acima do rodapé: compara rect de todos os elementos de header+main (HEAD x atual), EN/PT/DE.
const {chromium}=require('playwright');const [A,B]=process.argv.slice(2);
(async()=>{const b=await chromium.launch();let tot=0,bad=0;
for(const p of 'index solutions team about contact portfolio'.split(' '))for(const lang of ['en','pt','de'])for(const w of [1280,768,375]){
 const out=[];for(const base of [A,B]){const c=await b.newContext({viewport:{width:w,height:800},reducedMotion:'reduce'});await c.addInitScript(l=>localStorage.setItem('jcp-lang',l),lang);const pg=await c.newPage();await pg.goto(`${base}/${p}.html`,{waitUntil:'networkidle'});await pg.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=400){scrollTo(0,y);await new Promise(r=>setTimeout(r,40))}scrollTo(0,0)});await pg.waitForTimeout(400);
  out.push(await pg.evaluate(()=>{const r=[];document.querySelectorAll('header *, main *').forEach((e,i)=>{const q=e.getBoundingClientRect();const cs=getComputedStyle(e);r.push([i,e.tagName,(q.x+scrollX).toFixed(1),(q.y+scrollY).toFixed(1),q.width.toFixed(1),q.height.toFixed(1),cs.color,cs.fontFamily.slice(0,20),cs.fontSize,cs.backgroundColor].join('|'))});return {r,txt:document.querySelector('main').innerText,ht:document.querySelector('header').innerText,title:document.title}}));await c.close()}
 tot++;const d=[];for(let i=0;i<Math.max(out[0].r.length,out[1].r.length);i++)if(out[0].r[i]!==out[1].r[i])d.push([out[0].r[i],out[1].r[i]]);
 const same=d.length===0&&out[0].txt===out[1].txt&&out[0].ht===out[1].ht&&out[0].title===out[1].title;if(!same){bad++;console.log('DIFF',p,lang,w,d.length,d.slice(0,2),out[0].txt===out[1].txt)}}
await b.close();console.log('combos',tot,'with differences',bad)})();
