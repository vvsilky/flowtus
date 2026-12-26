import { ripples } from './src/studio/receipt.mjs';
import {shared,pageScript} from './src/studio/compile.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import catalogue from './src/catalogue.json' with {type:'json'};
import routes from './src/routes.json' with {type:'json'};

const read = path => fs.readFileSync(path,'utf8');
const review = fs.existsSync('.local/review.json') ? JSON.parse(read('.local/review.json')) : {};
const {launch, growth, automation} = catalogue;
const fee = growth.monthly;
const pilot = review.pilot;
for (const n of [fee, launch.monthly, launch.setup, automation.from, ...(pilot ? [pilot.fee,pilot.limit] : [])])
  assert(Number.isSafeInteger(n) && n > 0);
function plain(value) {
  assert(typeof value === 'string' && !/[<>{}]/.test(value));
  return value.replaceAll('&','&amp;');
}

function render(file, lang) {
  const nl = lang === 'nl';
  const euro = n => '€'+n.toLocaleString(nl?'nl-NL':'en-GB');
  const partial = key => read('src/components/'+key+'.'+lang+'.html').trim();
  const home=file.endsWith('/index.html');
  const values = {
    orderClock:home ? read('src/components/order-clock.svg') : '',
    receiptHead:home ? '<div class="receipt-head">Customer Growth<img src="/mark.svg" alt="" width="31" height="34"></div>'+ripples() : '',
    lang, level:home?'h3':'h2',
    terms:catalogue.terms[lang], setup:euro(launch.setup), care:euro(launch.monthly),
    growth:euro(fee), automation:euro(automation.from), fee,
    growthRate:fee, launchTwo:euro(launch.setup+24*launch.monthly), growthTwo:euro(24*fee),
    setupRate:launch.setup, careRate:launch.monthly, projectRate:automation.from,
    launchYear:euro(launch.setup+12*launch.monthly), growthYear:euro(12*fee),
    threshold:Math.ceil(fee/40), net:euro(30*40-fee), roi:Math.round((1200-fee)*100/fee),
    founder:review.name ? (nl?'Ik ben ':'I’m ')+plain(review.name) : (nl?'De oprichter van Flowtus':'The founder of Flowtus'),
    signature:review.name ? plain(review.name.split(' ')[0]) : 'Flowtus',
    founderLabel:review.name ? plain(review.name) : (nl?'De oprichter':'The founder'),
    by:(review.name ? plain(review.name)+(nl?' · oprichter':' · founder') : (nl?'Direct met de oprichter':'Work directly with the founder'))+' · Haarlem',
    experience:plain(review.experience?.[lang] ?? (nl
      ? 'Ik heb gewerkt aan e-mailcampagnes, CRM-implementaties en koppelingen tussen bedrijfssystemen.'
      : 'My background includes running email campaigns, implementing CRM software and connecting business systems.')),
    pilot:pilot ? partial('pilot') : '', pilotLink:pilot ? partial('pilotLink') : '',
    pilotPrice:pilot && euro(pilot.fee), limit:pilot?.limit, pilotOrders:pilot && Math.ceil(pilot.fee/40)
  };
  function expand(html) {
    return html.replace(/{{(\w+)}}/g, (_,key) => Object.hasOwn(values,key)
      ? String(values[key]) : expand(partial(key)));
  }
  for(const key of ['pilot','pilotLink']) values[key]=expand(values[key]);
  let html=expand(read('src/pages'+file));
  if(file.endsWith('/connect.html')){
    html=html
      .replace('href="/'+lang+'/connect">'+(nl?'Zo gebruik ik je CRM':'How I use your CRM'),
        'href="/'+lang+'/products">'+(nl?'Bekijk de Flowtus CRM-demo':'Try the Flowtus CRM demo'))
      .replace('href="/'+lang+'/connect">'+(nl?'Meer over Customer Growth':'More about Customer Growth'),
        'href="/'+lang+'/contact">'+(nl?'Plan je gratis groeiscan':'Book a free growth review'));
  }
  // Opt in before Chrome reveals the document, even on a cold stylesheet load.
  return html.replace('<head>', '<head><style>@media(prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}</style>');
}

// Write only inventoried files. No directory copy from a working tree.
fs.rmSync('dist',{recursive:true,force:true});
fs.mkdirSync('dist/public',{recursive:true});
for (const key of ['worker.mjs','routes.json','NOTICE-REVIEW.txt']) fs.copyFileSync('src/'+key,'dist/'+key);
for (const file of Object.values(routes)) {
  assert(/^\/[a-z0-9_./-]+$/.test(file) && !file.includes('..'));
  const dest='dist/public'+file;
  fs.mkdirSync(dest.slice(0,dest.lastIndexOf('/')),{recursive:true});
  if(/^\/(nl|en)\//.test(file)) {
    fs.writeFileSync(dest,render(file,file.split('/')[1]));
  } else if (file==='/site.js') {
    fs.writeFileSync(dest,shared());
  } else if (file.startsWith('/pages/') && file.endsWith('.js')) {
    fs.writeFileSync(dest,pageScript(file.slice(7,-3)));
  } else {
    const source='src/assets'+file;
    assert(fs.lstatSync(source).isFile());
    fs.copyFileSync(source,dest);
  }
}
for (const [file,parts] of Object.entries({
  'site.js':['growth.js'],
  'site.css':['offers.css','review.css','home.css'],
  'pages/index.css':['orders.css'],
  'pages/products.css':['studio/gift.css'],
})) for (const part of parts) fs.appendFileSync('dist/public/'+file,'\n'+read('src/'+part));
console.log('Review only ·', Object.keys(routes).length, 'routes · introductory offer',pilot?'on':'off');
