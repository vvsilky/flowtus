const assert=require('node:assert/strict');
const fs=require('node:fs');
const documentFor=require('./dom.cjs');
const dir=process.argv[2], routes=JSON.parse(fs.readFileSync(dir+'/routes.json'));
const pages=new Map(), fragments=[];
for(const [route,file] of Object.entries(routes)){
 if(!/^\/(en|nl)\//.test(route))continue;
 const dom=documentFor(fs.readFileSync(dir+'/public'+file,'utf8'),{url:'https://flowtus.net'+route,runScripts:'outside-only'});
 const d=dom.window.document;
 pages.set(route,new Set([...d.querySelectorAll('[id]')].map(e=>e.id)));
 for(const a of d.querySelectorAll('header a[hreflang]'))assert.equal(a.textContent.trim(),a.hreflang.toUpperCase(),route);
 const [lang,slug]=route.slice(1).split('/');
 for(const a of d.links){
   if(a.origin!=='https://flowtus.net')continue;
   assert(routes[a.pathname],route+' missing '+a.href);
   if(a.hash)fragments.push([route,a.pathname,a.hash.slice(1)]);
 }
 if(['','services','costs','packages'].includes(slug)){
   const plans=d.querySelectorAll('.ft-plan');
   assert.equal(plans.length,3,route);
   const names=['Business Launch','Customer Growth','AI & Automation'];
   const prices=['€299','€499',lang==='nl'?'€1.500':'€1,500'];
   plans.forEach((card,i)=>{
     assert.equal(card.querySelector('h2,h3').textContent,names[i]);
     assert.equal(card.querySelector('strong').textContent,prices[i]);
     assert(card.querySelector('[data-call-notes]').dataset.callNotes.includes(prices[i]));
     if(!i)assert(card.querySelector('[data-call-notes]').dataset.callNotes.includes('€49'));
   });
 }
 if(slug==='costs'){
   dom.window.eval(fs.readFileSync(__dirname+'/../src/growth.js','utf8'));
   const select=d.querySelector('.ft-budget select');
   for(const months of [1,3,6,12]){
     select.value=String(months);
     select.dispatchEvent(new dom.window.Event('change'));
     assert.deepEqual([...d.querySelectorAll('.ft-budget output')].map(e=>Number(e.textContent.replace(/\D/g,''))),[299+49*months,499*months,1500]);
   }
 }
 if(!['products','crm','lardo','veloc','nora','apex'].includes(slug)){
   assert(!/€\s?(850|1[.,]?650|1[.,]?490|1[.,]?990|3[.,]?500|7[.,]?500|990|69|399)\b/.test(d.querySelector('main').textContent),route);
 }
 dom.window.close();
}
const missed=fragments.filter(([,p,id])=>!pages.get(p)?.has(id));
assert.deepEqual(missed,[]);
console.log('PASS',pages.size,'pages,',fragments.length,'fragments, bilingual package terms, booking notes, calculator and legacy prices');
