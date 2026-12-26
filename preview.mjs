// Exercise the packaged Worker, including its response headers, on loopback.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';

const folder=path.resolve(process.argv[2]);
const worker=(await import(pathToFileURL(path.join(folder,'worker.mjs')))).default;
const routes=JSON.parse(fs.readFileSync(path.join(folder,'routes.json')));
// Check the upload directory itself, including files that no request can reach.
const assetDir=path.join(folder,'public');
assert(fs.lstatSync(assetDir).isDirectory(),'Expected a regular public folder');
const files=new Set();
for(const entry of fs.readdirSync(assetDir,{recursive:true,withFileTypes:true})){
  if(entry.isDirectory())continue;
  assert(entry.isFile(),'Links and special files cannot be public assets');
  files.add('/'+path.relative(assetDir,path.join(entry.parentPath,entry.name)).split(path.sep).join('/'));
}
assert.deepEqual(files,new Set(Object.values(routes)),'Public files differ from the route inventory');

const types={html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',woff2:'font/woff2',ttf:'font/ttf',webp:'image/webp',svg:'image/svg+xml',xml:'application/xml',txt:'text/plain'};
const env={ASSETS:{fetch:async r=>{
  const file=new URL(r.url).pathname;
  assert(Object.values(routes).includes(file));
  return new Response(fs.readFileSync(path.join(folder,'public',file)),{headers:{'Content-Type':types[file.split('.').pop()]}});
}}};
const origin='https://flowtus.net';
const get=(p,method='GET',host=origin)=>worker.fetch(new Request(host+p,{method}),env);
for(const p of Object.keys(routes)){
  const r=await get(p);
  assert.equal(r.status,200,p);
  assert.equal(r.headers.has('X-Robots-Tag'),p.startsWith('/samples/')||p.endsWith('/privacy')||p.endsWith('/crm'),p);
  assert((await r.arrayBuffer()).byteLength>0);
}
for(const p of ['/en/brief','/nl/start','/intake','/audit','/account','/delivery','/studio.sqlite','/routes.json','/en/workspace']){
  assert.equal((await get(p)).status,404);
  assert.equal((await get(p,'POST')).status,405);
}
const sitemap = await (await get('/sitemap.xml')).text();
const pages = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]));
assert.equal(pages.length,48);
const canonical = new Set(pages.map(page=>page.href));
assert.equal(canonical.size,pages.length);
let redirects = 0;
for(const page of pages){
  assert.equal(page.origin,origin);
  const p=page.pathname;
  const response=await get(p);
  assert.equal(response.status,200,p);
  assert.equal(response.headers.has('X-Robots-Tag'),false,p);
  const paths=p.endsWith('/') ? [p,p.slice(0,-1),p+'index.html'] : [p,p+'/',p+'.html'];
  if(p==='/nl/')paths.push('/');
  for(const host of [origin,'http://flowtus.net','http://www.flowtus.net','https://www.flowtus.net']){
    for(const alias of paths){
      if(host===origin && alias===p)continue;
      const search='?utm_source=referral&label=ab%20cd';
      const r=await get(alias+search,'HEAD',host);
      assert.equal(r.status,301,host+alias);
      assert.equal(r.headers.get('location'),page.href+search);
      redirects++;
    }
  }
}
assert.equal((await get('/en/missing/')).status,404);
assert.equal((await get('/nl/services/','POST')).status,405);
assert.equal((await get('/en','GET','https://test.invalid')).headers.get('location'),'https://test.invalid/en/');
console.log('PASS',redirects,'canonical redirects across',pages.length,'sitemap pages');
assert.equal((await get('/en/','HEAD','https://test.invalid')).headers.get('X-Robots-Tag'),'noindex');
console.log('PASS',Object.keys(routes).length,'assets, exclusions, no writes, redirects and preview indexing protection');
// A preview must remain usable while ownership details are pending.
const pending=fs.existsSync(path.join(folder,'NOTICE-REVIEW.txt'));
if(pending)console.warn('HOLD · Business identity pending. Local preview only.');
if(process.argv[3]==='--check-notice'){
  assert(!pending,'Rebuild with the confirmed business details first');
  assert(process.argv[4],'Provide the approved private notice settings file');
  const {controller,kvk}=JSON.parse(fs.readFileSync(process.argv[4],'utf8'));
  assert(typeof controller==='string'&&controller.trim().length>1&&typeof kvk==='string'&&/^\d{8}$/.test(kvk),'Incomplete notice settings');
  const {JSDOM}=await import('jsdom');
  for(const lang of ['nl','en']){
    const page=new JSDOM(await (await get('/'+lang+'/privacy')).text());
    const intro=page.window.document.querySelector('.privacy-page .lead');
    const paragraphs=Array.from(intro.querySelectorAll('p'),p=>p.textContent);
    assert(paragraphs.some(text=>text.startsWith(controller+' in Haarlem,')),lang+' controller mismatch');
    assert(paragraphs.includes('KVK '+kvk),lang+' KVK mismatch');
    assert(intro.querySelector('a[href="mailto:info@flowtus.net"]'),lang+' contact address missing');
    page.window.close();
  }
  console.log('PASS both rendered notices match the supplied details. No publication performed.');
}else if(process.argv[3]){
  const port=Number(process.argv[3]);
  const local='http://127.0.0.1:'+port;
  http.createServer(async(req,res)=>{
    if(req.headers.host!=='127.0.0.1:'+port||!req.url.startsWith('/'))return res.writeHead(400).end();
    const response=await get(req.url,req.method,local);
    res.writeHead(response.status,Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
  }).listen(port,'127.0.0.1',()=>console.log(local));
}
