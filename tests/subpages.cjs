const assert=require('node:assert/strict');
const fs=require('node:fs');
const documentFor=require('./dom.cjs');
const dir=process.argv[2],routes=JSON.parse(fs.readFileSync(dir+'/routes.json'));
const read=name=>fs.readFileSync(dir+'/public'+name,'utf8');
let pages=0,samples=0;
for(const [url,file] of Object.entries(routes)){
 if(!file.endsWith('.html'))continue;
 pages++;
 const dom=documentFor(read(file),{url:'https://flowtus.net'+url,runScripts:'outside-only'});
 const win=dom.window,d=win.document,$=sel=>d.querySelector(sel);
 const ids=[...d.querySelectorAll('[id]')].map(e=>e.id);
 assert.equal(ids.length,new Set(ids).size,url+' duplicate ID');
 for(const attr of ['aria-controls','aria-labelledby','aria-describedby','for']){
   for(const el of d.querySelectorAll('['+attr+']')){
     for(const id of el.getAttribute(attr).trim().split(/\s+/))assert(ids.includes(id),url+' '+attr+' '+id);
   }
 }
 assert(!$('img:not([alt]),iframe:not([title])'),url);
 for(const el of d.querySelectorAll('input:not([type=hidden]),select,textarea')){
   assert(el.labels?.length||el.hasAttribute('aria-label')||el.hasAttribute('aria-labelledby'),url+' unnamed control');
 }
 for(const a of d.links){
   if(a.origin!=='https://flowtus.net')continue;
   if(a.pathname===url && a.hash)assert(ids.includes(a.hash.slice(1)),url+' '+a.hash);
   if(new URL(a.href).searchParams.get('view')==='demo'){
     const key=new URL(a.href).searchParams.get('site');
     assert(routes['/samples/'+d.documentElement.lang+'/'+key+'.html'],url+' '+key);
   }
 }
 if(!url.startsWith('/samples/')){
   const [,lang,slug]=url.split('/');
   assert.equal(lang,d.documentElement.lang);
   assert($('a[hreflang="'+lang+'"][aria-current=page]'),url);
   assert(!$('main a[href="'+url+'"]'),url+' self link');
   assert(!/See Connect|Bekijk Connect|Connect service|Connect-dienst/.test($('main').textContent),url);
   if(slug==='faq')assert.equal(d.querySelectorAll('.ft-faq details').length,8);
   if(slug==='installers')assert($('main a[href="/'+lang+'/intake"]'));
   if(slug==='services'||slug==='costs')assert($('.ft-heading + .ft-first-choice'));
   if(['lardo','veloc','nora','apex'].includes(slug)){
     assert.equal(d.querySelectorAll('.ft-case-notes h2').length,2);
     assert([...d.links].some(a=>a.getAttribute("href")==="/"+lang+"/work?site="+slug+"&view=demo"),url);
   }
 }else{
   samples++;
   assert.equal($('meta[name=robots]').content,'noindex');
   const errors=[];
   win.addEventListener('error',event=>errors.push(event.message));
   win.HTMLElement.prototype.scrollIntoView=()=>{};
   win.eval(read('/sample.js'));
   const click=sel=>{assert($(sel),url+' '+sel);$(sel).click()};
   const kind=d.body.className, initialOutput=$('output[aria-live]').textContent;
   if(kind==='apex'){
     click('input[name=repair]:not(:checked)');
     assert($('.estimate').textContent.includes('134'));
   }
   if(kind==='nora'){
     click('input[name=item][value="1"]');click('input[name=extra][value="1"]');
     click('.forward');
     assert($('.estimate').textContent.includes('113'));
   }
   if(kind==='lardo'){
     click('.full-menu');click('input[name=guests][value="3"]');
     assert($('.estimate').textContent.includes('168'));
   }
   if(kind==='veloc')click('.choose');
   assert.equal($('.submit').disabled,false,url);
   click('.submit');
   assert.equal($('.review').hidden,false,url);
   click('#edit');
   assert.equal($('form').hidden,false,url);
   click('.submit');click('#confirm');
   assert.equal($('#restart').hidden,false,url);
   assert.match($('output[aria-live]').textContent,/DEMO COMPLETE|DEMO AFGEROND/);
   click('#restart');
   assert.equal($('.review').hidden,true,url);
   assert.equal($('output[aria-live]').textContent,initialOutput);
   assert.deepEqual(errors,[],url);
 }
 win.close();
}
assert.deepEqual([pages,samples],[60,8]);
console.log('PASS 60 documents, IDs and form labels, 8 simulated selection, review, edit, confirmation and reset flows');
