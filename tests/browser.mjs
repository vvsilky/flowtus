import {chromium} from 'playwright';
import fs from 'node:fs';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import assert from 'node:assert/strict';
import {gzipSync} from 'node:zlib';
import routes from '../src/routes.json' with {type:'json'};

const port = 19864;
const base = 'http://127.0.0.1:'+port;
const server = spawn(process.execPath,['preview.mjs','dist',port],{stdio:['ignore','pipe','inherit']});
const ready=once(server,'exit').then(()=>{throw Error('preview stopped')});
let browser;
const errors = [];
const captures=process.env.CAPTURES;
async function pageFor(width) {
  const page=await browser.newPage({viewport:{width,height:width<600?844:940},
    isMobile:width<600,hasTouch:width<600,reducedMotion:width===390?'no-preference':'reduce'});
  page.setDefaultTimeout(5000);
  page.on('pageerror',err=>errors.push([page.url(),err.message]));
  page.on('console',msg=>{if(msg.type()==='error')errors.push([page.url(),msg.text().slice(0,160)])});
  page.on('response',r=>{if(r.status()>=400)errors.push([page.url(),r.status(),r.url()])});
  await page.route('**/*',r=>{
    const url=new URL(r.request().url());
    if(url.origin===base && r.request().method()==='GET')return r.continue();
    if(url.origin==='https://cal.com' && r.request().isNavigationRequest())
      return r.fulfill({contentType:'text/html',body:'Offline calendar fixture'});
    errors.push(['unexpected request',url.hostname,url.pathname]);return r.abort();
  });
  return page;
}

const documents=Object.keys(routes).filter(k=>routes[k].endsWith('.html'));
const widths=[320,360,390,768,851,961,1120,1440];
const budgets={};
async function layouts(width) {
  const p=await pageFor(width);
  for(const path of documents){
    const files=new Set();
    function collect(r){files.add(new URL(r.url()).pathname)}
    p.on('response',collect);
    await p.goto(base+path);
    await p.evaluate(()=>document.fonts.ready);
    if(/^\/(nl|en)\/$/.test(path)){
      const sizes={js:0,css:0,images:0,fonts:0,total:0};
      for(const file of files) {
        const data=fs.readFileSync('dist/public'+routes[file]);
        const bytes=/\.(js|css|html|svg)$/.test(routes[file])?gzipSync(data).length:data.length;
        sizes.total+=bytes;
        if(file.endsWith('.js'))sizes.js+=bytes;
        if(file.endsWith('.css'))sizes.css+=bytes;
        if(/\.(webp|svg)$/.test(file))sizes.images+=bytes;
        if(/\.(woff2|ttf)$/.test(file))sizes.fonts+=bytes;
      }
      for(const [type,max] of Object.entries({js:100,css:100,images:700,fonts:100,total:1024})){
        budgets[type]=Math.max(budgets[type]||0,Math.ceil(sizes[type]/1024));
        if(sizes[type]>max*1024)errors.push([width,path,type,sizes[type]]);
      }
    }
    p.off('response',collect);
    const issues=await p.evaluate(async()=>{
      const issues=[];
      const w=document.documentElement.clientWidth;
      if(document.documentElement.scrollWidth>w+1)issues.push('horizontal overflow');
      await Promise.all([...document.images].map(async img=>{
        img.loading='eager';
        try{await img.decode()}catch{if(!img.naturalWidth)issues.push(img.getAttribute('src'))}
      }));
      const rect=e=>e.getBoundingClientRect();
      const items=[...document.querySelectorAll('header.mast>.wrap>:is(a,nav,div)')].map(rect).filter(r=>r.width&&r.height);
      if(items.some((r,i)=>items.slice(i+1).some(b=>Math.min(r.right,b.right)>Math.max(r.left,b.left)+1&&Math.min(r.bottom,b.bottom)>Math.max(r.top,b.top)+1)))issues.push('overlap');
      for(const e of document.querySelectorAll('h1,h2,h3,p,a,button,label,input,select,summary,dd,dt,output')){
        const r=rect(e);
        if(!r.width||!r.height||e.closest('#crm-preview,nav,[inert],[aria-hidden=true],.location-gallery,.skip-main,.visually-hidden')||!e.checkVisibility({visibilityProperty:true,opacityProperty:true}))continue;
        if(r.right>w+2||r.left< -2){
          let parent=e.parentElement;
          while(parent&&parent!==document.body&&!['auto','scroll','hidden','clip'].includes(getComputedStyle(parent).overflowX))parent=parent.parentElement;
          if(!parent||parent===document.body)issues.push([e.tagName,e.className,e.textContent.trim().slice(0,26),r.left,r.right]);
        }
      }
      return issues;
    });
    if(issues.length)errors.push([width,path,issues.slice(0,3)]);
    if(captures && (width===390||width===1440||width===768&&['/en/','/nl/connect'].includes(path))) {
      await p.screenshot({path:captures+'/'+width+path.replaceAll('/','-')+'.jpg',type:'jpeg',quality:68,fullPage:true,animations:'disabled'});
    }
  }
  console.log(width,documents.length,'pages checked');await p.close();
}

