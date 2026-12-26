import fs from 'node:fs';
import {createHash} from 'node:crypto';
import documentFor from './dom.cjs';
import assert from 'node:assert/strict';
import worker from '../dist/worker.mjs';
import routes from '../dist/routes.json' with {type:'json'};

const read=path=>fs.readFileSync(path,'utf8');
const site=path=>read('dist/public'+routes[path]);
const review=fs.existsSync('.local/review.json')?JSON.parse(read('.local/review.json')):{};
const env={ASSETS:{fetch:async()=>new Response('asset')}};
const sitemap=[...site('/sitemap.xml').matchAll(/<loc>https:\/\/flowtus.net([^<]+)/g)].map(m=>m[1]);
const graph=new Map();
const pages=Object.keys(routes).filter(r=>routes[r].endsWith('.html'));
assert.equal(pages.length,60);
assert.equal(sitemap.length,48);
assert.equal(Object.keys(routes).length,220);
assert(fs.existsSync('dist/NOTICE-REVIEW.txt'));
for(const [path,file] of Object.entries(routes)){
  assert.match(file,/^\/(?:pages\/[a-z-]+\.(?:js|css)|art\/[a-z0-9-]+\.(?:webp|ttf|svg)|samples\/(?:nl|en)\/(?:nora|apex|lardo|veloc)\.html|(?:nl|en)\/[a-z-]+\.html|[a-z-]+\.(?:css|js|woff2|svg)|robots\.txt|sitemap\.xml|geist-license\.txt)$/);
  const preview=await worker.fetch(new Request('https://review.invalid'+path),env);
  assert.equal(preview.headers.get('x-robots-tag'),'noindex',path);
  if(file.endsWith('.html')&&!path.startsWith('/samples/')){
    const rule=site(path).match(/<style>([^<]+)<\/style>/)?.[1];
    assert(rule?.includes('@view-transition'),path);
    const digest=createHash('sha256').update(rule).digest('base64');
    assert(preview.headers.get('content-security-policy').includes("'sha256-"+digest+"'"),path);
  }
  if(file.endsWith('.ttf'))assert.equal(preview.headers.get('access-control-allow-origin'),'*');
  if(!/\.(webp|woff2|ttf)$/.test(file))
    assert.doesNotMatch(site(path),/\/Users\/|file:\/\/|BEGIN PRIVATE KEY|sk_live_|ghp_|\/\.env\b/,path);
  if(file.endsWith('.css'))for(const [,asset] of site(path).matchAll(/url\(['"]?(\/[^'")]+)['"]?\)/g))assert(routes[asset],asset);
}
for(const path of pages){
  const html=site(path);
  assert.doesNotMatch(html,/\{\{\w+\}\}/,path);
  const dom=documentFor(html,{url:'https://flowtus.net'+path});
  const d=dom.window.document,$=s=>d.querySelector(s),all=s=>[...d.querySelectorAll(s)];
  graph.set(path,[...d.links].filter(a=>a.origin==='https://flowtus.net').map(a=>a.pathname));
  for(const node of all('img[src],iframe[src],script[src],link[rel=stylesheet],link[rel=preload],link[rel=icon]')){
    const url=new URL(node.src||node.href);
    assert(url.origin==='https://flowtus.net' && routes[url.pathname],path+' '+url.href);
  }
  for(const iframe of all('iframe'))assert.equal(iframe.getAttribute('sandbox'),'allow-scripts allow-forms');
  const [,lang,slug]=path.split('/');
  const indexed=lang!=='samples'&&!['crm','privacy'].includes(slug);
  assert.equal(sitemap.includes(path),indexed,path);
  if(lang!=='samples'){
    assert.equal($('link[rel=canonical]').href,'https://flowtus.net'+path);
    for(const l of ['nl','en'])assert.equal($('link[hreflang='+l+']').href,'https://flowtus.net/'+l+'/'+slug);
    assert($('a[href="mailto:info@flowtus.net"]'),path);
  }
  if(['lardo','veloc','nora','apex'].includes(slug))assert.match($('.disclaimer').textContent,/fict/i);
  if(slug==='products')assert.match($('#dearly').textContent,/own product|eigen product/i);
  if(slug==='crm')assert.match($('.crm-lead').textContent,/fict/i);
  if(!slug || slug==='connect'){
    assert.equal(all('.report dl div').length,7);
    assert.match($('.report').textContent,/€701/);
    assert($('.report blockquote'));
    assert.equal(Boolean($('#pilot,.pilot-link')),!!review.pilot);
    if(review.pilot){
      const pilot=$('#pilot,.pilot-link');
      assert.match(pilot.textContent,/30/);
      assert(pilot.textContent.includes('€'+review.pilot.fee));
      assert.match(pilot.textContent,/zonder automatische verlenging|geen automatische verlenging|no automatic renewal/i);
      if(slug){
        assert(pilot.textContent.includes(Math.ceil(review.pilot.fee/40)+' extra'));
        assert(pilot.querySelector('[data-call-notes]').dataset.callNotes.includes('€'+review.pilot.fee));
        assert.match(pilot.textContent,/uitdrukkelijke akkoord|explicit agreement/);
      }
    }
  }
  if((!slug||slug==='about') && review.name)assert(d.body.textContent.includes(review.name));
  dom.window.close();
}
for(const lang of ['nl','en']){
  const seen=new Set(['/'+lang+'/']);
  for(let i=0;i<2;i++)for(const p of [...seen])for(const next of graph.get(p)||[])seen.add(next);
  assert.deepEqual(sitemap.filter(p=>p.startsWith('/'+lang+'/')&&!seen.has(p)),[]);
}
console.log('PASS route allowlist, preview headers, asset references, reachability, evidence and offer settings');
