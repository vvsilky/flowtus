const assert=require('node:assert/strict');
const fs=require('node:fs');
const documentFor=require('./dom.cjs');
const dir=process.argv[2];
const read=file=>fs.readFileSync(dir+'/'+file,'utf8');
const routes=JSON.parse(read('routes.json'));
const urls=[...read('public/sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
const script=fs.readFileSync(__dirname+'/../src/growth.js','utf8');
assert(read('public/site.js').includes(script));
assert.equal(new Set(urls).size,urls.length);
const titles=new Set(), descriptions=new Set();
let services=0, demos=0, calculators=0;
for(const url of urls){
 const {pathname,origin}=new URL(url);
 assert.equal(origin,'https://flowtus.net');
 const [,lang,slug]=pathname.split('/');
 const dom=documentFor(read('public'+routes[pathname]),{url,runScripts:'outside-only'});
 const d=dom.window.document;
 const one=selector=>{
   const els=d.querySelectorAll(selector);
   assert.equal(els.length,1,pathname+' '+selector);
   return els[0];
 };
 assert.equal(d.documentElement.lang,lang);
 assert.equal(one('link[rel=canonical]').href,url);
 for(const l of ['en','nl']){
   const href=one('link[rel=alternate][hreflang='+l+']').href;
   assert.equal(href,origin+'/'+l+'/'+slug);
   assert(urls.includes(href),href);
 }
 const title=one('title').textContent.trim(), desc=one('meta[name=description]').content.trim();
 assert(title && desc && one('h1').textContent.trim(),url);
 assert(!titles.has(title),title);
 assert(!descriptions.has(desc),desc);
 titles.add(title);descriptions.add(desc);
 for(const [key,value] of Object.entries({title,description:desc,url})){
   assert.equal(one('meta[property="og:'+key+'"]').content,value,pathname+' og:'+key);
 }
 const json=[...d.querySelectorAll('script[type="application/ld+json"]')].map(el=>JSON.parse(el.textContent));
 assert(json.length,pathname);
 if(['connect','website','assist'].includes(slug)){
   const service=json.find(obj=>obj['@type']==='Service');
   assert.equal(service.url,url);
   assert(one('main').textContent.includes(service.name),url);
   assert.equal(service.serviceType,one('h1').textContent.trim());
   assert.equal(service.description,desc);
   services++;
 }
 // Inspect the HTML that a visitor receives even when scripts are disabled.
 if(!slug || slug==='connect'){
   assert(one('main').textContent.includes('€499'));
   assert(one('.rx-case [data-panel]:not([hidden])').textContent.includes('42'));
   assert(one('.rx-case [data-panel]:not([hidden])').textContent.includes('56'));
   if(!slug)assert(d.querySelector('main a[href="/'+lang+'/connect"]'));
   else assert.doesNotMatch(one('main').textContent,/garage|repair shop/i);
 }
 if(!slug || slug==='costs')assert.match(one('[data-explanation]').textContent,/13/);
 dom.window.eval(script);
 if(!slug || slug==='connect'){
   if(!slug){
     const shortcut=one('.pitch a[href="#example"]');
     assert(one('#example'));
     assert(shortcut.textContent.trim());
     const labels=[...d.querySelectorAll('.offering .scope a')].map(a=>a.textContent.trim());
     assert.equal(labels.length,12);
     assert.equal(new Set(labels).size,labels.length);
     assert(!labels.some(label=>/^(Learn more|Meer informatie)$/i.test(label)));
   }
   for(const i of [0,2,1]){
     const b=one('[data-case="'+i+'"]');
     b.click();
     assert.equal(one('[data-panel]:not([hidden])').dataset.panel,String(i));
     assert.equal(one('[data-case][aria-pressed=true]'),b);
   }
   demos++;
 }
 if(!slug || slug==='costs'){
   const set=(key,v)=>{
     const input=one('.rx-roi input[name='+key+']');
     input.value=v;
     input.dispatchEvent(new dom.window.Event('input',{bubbles:true}));
   };
   const check=(count,net)=>{
     assert.deepEqual([...d.querySelectorAll('.rx-roi output')].map(el=>el.textContent),[count,net]);
     const summary=one('[data-explanation]');
     assert.equal(summary.hidden,count==='—');
     if(!summary.hidden)assert(summary.textContent.includes(count));
   };
   check('13','€701');
   const error=one('.rx-roi [role=status]');
   const hint=(en,nl)=>{
     assert(!error.hidden);
     assert(error.textContent.endsWith(lang==='nl'?nl:en),error.textContent);
   };
   set('margin',0);check('—','—');
   hint('Enter a number from 0.01 to 100.','Vul een getal in van 0,01 tot en met 100.');
   set('margin',3.141);
   hint('Use at most two decimal places.','Gebruik maximaal twee decimalen.');
   set('margin',25);set('costs',1);check('20','€250');
   set('orders',20);check('20','€0');
   set('orders',0);check('20','−€500');
   set('orders',1.5);check('—','—');
   hint('Enter a whole number.','Vul een heel getal in.');
   set('orders',30);set('costs','');check('—','—');
   hint('Fill in this field.','Vul dit veld in.');
   assert(one('[data-return]').hidden);
   set('costs',0);set('order',0);check('—','—');
   set('order',100);set('margin',101);check('—','—');
   set('margin',40);check('13','€701');
   assert(error.hidden && !error.textContent);
   assert.match(one('[data-return]').textContent,/140[.,]48%/);
   calculators++;
 }
 dom.window.close();
}
assert.deepEqual([services,demos,calculators],[6,4,4]);
console.log('PASS',urls.length,'unique pages, canonical and reciprocal language links, metadata and headings,',services,'service schemas,',demos,'demos,',calculators,'calculators');