async function journeys(lang,width) {
  const p=await pageFor(width),root=base+'/'+lang+'/';
  const settle=()=>p.evaluate(async()=>{await document.activeViewTransition?.finished});
  const go=async slug=>{await settle();await p.goto(root+slug);await settle()};
  const el=s=>p.locator(s).first();
  const click=async s=>el(s).click();
  await go('');
  if(await el('.toggle').isVisible()){
    await click('.toggle');assert.equal(await el('.toggle').getAttribute('aria-expanded'),'true');
    await p.keyboard.press('Escape');
    assert.equal(await el('.toggle').getAttribute('aria-expanded'),'false');
    await click('.toggle');await click('nav a[href$="/work"]');await p.waitForURL(root+'work*');await settle();await p.goBack();await settle();
  } else {
    await click('header a[hreflang="'+(lang==='nl'?'en':'nl')+'"]');
    await p.waitForURL(base+(lang==='nl'?'/en/':'/nl/')+'*');await settle();await p.goBack();await settle();
  }
  // The covers are light previews. The selected demo loads on demand.
  assert(!p.frames().some(f=>f.url().includes('/samples/')));
  await click('#work .next');
  assert.equal(await el('.project-copy:not([hidden]) h3').textContent(),'Veloc');
  await el('#work .next').press('ArrowLeft');
  assert.equal(await el('.screen[data-rank="0"]').getAttribute('data-site'),'lardo');
  await click('#work .tap-open');
  await p.frameLocator('#work .lardo iframe').locator('.full-menu').first().waitFor();
  assert.equal(await el('#work .viewer').getAttribute('aria-modal'),'true');
  await p.keyboard.press('Escape');
  assert(await el('#work .tap-open').evaluate(e=>e===document.activeElement));
  if(width>760){
    await click('#work .phone-open');
    assert(await el('.viewer.large.phone').isVisible());
    await click('#work .exit');
  }
  await click('.pitch .outline');
  for(const i of [0,2,1]){
    await click('[data-case="'+i+'"]');
    assert(await el('[data-panel="'+i+'"]').isVisible());
  }
  await el('.report summary').press('Enter');
  assert(await el('.report dl').isVisible());
  await el('[name=margin]').fill('0');assert.equal(await el('.rx-result output').textContent(),'—');
  await el('[name=margin]').fill('40');assert.equal(await el('.rx-result output').textContent(),'13');
  await click('.pitch .primary');await p.waitForURL(root+'contact*');await settle();
  await el('.choose-call').press('Enter');await el('dialog[open]').waitFor();
  if(width<760){
    assert(await el('.call-mobile .rx-mail').isVisible());
    assert.equal(await p.locator('.call-booker iframe').count(),0);
  }else{
    await click('.call-help summary');assert(await el('.call-help .rx-mail').isVisible());
    await click('.call-refresh');
  }
  await p.keyboard.press('Escape');await el('dialog[open]').waitFor({state:'detached'});
  await p.waitForFunction(()=>document.activeElement.matches('.choose-call'));
  await go('connect');
  if(await p.locator('#pilot').count()){
    await click('#pilot a');await click('.call-notes summary');
    assert.match(await el('.call-notes p').textContent(),/30/);
    await click('.call-close');
  }
  await go('guide');await el('.call-checklist input').check();
  assert.equal(await el('.call-checklist progress').getAttribute('value'),'1');
  await go('installers');await click('#simulate');await click('#reassign');await click('#quote');
  await el('#outcome').selectOption('decline');assert(await el('#reassign').isDisabled());await click('#reset');
  await go('crm');await el('#crm-preview button').waitFor({state:'attached'});
  if(width>960) {
    await p.locator('#crm-preview').getByText('Workflows',{exact:true}).first().click();
    await el('#crm-preview').getByText(/workflow canvas|Vrij procesontwerp/i).first().waitFor();
  }
  for(const demo of ['apex','lardo','veloc','nora']){
    await go('work?site='+demo+'&view=demo');
    const frame=p.frameLocator('.'+demo+' iframe');
    const choose=s=>frame.locator(s).first().click();
    if(demo==='apex')await choose('input[name=repair]:not(:checked)');
    if(demo==='lardo'){await choose('.full-menu');await choose('input[name=guests][value="3"]')}
    if(demo==='veloc')await choose('.choose');
    if(demo==='nora'){await choose('input[name=item][value="1"]');await choose('input[name=extra][value="1"]');await choose('.forward')}
    await choose('.submit');await choose('#edit');await choose('.submit');await choose('#confirm');await choose('#restart');
  }
  await p.close();console.log('PASS journeys',lang,width);
}
try {
  await Promise.race([ready,new Promise(resolve=>server.stdout.on('data',d=>{if(d.toString().includes(base))resolve()}))]);
  browser=await chromium.launch(process.env.CHROME ? {channel:'chrome'} : {});
  console.log('Chromium',browser.version());
  if(!process.env.JOURNEYS_ONLY)for(let i=0;i<widths.length;i+=2)await Promise.all(widths.slice(i,i+2).map(layouts));
  console.log('Home maxima, gzip KiB',budgets,'issues',errors.length,errors.slice(0,8));
  for (const width of [390,1440])for (const lang of ['en','nl'])await journeys(lang,width);
  assert.deepEqual(errors,[]);
} finally {
  if(errors.length)console.error(JSON.stringify(errors.slice(0,12)));
  await browser?.close();
  server.kill();
}
