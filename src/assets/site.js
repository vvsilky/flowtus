// These controls enhance the server-rendered pages, including the offline edition.
// Curved strands split at the same €2,000 threshold used by the quote rule.
function decisionPaths(t) {
  function route(high) {
    const sign=high?1:-1;
    const strand=i=>{
      const y=135+sign*80;
      return 'M0 '+(135+i*4)+' C80 '+(135+i*7)+' 125 '+(135-i*8)+' 232 135 S374 '+(y+i*4)+' 518 '+y;
    };
    return `<g class="path-${high?'deposit':'review'}">
       ${Array.from({length:29},(_,i)=>`<path d="${strand(i-14)}" stroke="url(#wire)" stroke-width=".92"/>`).join('')}
       <path class="spark" d="${strand(0)}" pathLength="100" stroke="white" stroke-width="2.7"/>
       <circle cx="518" cy="${135+80*sign}" r="8" fill="#fff3d4"/>
     </g>`;
  }
  return `<div class="decision" aria-hidden="true">
     <svg viewBox="0 0 640 270" fill="none" xmlns="http://www.w3.org/2000/svg">
     <defs>
      <linearGradient id="wire"><stop stop-color="#ab87fc" stop-opacity="0"/><stop offset=".31" stop-color="#aa89ff" stop-opacity=".85"/><stop offset=".52" stop-color="#fff5eb"/><stop offset=".78" stop-color="#b39aff"/><stop offset="1" stop-color="#fbdaaa"/></linearGradient>
      <radialGradient id="iris" cx=".28" cy=".2" r=".95"><stop stop-color="#fff9ee"/><stop offset=".2" stop-color="#d5c7ff" stop-opacity=".9"/><stop offset=".55" stop-color="#846ebb" stop-opacity=".45"/><stop offset=".88" stop-color="#3d2c68" stop-opacity=".6"/><stop offset="1" stop-color="#e8ccff"/></radialGradient>
     </defs>${route(false)}${route(true)}
     <circle cx="232" cy="135" r="44" stroke="#cfbffd" stroke-opacity=".46"/>
     <circle cx="232" cy="135" r="33" fill="url(#iris)" stroke="#fff1d2"/>
     <path class="pointer" d="M226 125l15 10-15 10" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
     </svg>
     <span class="instrument path-review" data-art="crm"></span>
     <span class="instrument path-deposit" data-art="auto"></span>
     <span class="route-label path-review">${t('Controle','Review')}</span>
     <span class="route-label path-deposit">${t('Aanbetaling','Deposit')}</span>
   </div>`;
}

function mountShowroom(nl, offline) {
  const t = (dutch, english) => nl ? dutch : english;
  const euro = n => '€'+n.toLocaleString(nl?'nl-NL':'en-GB');
  const picker = document.querySelector('.service-picker');
  if (picker) {
    const wheel = picker.querySelector('.orbit');
    const links = [...wheel.querySelectorAll('.orbit-link')];
    const panels = picker.querySelectorAll('.orbit-panel');
    const dialog = picker.querySelector('dialog');
    const focus = picker.querySelector('.orbit-focus');
    const nav = picker.querySelector('.orbit-nav');
    let index = 0, turn = 0;
    function select(next) {
      const n = links.length;
      const delta = next-index;
      turn += Math.abs(delta) > n/2 ? delta-Math.sign(delta)*n : delta;
      index = (next+n)%n;
      wheel.style.setProperty('--turn', -turn*360/n+'deg');
      links.forEach((link,i) => {
        if(i===index) link.setAttribute('aria-current','true');
        else link.removeAttribute('aria-current');
        panels[i].hidden = i!==index;
      });
      focus.replaceChildren(links[index].firstElementChild.cloneNode(true));
      focus.setAttribute('aria-label',t('Details voor ','Details for ')+links[index].textContent);
    }
    function open(index) {
      select(index);
      const content = panels[index].querySelector('template').content.cloneNode(true);
      dialog.querySelector('div').replaceChildren(focus.firstElementChild.cloneNode(true), content);
      dialog.showModal();
    }
    if(typeof dialog.showModal==='function') {
      links.forEach((link,i) => {
        link.setAttribute('aria-haspopup','dialog');
        link.addEventListener('click',e=>{
          if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
          e.preventDefault();
          link.focus({preventScroll:true});
          open(i);
        });
      });
      dialog.querySelector('button').onclick=()=>dialog.close();
      dialog.onclick=e=>{ if(e.target===dialog)dialog.close(); };
      nav.hidden = focus.hidden = false;
      nav.firstElementChild.onclick=()=>select(index-1);
      nav.lastElementChild.onclick=()=>select(index+1);
      focus.onclick=()=>open(index);
      wheel.addEventListener('keydown',e=>{
        if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
        e.preventDefault();
        select(index+(e.key==='ArrowRight'?1:-1));
        links[index].focus({preventScroll:true});
      });
      let start;
      wheel.addEventListener('touchstart', e=>{start=e.touches.length===1?e.touches[0]:null;},{passive:true});
      wheel.addEventListener('touchend', e=>{
        if(!start)return;
        const end=e.changedTouches[0], dx=end.clientX-start.clientX;
        if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(end.clientY-start.clientY)*1.5)select(index+(dx<0?1:-1));
        start=null;
      },{passive:true});
      select(0);
    }
  }

function glassLayers(labels, key){
 const depth=labels.length
 const face='M-214 -14 L-25 -108 Q0 -120 25 -108 L214 -14 Q239 0 214 14 L25 108 Q0 120 -25 108 L-214 14 Q-239 0 -214 -14Z'
 const side='M-226 0 Q-226 8 -214 14 L-25 108 Q0 120 25 108 L214 14 Q226 8 226 0 V24 Q226 32 214 38 L25 132 Q0 144 -25 132 L-214 38 Q-226 32 -226 24Z'
 return `<svg class="glass-layers" viewBox="0 0 670 550" aria-hidden="true"><defs>
 <linearGradient id="glass" x1="0" x2=".95" y1=".1" y2=".84"><stop stop-color="#32295d"/><stop offset=".2" stop-color="#c5bafa"/><stop offset=".34" stop-color="#69589f"/><stop offset=".62" stop-color="#493a81"/><stop offset=".85" stop-color="#a991f5"/><stop offset="1" stop-color="#eeeaff"/></linearGradient>
 <linearGradient id="rim"><stop stop-color="#7766c3"/><stop offset=".02" stop-color="white"/><stop offset=".05" stop-color="#7250bc"/><stop offset=".34" stop-color="#382468"/><stop offset=".46" stop-color="#b39dff"/><stop offset=".496" stop-color="#321c5e"/><stop offset=".52" stop-color="#9c7dff"/><stop offset=".59" stop-color="#392575"/><stop offset=".91" stop-color="#775cdc"/><stop offset=".982" stop-color="#f8eeff"/><stop offset="1" stop-color="#694ca8"/></linearGradient>
 <radialGradient id="aura"><stop stop-color="#9165ff" stop-opacity=".85"/><stop offset="1" stop-color="#422885" stop-opacity="0"/></radialGradient>
 <filter id="light" x="-35%" y="-90%" width="170%" height="290%"><feGaussianBlur stdDeviation="10"/></filter>
 </defs><ellipse cx="288" cy="320" rx="310" ry="229" fill="url(#aura)"/>
 ${labels.map((v,k)=>{
 const y=390-k*(231/(depth-1))
 return `<g transform="translate(270 ${y})">
 <path d="${face}" fill="#9d6bfd" filter="url(#light)" transform="translate(0 26)"/>
 <path d="${side}" fill="url(#rim)" stroke="#d6bfff" stroke-width="1.5"/>
 <path d="${face}" fill="url(#glass)" stroke="#eeeaff" stroke-width="2.1"/>
 <path d="${face}" fill="#221952" opacity=".38" stroke="#fff" transform="scale(.96)"/>
 <path d="${face}" fill="none" stroke="#f7edff" opacity=".6" transform="translate(0 21)"/>
 ${k===depth-1?`<g transform="matrix(1.97 1 -2 1 4 -46)" fill="#f3edff"><rect x="14" y="3" width="28" height="14" rx="6"/><rect x="8" y="20" width="14" height="22" rx="6"/><path d="M24 20h8v4q0 8-8 8z"/></g>`:''}
 <circle cx="211" cy="29" r="4" fill="white"/><path d="M211 29h44l18 -18h25" fill="none" stroke="#d1bcff"/><text x="309" y="17" font-size="21" fill="white">${v}</text></g>`
 }).join('')}</svg>`.replace(/(id="|url\(#)(glass|rim|aura|light)/g,'$1ft-'+key+'-$2')
}
function ripples(){
 return `<svg class="guilloche" viewBox="0 0 560 100" preserveAspectRatio="none" aria-hidden="true">${Array.from({length:54},(_,i)=>`<path fill="none" stroke="currentColor" stroke-width=".72" opacity=".47" d="M-20 ${i*2} C120 ${150-i*3} 210 ${-105+4*i} 340 ${54+i*.64} S500 ${60-i*2} 600 ${20+1.6*i}"/>`).join('')}</svg>`
}
  const layers = {
    minimum: ['Website','Contact'],
    business: ['Website',t('Offerte','Quote'),'CRM',t('Opvolging','Follow-up')],
    complete: [t('Huisstijl','Identity'),'Website','CRM',t('Processen','Workflows'),'Training'],
    launch: ['Website','Intake','Hosting'],
    grow: ['Website','Intake','CRM',t('Opvolging','Follow-up')],
    scale: ['CRM',t('Proces','Workflow'),t('Rapport','Report'),t('Herstel','Recovery')],
    enterprise: [t('Analyse','Review'),t('Systemen','Systems'),'Pilot',t('Planning','Roadmap')]
  };
  for (const panel of document.querySelectorAll('.bundle-panel[data-bundle]')) {
    const key=panel.dataset.bundle;
    if (Object.hasOwn(layers,key)) panel.insertAdjacentHTML('beforeend',glassLayers(layers[key],key));
  }

  const estimate=document.querySelector('.estimate-tool');
  if (estimate) {
    const card=estimate.querySelector('.glass-estimate');
    const care=estimate.querySelector('[role=switch]');
    const rows=card.querySelectorAll('dd');
    const save=card.querySelector('.save-cost');
    const period=estimate.querySelector('.receipt-term');
    const choice=()=>estimate.querySelector('[name=site-choice]:checked');
    card.querySelector('.receipt-wave').innerHTML=ripples();
    function applyPackage(){
      const jump=offline?location.hash.split('#')[2]:location.hash.slice(1);
      const plan=[...estimate.querySelectorAll('[name=site-choice]')].find(input=>input.value.toLowerCase()===jump);
      if(plan){plan.checked=true;care.checked=false;render()}
    }
    function render(){
      const selected=choice().dataset;
      const months=Number(period.querySelector(':checked').value);
      const setup=Number(selected.fee);
      const included=Number(selected.monthly);
      care.closest('label').hidden=!!included;
      const monthly=included||(care.checked?Number(care.dataset.fee):0);
      const label=months+t(' maanden',' months');
      const total=euro(setup+months*monthly);
      const description=selected.name+(!included&&care.checked?t(' met onderhoud',' with care'):'');
      rows[0].textContent=euro(setup);
      rows[1].previousElementSibling.textContent=months+' × '+euro(monthly);
      rows[1].textContent=euro(months*monthly);
      card.querySelector('.total-label').textContent=t('Totaal voor ','Total over ')+label;
      card.querySelector('output').textContent=total;
      card.querySelector('p').textContent=monthly ? euro(monthly)+t(' per maand daarna',' per month thereafter'):
        t('Geen maandelijkse kosten bij Flowtus','No monthly fee from Flowtus');
      const summary=description+' · '+total+' / '+label+t(' excl. btw',' excl. VAT');
      const text=['Flowtus',summary,t('Eenmalig ','Setup ')+euro(setup),months+' × '+euro(monthly),card.querySelector('p').textContent,
        t('Indicatie. Domein en extra licenties zijn apart.','Estimate only. Domain and extra licences excluded.')].join('\n');
      save.href='data:text/plain;charset=utf-8,'+encodeURIComponent(text);
      card.querySelector('button').onclick=()=>{
        const project=document.getElementById('project');
        if(project)project.dispatchEvent(new CustomEvent('startbrief',{detail:{interest:'website',text:summary}}));
        else {
          const path='/'+document.documentElement.lang+'/brief?plan='+choice().value+(!included&&care.checked?'&extra=care':'');
          location.href=(offline?'#':'')+path;
        }
      };
    }
    estimate.addEventListener('change',render);
    if(!offline){
      window.addEventListener('pageshow',render);
      window.addEventListener('hashchange',applyPackage);
    }
    applyPackage();
    render();
    estimate.hidden=false;
  }

  const demo=document.querySelector('.cloud-demo .record');
  if(demo){
    const picker=demo.querySelector('.quote-picker');
    const tool=document.createElement('div');
    tool.className='quote-rule';
    tool.innerHTML=`<label for="trial-quote">${t('Proefbedrag excl. btw','Test amount excluding VAT')} <output for="trial-quote"></output></label>
      <input id="trial-quote" type="range" min="0" max="10000" step="10">
      <div class="rule-answer" aria-live="polite">${decisionPaths(t)}
      <div><small></small><h2></h2><p></p></div></div>`;
    picker.after(tool);
    const slider=tool.querySelector('input');
    const showRule=()=>{
      const amount=Number(slider.value), high=amount>=2000;
      tool.querySelector('output').textContent=euro(amount);
      slider.setAttribute('aria-valuetext',euro(amount));
      const decision=tool.querySelector('.decision');
      decision.classList.toggle('deposit',high);
      decision.style.setProperty('--energy',.7+amount/20000);
      tool.querySelector('small').textContent=high?t('Vanaf €2.000','€2,000 or more'):t('Onder €2.000','Under €2,000');
      tool.querySelector('h2').textContent=high?euro(Math.round(amount*.3))+t(' aanbetaling',' deposit estimate'):t('Controleer de opdracht','Review the scope');
      tool.querySelector('p').textContent=high?t('Bereken 30% en vraag binnen drie dagen om de goedgekeurde briefing.','Calculate 30% and ask for the approved brief within three days.'):t('Plan voor morgen een controle van de afspraken.','Give the team a task to check the scope tomorrow.');
    };
    slider.oninput=showRule;
    const reset=()=>{slider.value=picker.querySelector(':checked').dataset.amount;showRule()};
    picker.addEventListener('change',reset);
    reset();
    demo.classList.add('interactive-rule');
    for(const row of demo.querySelectorAll('[data-route]')){
      const summary=document.createElement('small');
      summary.textContent=t('Het dossier gebruikt het oorspronkelijke voorbeeldbedrag.','The CRM opens the original sample amount.');
      row.prepend(summary);
    }
  }
}

// Keep the existing planner as the only source of answers, totals and downloads.
function plannerChoices(planner){
  for(const select of planner.querySelectorAll('.questions select')){
    const field=document.createElement('fieldset');
    field.className='choice-grid';
    const legend=document.createElement('legend');
    legend.textContent=select.parentNode.firstChild.textContent;
    field.append(legend);
    const choices=[];
    for(const option of select.options){
      const label=document.createElement('label');
      const radio=document.createElement('input');
      radio.type='radio';radio.name='choice-'+select.name;radio.value=option.value;
      radio.onchange=()=>{select.value=radio.value};
      choices.push(radio);
      const span=document.createElement('span');
      span.textContent=option.text;
      label.append(radio,span);
      field.append(label);
    }
    select.parentNode.hidden=true;
    select.parentNode.after(field);
    const sync=()=>choices.forEach(input=>input.checked=input.value===select.value);
    select.addEventListener('change',sync);
    sync();
  }
}

;// Trusted section structure, plain text values only. Keep the print surface
// separate from forms and the modal's scrolling viewport.
function reviewDocument({title,subject,caption,reference,sections,foot,demo=false},trigger){
 const t=(nl,en)=>document.documentElement.lang==='nl'?nl:en;
 function add(parent,tag,cls,value){
  const el=document.createElement(tag);
  if(cls)el.className=cls;
  if(value!=null)el.textContent=value;
  parent.append(el);
  return el;
 }
 const dialog=add(document.body,'dialog','folio');
 dialog.setAttribute('aria-labelledby','folio-title');
 const bar=add(dialog,'div','folio-bar');
 const back=add(bar,'button','folio-back',t('Terug','Back'));
 const print=add(bar,'button','btn',t('Afdrukken / PDF','Print / Save PDF'));
 const sheet=add(dialog,'div','folio-page');
 const head=add(sheet,'div','folio-top');
 const brand=add(head,'div','folio-brand','Flowtus');
 const mark=document.querySelector('.mast .brand img');
 if(mark)brand.prepend(mark.cloneNode());
 add(head,'strong','',caption);
 add(sheet,'h2','',title).id='folio-title';
 add(sheet,'p','folio-sub',subject);
 if(reference)add(sheet,'p','folio-ref',reference);
 for(const {heading,rows} of sections){
  if(!rows.length)continue;
  const section=add(sheet,'div','folio-part');
  add(section,'h3','',heading);
  for(const {label,value,detail,accent} of rows){
   const item=add(section,'div',accent?'folio-item is-total':'folio-item');
   if(label||value){
    const row=add(item,'div','folio-row');
    add(row,'span','',label);
    if(value)add(row,'strong','',value);
   }
   if(detail)add(item,'p','',detail);
  }
 }
 add(sheet,'p','folio-foot',foot);
 const paper=sheet.cloneNode(true);
 paper.querySelector('h2').removeAttribute('id');
 paper.classList.add('folio-print');
 if(demo)paper.classList.add('folio-demo');
 document.body.append(paper);
 back.onclick=()=>dialog.close();
 print.onclick=()=>window.print();
 dialog.addEventListener('close',()=>{paper.remove();dialog.remove();trigger?.focus({preventScroll:true})},{once:true});
 dialog.showModal();
}

;function setupForms(q,offline=false){
 const nl=document.documentElement.lang==='nl',t=(a,b)=>nl?a:b;
 const src=['partner','referral','linkedin','directory','organic'].includes(q.get('utm_source'))?q.get('utm_source'):'unknown';
 if(src!=='unknown'&&!offline)for(const a of document.querySelectorAll('a[href^="/"]')){
  const u=new URL(a.href);u.searchParams.set('utm_source',src);a.href=u;
 }
 // Only pass catalogue selections across languages. Never put contact fields in URLs.
 function selectionLink(anchor,plan,items){
  // A booking link must never carry an estimate or change provider.
  if(anchor.matches('.book-call') || anchor.origin!==location.origin)return;
  const [path,params]=anchor.getAttribute('href').split('?');
  const search=new URLSearchParams(params);
  search.set('plan',plan);
  search.delete('extra');
  for(const item of items)search.append('extra',item);
  anchor.setAttribute('href',path+'?'+search);
 }
 const language=document.querySelector('.actions [hreflang]:not([aria-current])');
 const example=q.get('example');
 if(language&&document.querySelector('#crm-preview')&&['quote-linden','quote-northline','linden','northline','workflows','canvas'].includes(example)){
  const [path,params]=language.getAttribute('href').split('?');
  const search=new URLSearchParams(params);
  search.set('example',example);
  language.setAttribute('href',path+'?'+search+'#crm-preview');
 }
 const planner=document.querySelector('.planner');
 if(planner){
  const embedded=!!planner.parentElement.querySelector('.service-picker');
  const first=planner.querySelector('[name=starting]'),goal=planner.querySelector('[name=outcome]');
  const upkeep=planner.querySelector('.plan-care'),care=upkeep.querySelector('input');
  const request=planner.querySelector('.plan-request'),guide=planner.querySelector('.plan-guide');
  const download=planner.querySelector('.plan-actions button');
  planner.querySelector('.print-plan').onclick=()=>window.print();
  const price=n=>'€'+n.toLocaleString(nl?'nl-NL':'en-GB');
  for(const field of [first,goal]){
   if([...field.options].some(item=>item.value===q.get(field.name)))field.value=q.get(field.name);
  }
  care.checked=q.get('extra')==='care';
  function decide(){
   const route=first.value+'/'+goal.value;
   const key=({'keep/link':'Keep','keep/form':'Intake','keep/crm':'Connect',
    'one/link':'Landing','site/link':'Business','site/form':'Website'})[route]||'Custom';
   upkeep.hidden=!['Landing','Business'].includes(key);
   if(upkeep.hidden)care.checked=false;
   const items=care.checked?['care']:[];
   if(key==='Custom'){
    if(['booking','shop'].includes(goal.value))items.push(goal.value);
    else if(goal.value==='crm')items.push('integration');
   }
   for(const block of planner.querySelectorAll('[data-result]'))block.hidden=block.dataset.result!==key;
   const card=planner.querySelector('[data-result]:not([hidden])');
   for(const sheet of planner.querySelectorAll('[data-sheet]'))sheet.hidden=sheet.dataset.sheet!==key;
   const worksheet=planner.querySelector('[data-sheet]:not([hidden])');
   for(const tip of card.querySelectorAll('[data-tip]'))tip.hidden=tip.dataset.tip!==goal.value;
   const fees=card.querySelector('dl');
   if(fees){
    const setup=Number(fees.dataset.setup),monthly=care.checked?Number(care.dataset.cost):Number(fees.dataset.monthly);
    fees.querySelector('[data-fee]').textContent=price(setup);
    fees.querySelector('[data-month]').textContent=price(monthly);
    fees.querySelector('[data-year]').textContent=price(setup+12*monthly);
   }
   card.querySelector('.care-check')?.remove();
   if(care.checked){
    const task=document.createElement('li');
    task.className='care-check';task.textContent=care.dataset.note;
    card.querySelector('ol').append(task);
   }
   guide.hidden=key!=='Keep';
   request.hidden=key==='Keep';
   if(!request.hidden&&!request.hasAttribute('data-book-inline'))selectionLink(request,key,items);
   if(request.hasAttribute('data-book-inline'))request.dataset.callNotes=card.querySelector('h2').textContent;
   for(const link of [language,request].filter(a=>a&&!a.hidden&&!a.hasAttribute('data-book-inline'))){
    if(link===language&&embedded&&location.hash!=='#plan'&&!planner.contains(document.activeElement))continue;
    const [path,params]=link.getAttribute('href').split('#')[0].split('?');
    const search=new URLSearchParams(params);
    for(const field of [first,goal])search.set(field.name,field.value);
    if(link===language){
     search.delete('extra');
     if(care.checked)search.set('extra','care');
    }
    link.setAttribute('href',path+'?'+search+(link===language&&embedded?'#plan':''));
   }
   const answers=[first.selectedOptions[0].text,goal.selectedOptions[0].text];
   if(care.checked)answers.push(upkeep.querySelector('span').firstChild.textContent.trim(),upkeep.querySelector('small').textContent);
   planner.querySelector('.print-choices').textContent=answers.join(' · ');
   download.onclick=()=>{
    const lines=['Flowtus · '+t('Projectplan','Project plan'),...answers];
    for(const section of card.querySelectorAll('h2,p,dl,small,h3,li')){
     if(section.hidden)continue;
     if(section.matches('dl')){
      for(const row of section.children)lines.push(row.firstElementChild.textContent+' — '+row.lastElementChild.textContent);
     }else lines.push((section.matches('li')?'[ ] ':'')+section.textContent);
    }
    lines.push(planner.querySelector('.print-foot').textContent);
    lines.push('—',worksheet.querySelector('summary').textContent);
    for(const prompt of worksheet.querySelectorAll('p'))lines.push(prompt.textContent);
    const a=document.createElement('a');
    a.download=nl?'Flowtus-projectplan.txt':'Flowtus-project-plan.txt';
    a.href=URL.createObjectURL(new Blob([lines.join('\n\n')+'\n'],{type:'text/plain;charset=utf-8'}));
    document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),10000);
   };
   if(embedded)return;
   for(const action of document.querySelectorAll('.mast .pill,.mobile-start')){
    if(action.matches('.book-call'))continue;
    // A no-purchase recommendation leaves the independent project link available.
    if(!action.dataset.defaultHref)action.dataset.defaultHref=action.getAttribute('href');
    action.setAttribute('href',request.hidden?action.dataset.defaultHref:request.getAttribute('href'));
   }
  }
  if(typeof plannerChoices==='function')plannerChoices(planner);
  planner.addEventListener('change',decide);
  if(embedded&&!offline)window.addEventListener('hashchange',decide);
  decide();
  planner.hidden=false;
 }
 const bundles=document.querySelector('.bundle-switch');
 if(bundles){
  const switches=[...bundles.querySelectorAll('input')];
  const panels=[...document.querySelectorAll('[data-bundle]')];
  const initial=switches.find(el=>el.value===q.get('package'));
  if(initial)initial.checked=true;
  const choose=()=>{
   const value=switches.find(el=>el.checked).value;
   for(const panel of panels)panel.hidden=panel.dataset.bundle!==value;
   if(language){
    const [path,params]=language.getAttribute('href').split('?');
    const search=new URLSearchParams(params);
    search.set('package',value);
    language.setAttribute('href',path+'?'+search);
   }
   for(const link of document.querySelectorAll('.mast .pill,.mobile-start'))selectionLink(link,'Custom',[value]);
  };
  bundles.addEventListener('change',()=>{
   choose();
   if(!offline){
    const address=new URL(location.href);
    address.searchParams.set('package',switches.find(el=>el.checked).value);
    history.replaceState(history.state,'',address);
   }
  });
  choose();
  bundles.hidden=false;
 }
 // History navigation can restore native inputs after the deferred script
 // ran, without dispatching change. Reconcile the visible panel and links.
 function restoreSelection(update){
  if(!offline)window.addEventListener('pageshow',()=>setTimeout(update,0));
 }
 const picker=document.querySelector('.quote-picker');
 if(picker){
  const products=!!document.querySelector('.cloud-tools');
  if(products){
   const initial=[...picker.querySelectorAll('input')].find(input=>input.value===q.get('quote'));
   if(initial)initial.checked=true;
  }
  function showPath(){
   const option=picker.querySelector(':checked');
   const selected=option.value;
   for(const path of document.querySelectorAll('.quote-path [data-route]'))path.hidden=path.dataset.route!==selected;
   if(!products)return;
   if(language){
    const [path,params]=language.getAttribute('href').split('?');
    const search=new URLSearchParams(params);
    search.set('quote',selected);
    language.setAttribute('href',path+'?'+search);
   }
   const path=document.querySelector('.quote-path [data-route]:not([hidden])');
   for(const tool of document.querySelectorAll('.cloud-tool')){
    const target=path.querySelector(tool.classList.contains('cloud')?'.inline-link':'.btn');
    tool.querySelector('.btn').setAttribute('href',target.getAttribute('href'));
    tool.querySelector('.tool-example strong').textContent=option.nextElementSibling.firstChild.textContent;
    tool.querySelector('.tool-example span').textContent=option.nextElementSibling.querySelector('strong').textContent;
   }
  }
  picker.addEventListener('change',()=>{
   showPath();
   // Only the fictional quote slug travels with this history entry.
   if(products&&offline&&/^#\/(en|nl)\/products(?:[?#]|$)/.test(location.hash)){
    const route=location.hash.split(/[?#]/,2)[1];
    try{history.replaceState(history.state,'','#'+route+'?quote='+picker.querySelector(':checked').value)}
    catch{/* Some file viewers disallow history changes. The example still works. */}
   }
  });
  showPath();
  restoreSelection(showPath);
  picker.hidden=false;
 }
 const money=n=>'€'+n.toLocaleString(nl?'nl-NL':'en-GB');
 if(typeof mountShowroom==='function')mountShowroom(nl,offline);
 const goals=document.querySelector('.goals');
 if(goals){
  const panels=[...document.querySelectorAll('.estimate-panel')];
  const options=[...goals.querySelectorAll('input')];
  const requested=options.find(option=>option.value===q.get('plan'));
  if(requested)requested.checked=true;
  const estimates=document.querySelector('.estimates');
  // Only keep the alternative in the open page. Prices come from the same
  // catalogue as the proposal. A custom scope never gets a numerical delta.
  const compare=document.querySelector('.price-match'),hold=compare.querySelector('.hold-price');
  const matched=compare.querySelector('.matched'),swap=compare.querySelector('.swap-price');
  let saved=null;
  function selection(){
   const panel=panels.find(x=>!x.hidden),plan=panel.dataset.plan;
   const care=!!panel.querySelector('input:checked');
   const [setup,monthly]=panel.dataset.costs.split(',').map(Number);
   return {plan,care,title:panel.querySelector('h3').textContent,scope:panel.querySelector('.estimate-body p').textContent,
    setup,monthly:care?Number(panel.dataset.upkeep):monthly,
    year:panel.dataset.costs?setup+12*(care?Number(panel.dataset.upkeep):monthly):null};
  }
  function showMatch(){
   const current=selection();
   compare.hidden=false;matched.hidden=!saved;hold.hidden=!!saved;
   if(!saved)return;
   const same=current.plan===saved.plan&&current.care===saved.care;
   const summary=matched.querySelector('.matched-summary');
   summary.replaceChildren();
   node(summary,'strong',saved.title+(saved.care?t(' met onderhoud',' with maintenance'):'')+' · '+
    (saved.year===null?t('Op aanvraag','By quote'):money(saved.year)+t(' eerste jaar excl. btw',' first year excl. VAT')));
   node(summary,'p',saved.scope);
   let text=t('Kies hierboven een andere dienst of wijzig het onderhoud. Alleen op deze pagina bewaard.',
    'Choose another service or change maintenance to compare. Saved on this page only.');
   if(!same){
    if(current.year===null||saved.year===null)text=t('Vraag een offerte voor een prijsvergelijking.','A quote is needed to compare costs.');
    else{
     const delta=current.year-saved.year;
     text=!delta?t('Zelfde prijs in het eerste jaar.','Same first-year price.'):
      current.title+' · '+money(Math.abs(delta))+(delta>0?t(' meer',' more'):t(' minder',' less'))+
       t(' in het eerste jaar, excl. btw.',' in year one, excl. VAT.');
    }
   }
   if(!same&&document.querySelector('.estimate-advice')){
    const table=node(summary,'table','');
    node(table,'caption',t('Kosten excl. btw','Costs excl. VAT'));
    const headings=node(table,'tr','');
    for(const title of ['',t('Bewaard','Saved'),t('Nu','Current')])node(headings,'th',title).scope='col';
    for(const [key,title] of [['title',t('Dienst','Service')],['setup',t('Opstart','Setup')],['monthly',t('Per maand','Monthly')],['year',t('Jaar 1','Year one')]]){
     const row=node(table,'tr','');node(row,'th',title).scope='row';
     for(const item of [saved,current])node(row,'td',key==='title'?item.title:item.year===null?t('Offerte','Quote'):money(item[key]));
    }
   }
   node(summary,'p',text);
   swap.hidden=same;
  }
  hold.onclick=()=>{saved=selection();showMatch();compare.querySelector('.clear-price').focus({preventScroll:true})};
  swap.onclick=()=>{
   const before=selection();
   options.find(option=>option.value===saved.plan).checked=true;
   const box=panels.find(p=>p.dataset.plan===saved.plan).querySelector('input');
   if(box)box.checked=saved.care;
   saved=before;choose();
   estimates.querySelector('.estimate-panel:not([hidden]) a').focus();
  };
  compare.querySelector('.clear-price').onclick=()=>{saved=null;showMatch();hold.focus()};
  function choose(){
   const plan=options.find(option=>option.checked).value;
   for(const panel of panels)panel.hidden=panel.dataset.plan!==plan;
   const panel=panels.find(panel=>!panel.hidden);
   const care=panel.querySelector('input')?.checked;
   const monthly=panel.querySelector('[data-base]');
   if(monthly){
    monthly.textContent=care?monthly.dataset.care:monthly.dataset.base;
    const [setup,base]=panel.dataset.costs.split(',').map(Number);
    const charge=care?Number(panel.dataset.upkeep):base;
    const cost=options.find(option=>option.checked).closest('label').querySelector('.service-fee');
    cost.textContent=money(setup)+(charge?' + '+money(charge)+t('/mnd','/mo'):'');
   }
   const year=panel.querySelector('[data-year]');
   if(year)year.textContent=care?year.dataset.care:year.dataset.year;
   showMatch();
   selectionLink(panel.querySelector('a'),plan,care?['care']:[]);
   if(language)selectionLink(language,plan,care?['care']:[]);
   for(const link of document.querySelectorAll('.mast .pill,.mobile-start,.closing .pill')){
    if(!link.getAttribute('href').startsWith('#'))selectionLink(link,plan,care?['care']:[]);
   }
  }
  for(const label of estimates.querySelectorAll('.upkeep')){
   label.hidden=false;
   if(requested)label.querySelector('input').checked=label.closest('[data-plan]').dataset.plan===requested.value&&q.getAll('extra').includes('care');
  }
  goals.addEventListener('change',choose);
  estimates.addEventListener('change',choose);
  choose();
  restoreSelection(choose);
  goals.hidden=false;
 }
 const f=document.querySelector('form[data-kind]');
 if(!f)return;
 const out=f.querySelector('button+output'),btn=f.querySelector('[type=submit]'),kind=f.dataset.kind;
 const e=f.querySelector('#estimate'),p=f.elements.plan;
 function node(parent,tag,text){const el=document.createElement(tag);el.textContent=text;parent.append(el);return el}

 // Offline previews validate the draft without implying a submission.
 if(offline&&kind==='intake')btn.textContent=t('Gegevens controleren','Check details');
 // Copy only an explicit public selection or the confirmed reference.
 // A denied clipboard must still leave a selectable value.
 function copyControl(label,done){
  const box=document.createElement('span');
  box.className='copy-control';
  const trigger=node(box,'button',label);
  trigger.type='button';
  const feedback=node(box,'span','');
  feedback.setAttribute('role','status');
  let value='';
  trigger.onclick=async()=>{
   const snapshot=value;
   try{
    await navigator.clipboard.writeText(snapshot);
    if(value===snapshot)feedback.textContent=done;
   }catch{
    if(value!==snapshot)return;
    feedback.textContent=t('Selecteer en kopieer:','Select and copy:');
    node(feedback,'code',snapshot);
   }
  };
  return {box,set(next){
   if(next!==value){value=next;feedback.replaceChildren()}
  }};
 }
 let estimateLink;
 let estimateCopy,preparation,estimatePage;
 function saveEstimate(lines,ref=''){
  const text=[...lines];
  if(ref)text.unshift(t('Aanvraagnummer','Request reference')+' · '+ref);
  const a=document.createElement('a');
  a.download='Flowtus-'+t('raming','estimate')+'.txt';
  a.href=URL.createObjectURL(new Blob([text.join('\n\n')],{type:'text/plain;charset=utf-8'}));
  document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),10000);
 }
 if(e){
  const keep=document.createElement('button');
  keep.className='save-estimate';keep.type='button';
  keep.textContent=t('Download raming en werkblad ↓','Save estimate and worksheet ↓');
  const description=document.createElement('small');
  description.textContent=t('Geen e-mailadres nodig. Je contactgegevens en bericht blijven buiten het bestand.','No email needed. Your contact details and message stay out of the file.');
  keep.onclick=()=>saveEstimate(estimateCopy);
  const actions=document.createElement('div');
  actions.className='estimate-actions';
  const review=node(actions,'button',t('Bekijk raming en PDF','Preview estimate & PDF'));
  review.className='estimate-preview';review.type='button';
  review.onclick=()=>reviewDocument(estimatePage,review);
  actions.append(keep);
  if(location.protocol==='https:'||location.protocol==='http:'){
   estimateLink=copyControl(t('Kopieer keuzelink','Copy link to choices'),t('Link gekopieerd','Link copied'));
   actions.append(estimateLink.box);
   description.textContent=t('De link deelt alleen je keuzes tegen de actuele prijzen. Bewaar de PDF voor de prijzen van vandaag.',
    'The link shares your choices at current prices. Save the PDF to keep today’s prices.');
  }
  e.after(actions,description);
  const context=f.querySelector('#plan-context')?.content;
  const answers=['starting','outcome'].map(key=>{
   const labels=context?.querySelectorAll('[data-'+key+']')||[];
   return [...labels].find(label=>label.dataset[key]===q.get(key))?.textContent;
  });
  const note=f.elements.message;
  const suggested=answers.every(Boolean)?answers.join(' · '):'';
  if(suggested&&!note.value)note.value=suggested;
  const choices=[...f.querySelectorAll('[name=plan]')];
  const extras=[...f.querySelectorAll('[data-extra]')];
  if(choices.some(x=>x.value===q.get('plan')))p.value=q.get('plan');
  const requested=q.getAll('extra');
  for(const x of extras)x.checked=requested.includes(x.dataset.extra);
  const bundle=f.querySelector('#bundle-choice');
  const preset=[...bundle.options].find(el=>requested.includes(el.value));
  if(preset)bundle.value=preset.value;
  const more=f.querySelector('.options');
  if(more.querySelector(':checked'))more.open=true;
  const update=()=>{
   const base=choices.find(x=>x.checked);
   const [fee,care]=JSON.parse(base.dataset.fees);
   f.querySelector('#scope').textContent=base.dataset.detail;
   let monthly=care;
   const selected=[], quoted=[];
   bundle.closest('label').hidden=p.value!=='Custom';
   if(p.value!=='Custom')bundle.value='';
   if(bundle.value){
    selected.push(bundle.value);
    f.querySelector('#scope').textContent=t('Voorstel op maat voor ','Custom proposal for ')+bundle.selectedOptions[0].textContent+
     t('. Beschrijf wat je wilt behouden of aanpassen. Voeg hieronder alleen extra wensen toe.',
       '. Tell us what to keep or change. Use the options below for additional requirements.');
   }
   for(const x of extras){
    const key=x.dataset.extra;
    const hide=(key==='care'&&!['Landing','Business'].includes(p.value))||(key==='hosting'&&p.value==='Website');
    x.closest('label').hidden=hide;
    x.disabled=hide;
    if(hide)x.checked=false;
    if(!x.checked)continue;
    selected.push(key);
    if(key==='care')monthly+=Number(x.dataset.monthly);
    else quoted.push(x.nextElementSibling.textContent);
   }
   const schedule=f.querySelector('#scope-time');
   schedule.hidden=!base.dataset.schedule;
   schedule.textContent=base.dataset.schedule?t('Basispakket · ','Base scope · ')+base.dataset.schedule+
    t(' na ontvangst van je materiaal, toegang en aanbetaling.',' after materials, access and deposit are in place.'):'';
   if(language){
    selectionLink(language,p.value,selected);
    const [path,params]=language.getAttribute('href').split('?');
    const search=new URLSearchParams(params);
    for(const key of ['starting','outcome']){
     if(suggested&&note.value===suggested&&p.value===q.get('plan'))search.set(key,q.get(key));
     else search.delete(key);
    }
    language.setAttribute('href',path+'?'+search);
   }
   if(suggested&&note.value===suggested&&p.value!==q.get('plan'))note.value='';
   if(estimateLink){
    const params=new URLSearchParams({plan:p.value});
    for(const key of selected)params.append('extra',key);
    const route='/'+document.documentElement.lang+'/brief?'+params;
    estimateLink.set(offline?location.origin+location.pathname+'#'+route:location.origin+route);
   }
   f.elements.namedItem('options').value=selected.join(',');
   e.replaceChildren();
   const line=(label,amount)=>{
    const row=node(e,'span',label);
    const value=node(row,'b',amount);
    if(amount.includes('€'))value.className='estimate-price';
    return row;
   };
   const custom=p.value==='Custom',ask=t('Op aanvraag','By quote');
   if(bundle.value)line(t('Pakket','Package'),bundle.selectedOptions[0].textContent);
   line(t('Eenmalig','Setup'),custom?ask:money(fee));
   line(t('Per maand','Monthly'),custom?ask:money(monthly));
   const example=bundle.selectedOptions[0].dataset.year;
   if(custom&&example)line(t('Rekenvoorbeeld · opstart + 12 maanden','Example · setup + 12 months'),money(Number(example))).className='annual';
   if(!custom)line(t('Basisprijs + 12 maanden','Base setup + 12 months'),money(fee+12*monthly)).className='annual';
   if(!custom)line(t('Voorschot op basisprijs (50%)','Base deposit (50%)'),money(fee/2));
   if(quoted.length)node(e,'p',t('Apart te bespreken, buiten de basisprijs · ','Separately quoted, outside the base price · ')+quoted.join(' · '));
   node(e,'small',t('Exclusief btw. Licenties en verbruik bij derden apart. Geen automatische meerkosten. Je betaalt pas na akkoord.','Excluding VAT. Third-party licences and usage are separate. No automatic overages. Payment follows written acceptance.'));
   preparation=context.querySelector('[data-prep="'+p.value+'"] .worksheet');
   const title=base.nextElementSibling.querySelector('[data-plan-title]').textContent;
   const scope=f.querySelector('#scope').textContent;
   const careLine=selected.includes('care')?f.querySelector('.site-care small').textContent:'';
   const [sheetTitle,...prompts]=[...preparation.children].map(element=>element.textContent);
   const foot=t('Bespreek eerst de oplevering, planning en eventuele extra kosten. Het voorschot is deel van de basisprijs.',
      'Agree deliverables, timing and extras in writing. Any base deposit is part of the setup fee.');
   estimatePage={
    title:t('Je raming','Your estimate'),subject:title+(bundle.value?' · '+bundle.selectedOptions[0].textContent:''),
    caption:t('Vrijblijvend · excl. btw','Non-binding · excl. VAT'),
    sections:[
     {heading:t('Inbegrepen','Scope'),rows:[{detail:scope},...(schedule.hidden?[]:[{detail:schedule.textContent}]),...(careLine?[{label:t('Onderhoud','Site maintenance'),detail:careLine}]:[])]},
     {heading:t('Kosten','Costs'),rows:[...e.children].map(el=>el.tagName==='SPAN'?
      {label:el.firstChild.textContent,value:el.lastChild.textContent,accent:el.classList.contains('annual')}:{detail:el.textContent})},
     {heading:sheetTitle,rows:prompts.map(detail=>({detail}))}
    ],foot
   };
   estimateCopy=[t('Flowtus · vrijblijvende raming','Flowtus · non-binding estimate'),
    title,scope,...(schedule.hidden?[]:[schedule.textContent]),
    ...(selected.includes('care')?[t('Inclusief optioneel onderhoud','Includes optional maintenance')]:[]),
    ...[...e.children].map(el=>[...el.childNodes].map(x=>x.textContent).join(' · ')),
    foot,
    t('WERKBLAD · Vul dit zelf in. Gebruik fictieve gegevens.','WORKSHEET · Fill this in privately. Use fictional data.'),
    sheetTitle,...prompts];
  };
  f.addEventListener('change',update);update();
  if(offline&&kind==='calculator'){f.onsubmit=event=>event.preventDefault();return}
 }
 if(f.elements.date){
  const now=new Date();f.elements.date.min=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
 }
 function message(el){
  const value=el.value.trim();
  if(el.name==='permission'&&!el.checked)return t('Bevestig dat je deze pagina mag controleren.','Confirm you have permission to check this page.');
  if(el.required&&!value)return ({
   company:t('Vul je bedrijfsnaam in.','Enter your business name.'),email:t('Vul je e-mailadres in.','Enter your email address.'),
   message:t('Schrijf kort waar we je mee kunnen helpen.','Write a short message about what you need.'),
   date:t('Kies een datum.','Choose a date.'),url:t('Vul het volledige webadres in.','Enter the full website address.')
  })[el.name]||t('Vul dit veld in.','Complete this field.');
  if(el.name==='email'&&(!el.validity.valid||!/^\S+@[^@\s]+\.\S+$/.test(value)))return t('Gebruik een adres zoals naam@bedrijf.nl.','Use an address like name@company.nl.');
  if(el.name==='url'&&(!/^https:\/\//i.test(value)||!el.validity.valid))return t('Begin met https:// en vul het volledige adres in.','Enter the full address beginning with https://.');
  if(el.validity.rangeUnderflow)return t('Kies vandaag of een latere datum.','Choose today or a later date.');
  return el.validity.valid?'':el.validationMessage;
 }
 const inputs=[...f.querySelectorAll('input:not([type=hidden],[type=radio]),textarea,select')];
 function validate(el,msg=message(el)){
  const id='error-'+el.name;
  let error=f.querySelector('#'+id);
  if(!error){error=node(el.closest('label'),'span','');error.id=id;error.className='error'}
  error.textContent=msg;
  if(msg){el.setAttribute('aria-invalid','true');el.setAttribute('aria-describedby',id)}
  else{el.removeAttribute('aria-invalid');el.removeAttribute('aria-describedby')}
  return !msg;
 }
 // Preserve only the last confirmed reference and catalogue snapshot in this tab.
 let savedRequest;
 function retainReceipt(){
  if(!savedRequest||out.dataset.state!=='success')return;
  const receipt=document.createElement('div');
  receipt.className='last-receipt';
  node(receipt,'strong',t('Laatst opgeslagen aanvraag','Last saved request')+' · '+savedRequest.id);
  node(receipt,'p',t('Dit nummer hoort bij je vorige aanvraag. Bewaar het voordat je deze pagina verlaat.',
   'This reference belongs to your previous request. Save it before leaving this page.'));
  if(savedRequest.review)receipt.append(savedRequest.review);
  receipt.append(savedRequest.copy);
  out.after(receipt);
 }
 f.noValidate=true;
 f.addEventListener('input',ev=>{
  if(ev.target.hasAttribute('aria-invalid'))validate(ev.target);
  if(!btn.disabled){retainReceipt();out.replaceChildren();delete out.dataset.state}
 });
 function result(text,state){out.dataset.state=state;out.textContent=text;out.focus({preventScroll:true});out.scrollIntoView?.({block:'nearest'})}
 let pending;
 f.onsubmit=async ev=>{
  ev.preventDefault();if(btn.disabled)return;
  const invalid=inputs.filter(el=>!validate(el));
  if(invalid.length){invalid[0].focus();return}
  const data=Object.fromEntries(new FormData(f)),snapshot=estimateCopy,sheet=preparation,submittedPage=estimatePage;
  if(kind==='demo'){
   result(t('Aanvraag ontvangen · demo','Enquiry received · demo'),'success');
   node(out,'p',[data.service,data.detail,data.date].join(' · '));
   node(out,'strong',t('Bericht aan de klant','Customer acknowledgement'));
   node(out,'p',t('Bedankt voor je aanvraag. We controleren de planning en bevestigen de datum apart.','Thank you for your request. We’ll check availability and confirm the date separately.'));
   node(out,'strong',t('Taak voor het team','Team task'));node(out,'p',data.task);
   const reminder=node(out,'div',t('Morgen nog open? Herinner de planner.','Still open tomorrow? Remind the planner.'));
   const b=node(out,'button',t('Markeer als bevestigd','Mark confirmed'));b.type='button';
   b.onclick=()=>{reminder.textContent=t('Bevestigd in de demo. Herinnering vervallen.','Confirmed in demo. Reminder cancelled.');b.remove();out.focus()};
   return;
  }
  if(offline&&kind==='intake'){
   result(t('Alle verplichte velden zijn ingevuld. Dit is een offline voorbeeld. Er is niets opgeslagen of verstuurd.',
    'Required fields are complete. This preview is offline. Nothing was saved or sent.'),'preview');
   return
  }
  if(offline){result(t('Offline voorbeeld. Er is niets opgeslagen of verstuurd.','Offline preview. Nothing saved or sent.'),'error');return}
  retainReceipt();delete out.dataset.state;
  const idleContent=Array.from(btn.childNodes);
  btn.disabled=true;f.setAttribute('aria-busy','true');
  btn.textContent=kind==='audit'?t('Controleren…','Checking…'):t('Opslaan…','Saving…');
  out.textContent=kind==='audit'?t('Pagina controleren…','Checking page…'):t('Aanvraag opslaan…','Saving request…');
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);
  try{
   const body=JSON.stringify({...data,lang:document.documentElement.lang,source:src});
   const headers={'Content-Type':'application/json'};
   if(kind==='intake'){
    if(pending?.body!==body)pending={body,key:crypto.randomUUID()};
    headers['Idempotency-Key']=pending.key;
   }
   const r=await fetch('/'+kind,{method:'POST',signal:controller.signal,headers,body});
   if(!r.ok)throw Object.assign(Error(),{status:r.status});
   const v=await r.json();
   if(kind==='audit'&&v.report)result(v.report,'success');
   else if(kind==='intake'&&v.id){
    pending=undefined;
    f.querySelector('.last-receipt')?.remove();
    const reference=copyControl(t('Kopieer aanvraagnummer','Copy reference'),t('Nummer gekopieerd','Reference copied'));
    reference.set(v.id);
    savedRequest={id:v.id,copy:reference.box};
    const current=new FormData(f);
    const unchanged=Object.entries(data).every(([k,val])=>current.get(k)===val);
    if(unchanged){
     for(const field of f.querySelectorAll('input[name=company],input[name=email],input[name=reference],textarea'))field.value='';
    }
    result(t('Aanvraag opgeslagen. Bewaar dit nummer voor je correspondentie.','Request saved. Keep this reference for correspondence.')+'\n'+v.id,'success');
    if(!unchanged)node(out,'p',t('Je latere wijzigingen staan nog in het formulier en zijn niet meegestuurd.',
     'Edits made while saving are still in the form. They were not included in this request.'));
    if(data.kind==='brief'){
     node(out,'p',t('We bespreken eerst de inhoud, planning en kosten. Je zit nergens aan vast. Met een aparte uitnodiging krijg je toegang tot je project.',
      'We’ll review scope, timing and costs before you commit. Access to your project comes by separate invitation.'));
     if(sheet)out.append(sheet.cloneNode(true));
     if(snapshot){
      const copy=node(out,'button',t('Bewaar raming met aanvraagnummer ↓','Save estimate with reference ↓'));
      copy.type='button';copy.onclick=()=>saveEstimate(snapshot,v.id);
      const review=node(out,'button',t('Bekijk raming met nummer','Preview submitted estimate'));
      review.type='button';review.className='estimate-preview';
      review.onclick=()=>reviewDocument({...submittedPage,reference:t('Aanvraagnummer','Request reference')+' · '+v.id},review);
      savedRequest.review=review;
     }
     const prep=node(out,'a',t('Zo bereid je je project voor →','How to prepare your project →'));
     prep.href=(nl?'/nl/':'/en/')+'start';
    }
    out.append(reference.box);
   }else throw Error();
  }catch(err){
   if(kind==='audit'&&err.status===403&&!data.html.trim()){
    validate(f.elements.html,t('Plak de openbare HTML. Automatisch ophalen staat hier uit.','Paste the public HTML. Automatic retrieval is off here.'));f.elements.html.focus();out.replaceChildren();
   }else result(err.status===429?t('Te veel aanvragen. Wacht een minuut en probeer opnieuw.','Too many requests. Wait a minute and try again.'):
    kind==='audit'?t('Controle niet gelukt. Controleer het adres en de openbare HTML.','Check failed. Verify the address and public HTML.'):
    t('Bevestiging niet gelukt. Je invoer staat er nog. Controleer de verbinding.','Confirmation failed. Your entries are still here. Check your connection.'),'error');
  }finally{clearTimeout(timer);btn.replaceChildren(...idleContent);btn.disabled=false;f.removeAttribute('aria-busy')}
 };
}
if(!window.FLOW_OFFLINE)setupForms(new URLSearchParams(location.search));

;function mountStudio(root,query,offline){
 const $=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)],nl=document.documentElement.lang==='nl';
 const crm=$('#crm-preview');
 const disposeCRM=crm?mountWorkspace(crm,{lang:nl?'nl':'en',example:query.get('example')}):null;
 const nav=$('#navigation'),toggle=$('.toggle');
 function closeMenus(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');all('.drop').forEach(d=>d.open=false)}
 toggle.onclick=()=>{
  const open=!nav.classList.contains('open');
  closeMenus();
  if(open){
   nav.classList.add('open');
   toggle.setAttribute('aria-expanded','true');
   nav.querySelector('a,summary').focus({preventScroll:true});
  }
 };
 all('.drop').forEach(d=>d.ontoggle=()=>{if(d.open)all('.drop').forEach(x=>{if(x!==d)x.open=false})});
 const click=e=>{if(!nav.contains(e.target)&&!toggle.contains(e.target))closeMenus()};
 document.addEventListener('click',click);
 document.addEventListener('focusin',click);
 // Only the lighting moves. Keep the hero artwork and its hit areas still.
 const hero=$('.intro .art');
 const fine=hero&&window.matchMedia?.('(prefers-reduced-motion:no-preference) and (hover:hover) and (pointer:fine)');
 let lightFrame;
 function light(event){
  if(!fine?.matches||lightFrame)return;
  lightFrame=requestAnimationFrame(()=>{
   lightFrame=0;
   const box=hero.getBoundingClientRect();
   hero.style.setProperty('--light-x',(event.clientX-box.left-box.width/2)+'px');
   hero.style.setProperty('--light-y',(event.clientY-box.top-box.height/2)+'px');
  });
 }
 if(fine)hero.parentElement.addEventListener('pointermove',light);
 const viewer=$('.viewer'),screens=all('.screen');
 const requested=query.get('site');
 let index=Math.max(0,screens.findIndex(s=>s.dataset.site===requested)),observer,previousFocus;
 const isLarge=()=>viewer?.classList.contains('large');
 const scene=$('.wideScene, .print-wall');
 // The covers are static. Only the open phone viewport needs fitting.
 function fit(){
  if(!isLarge()||!viewer.classList.contains('phone'))return;
  const screen=screens[index],frame=screen.querySelector('iframe');
  const w=screen.clientWidth,h=screen.clientHeight-frame.offsetTop;
  if(!w||!h)return;
  // A miniature handset should render a real phone layout even on short screens.
  const scale=Math.min(1,w/(w>h?844:390));
  frame.style.setProperty('--device-scale',scale);
 }
 function show(i){
  index=(i+screens.length)%screens.length;
  all('.project-copy').forEach((a,j)=>a.hidden=j!==index);
  all('button[data-place]').forEach((tab,j)=>tab.setAttribute('aria-pressed',String(j===index)));
  all('.tour').forEach((guide,j)=>{guide.hidden=j!==index});
  screens.forEach((s,j)=>{
   const rank=(j-index+screens.length)%screens.length;
   s.dataset.rank=rank;
   s.dataset.side=rank===0?'center':rank===1?'right':rank===screens.length-1?'left':'away';
   const frame=s.querySelector('iframe'),pick=s.querySelector('.pick');
   frame.toggleAttribute('inert',rank!==0);frame.tabIndex=rank?-1:0;pick.hidden=!rank;
   pick.onclick=()=>{show(j);$('.expand').focus({preventScroll:true})};
  });
  all('button[data-project]').forEach((b,j)=>{b.setAttribute('aria-pressed',String(j===index));b.onclick=()=>show(j)});
  $('.current').textContent=screens[index].dataset.name;
  $('.capability').textContent=screens[index].dataset.capability;
  const pad=n=>String(n).padStart(2,'0');
  $('.count').textContent=pad(index+1)+' / '+pad(screens.length);
  $('.count').setAttribute('aria-label',screens[index].dataset.name+' '+(index+1)+' / '+screens.length);
  $('.track i').style.transform='translateX('+index*100+'%)';fit()
 }
 function resizePhone(on){
  viewer.classList.toggle('phone',on);
  $('.size span').textContent=on?(nl?'Volledig':'Full width'):(nl?'Mobiel':'Phone');
  $('.size').setAttribute('aria-pressed',String(on));fit();
 }
 function expand(on){
  if(on===isLarge())return;
  if(on)previousFocus=document.activeElement;
  viewer.classList.toggle('large',on);viewer.setAttribute('role',on?'dialog':'group');
  if(on)viewer.setAttribute('aria-modal','true');else viewer.removeAttribute('aria-modal');
  for(let el=viewer;el&&el!==document.body;el=el.parentElement){
   for(const sibling of el.parentElement.children)if(sibling!==el)sibling.toggleAttribute('inert',on)
  }
  screens[index].querySelector('iframe').inert=false;
  resizePhone(false);
  if(on)$('.exit').focus();else {
   if(scene&&(!previousFocus?.getClientRects().length||viewer.contains(previousFocus)))previousFocus=all('[data-place]')[index];
   previousFocus?.focus({preventScroll:true});
  }
 }
 function keys(e){
  if(e.key==='Escape'){
   if(isLarge())expand(false);
   else{
    const opener=nav.classList.contains('open')?toggle:$('.drop[open] summary');
    closeMenus();opener?.focus();
   }
  }
  if(isLarge()&&e.key==='Tab'){
   const first=$('.size').getClientRects().length?$('.size'):$('.exit');
   const last=all('.next,button[data-project]').filter(b=>b.getClientRects().length).at(-1)||screens[index].querySelector('iframe');
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
  if(viewer?.contains(e.target)&&['ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1));
   if(e.target.matches('button[data-project]'))all('button[data-project]')[index].focus();
  }
 }
 function message(e){if(isLarge()&&e.data==='flow-close'&&screens.some(s=>s.querySelector('iframe').contentWindow===e.source))expand(false)}
 document.addEventListener('keydown',keys);window.addEventListener('message',message);
 if(viewer){
  if(offline)for(const f of all('iframe'))f.srcdoc=offline[f.dataset.sample];
  all('[data-jump]').forEach(button=>button.onclick=()=>{
   const frame=screens[index].querySelector('iframe');
   frame.focus({preventScroll:true});
   frame.contentWindow.postMessage('flow-tour-'+button.dataset.jump,'*');
  });
  $('.track i').style.width=(100/screens.length)+'%';
  if(screens.length===1)all('.prev,.next,.track,.count,.projectnav').forEach(el=>el.hidden=true);
  if(scene){
   const tabs=all('[data-place]');
   tabs.forEach((b,j)=>b.onclick=e=>{
    if(b.matches('a')){
     if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
     e.preventDefault();
    }
    show(j);
    if(scene.matches('.print-wall')){
     expand(true);
     previousFocus=b;
     if(matchMedia('(max-width:700px)').matches)resizePhone(true);
    }
   });
   all('[data-step]').forEach(b=>b.onclick=()=>show(index+Number(b.dataset.step)));
   scene.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();
    show(index+(e.key==='ArrowRight'?1:-1));
    tabs[index].focus({preventScroll:!scene.matches('.print-wall')});
   };
   let suppressUntil=0;
   all('[data-launch]').forEach(b=>b.onclick=e=>{
    if(e.detail&&performance.now()<suppressUntil)return;
    expand(true);
    previousFocus=b;
    if(b.dataset.launch==='phone')resizePhone(true);
   });
   for(const area of all('.wideScene .devices')){
    let drag;
    area.onpointerdown=e=>{
     if(e.isPrimary&&!e.button&&tabs.length>1)drag={x:e.clientX,y:e.clientY,id:e.pointerId};
    };
    area.onpointermove=e=>{
     if(drag?.id!==e.pointerId)return;
     const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
     if(!drag.active){
      if(Math.abs(dy)>6&&Math.abs(dy)>Math.abs(dx)){drag=null;return}
      if(Math.abs(dx)<9)return;
      drag.active=true;
      area.setPointerCapture(e.pointerId);
     }
     area.style.translate=dx+'px 0';
    };
    area.onpointerup=area.onpointercancel=area.onlostpointercapture=area.onpointerleave=e=>{
     if(drag?.id!==e.pointerId||e.target!==area&&e.type==='lostpointercapture')return;
     const {x,active}=drag;
     drag=null;
     if(!active)return;
     area.style.translate='';
     suppressUntil=performance.now()+240;
     if(e.type==='pointerup'&&Math.abs(e.clientX-x)>46)show(index+(e.clientX<x?1:-1));
    };
   }
  }
  $('.prev').onclick=()=>show(index-1);$('.next').onclick=()=>show(index+1);
  const deck=viewer.closest('.home') && $('.stack');
  if(deck){
   let start,swiped=false;
   deck.onpointerdown=e=>{
    swiped=false;
    start=!isLarge()&&e.isPrimary&&e.pointerType!=='mouse'?{id:e.pointerId,x:e.clientX,y:e.clientY}:null;
   };
   deck.onpointercancel=()=>{start=null};
   deck.onpointerup=e=>{
    if(start?.id!==e.pointerId)return;
    const dx=e.clientX-start.x,dy=e.clientY-start.y;
    start=null;
    if(Math.abs(dx)>Math.max(40,1.5*Math.abs(dy))){
     swiped=true;
     show(index+(dx<0?1:-1));
    }
   };
   deck.addEventListener('click',e=>{if(swiped&&e.detail)e.stopPropagation()},true);
  }
  $('.tap-open').onclick=()=>expand(true);
  $('.expand').onclick=()=>expand(true);$('.phone-open').onclick=()=>{expand(true);resizePhone(true)};$('.exit').onclick=()=>expand(false);
  $('.size').onclick=()=>resizePhone(!viewer.classList.contains('phone'));
  if(window.ResizeObserver){observer=new ResizeObserver(fit);observer.observe($(".device-space"));screens.forEach(s=>observer.observe(s))}
  window.addEventListener('resize',fit);show(index);
  const study=scene?.matches('.print-wall') && all('[data-place]')[index];
  if(study && requested)study.scrollIntoView({block:'center',behavior:'instant'});
  if(query.get('view')==='demo'){expand(true);if(query.get('device')==='phone')resizePhone(true);previousFocus=study||$('.expand')}
 }
 return ()=>{
  if(lightFrame)cancelAnimationFrame(lightFrame);
  if(fine)hero.parentElement.removeEventListener('pointermove',light);
  disposeCRM?.();if(isLarge())expand(false);observer?.disconnect();window.removeEventListener('resize',fit);document.removeEventListener('click',click);document.removeEventListener('focusin',click);document.removeEventListener('keydown',keys);window.removeEventListener('message',message)}
}
if(!window.FLOW_OFFLINE){
 if(document.body.classList.contains('ft-crm')){
  if(window.flowSuite)window.flowSuite.startCRM(mountWorkspace);
  else mountWorkspace(document.querySelector('#crm-preview'),{lang:document.documentElement.lang,globalSearch:true});
 }else mountStudio(document,new URLSearchParams(location.search));
}

;(() => {
  const nl = document.documentElement.lang === 'nl', t = (a,b) => nl ? a : b;
  const $ = sel => document.querySelector(sel);
  const jump = el => {
    el.focus({preventScroll:true});
    el.scrollIntoView({block:'center'});
  };
  const nav = $('#navigation');
  nav?.addEventListener('click', e => {
    if (!e.target.closest('a,button')) return;
    if (nav.classList.contains('open')) $('.toggle').click();
    else nav.querySelectorAll('details[open]').forEach(menu => menu.open=false);
  });
  // This demonstration has no form submission, storage or outbound calls.
  if ($('#simulate')) {
    const job = $('#job'), when = $('#when'), send = $('#simulate');
    const office = $('.office-body'), quote = $('#quote'), reset = $('#reset');
    const owners = ['Noor Vos','Max Smit','Sam Bos'];
    const rows = [...job.options].map((option,i) => {
      const row=document.createElement('div');
      row.append(document.createElement('dt'),document.createElement('dd'));
      row.firstChild.textContent=option.text;
      row.lastChild.textContent=owners[i];
      $('#assignments').append(row);
      return row;
    });
    job.onchange = () => rows.forEach((row,i)=>row.classList.toggle('assigned',i===job.selectedIndex));
    job.onchange();
    const decision=$('#decision'), outcome=$('#outcome'), reassign=$('#reassign');
    let owner=0, quoted=false;
    const amounts=['€8.400','€1.450','€5.200'];
    function renderTask() {
      const status = quoted ? outcome.value : 'new';
      const [label, task, due, note] = {
        new: [t('Nieuwe aanvraag','New request'), t('Eva bellen','Call Eva'), when.value,
          t('Woningtype ontbreekt. Vraag dit na voordat je een offerte maakt.', 'Property type missing. Ask Eva before preparing the quote.')],
        pending: [t('Open offerte','Open quote'), t('Offerte nabellen','Check quote decision'),
          t('Over 2 werkdagen · 10:00','In 2 working days · 10:00'),
          t('Controleer eerst of Eva al heeft gereageerd.', 'Check for a reply from Eva before calling.')],
        reply: [t('Vraag ontvangen','Question received'),t('Vraag beantwoorden','Answer question'),t('Vandaag','Today'),
          t('Herinnering gestopt. Beantwoord de vraag en spreek een nieuwe datum af.', 'Reminder stopped. Answer the question and agree a new date.')],
        accept: [t('Akkoord','Accepted'),t('Installatie plannen','Schedule installation'),t('Vandaag','Today'),
          t('Herinnering gestopt. Bevestig de planning.', 'Reminder stopped. Confirm the schedule.')],
        decline: [t('Afgewezen','Declined'),t('Afgesloten','Closed'),'—',
          t('Herinnering gestopt. Geen verdere actie.', 'Reminder stopped. No further action.')]
      }[status];
      $('#job-status').textContent=job.value+' · '+label;
      $('#assignee').textContent=owners[owner];
      $('#task').textContent=task;
      $('#due').textContent=due;
      $('#quote-note').textContent=(quoted ? t('Fictieve offerte ','Sample quote ')+
        (nl?amounts[job.selectedIndex]:amounts[job.selectedIndex].replace('.',','))+' · ' : '')+note;
      decision.hidden=!quoted;
      reassign.disabled=status==='decline';
      quote.hidden=quoted;
    }
    send.onclick=()=>{
      if(send.disabled)return;
      job.disabled=when.disabled=send.disabled=true;
      owner=job.selectedIndex;
      send.firstChild.nodeValue=t('Testaanvraag ontvangen','Sample received');
      $('#rule-note').hidden=$('#waiting').hidden=true;
      $('#received').hidden=reset.hidden=false;
      renderTask();
      jump(office);
    };
    reassign.onclick=()=>{ owner=(owner+1)%owners.length; renderTask() };
    quote.onclick=()=>{quoted=true;renderTask();jump(outcome)};
    outcome.onchange=renderTask;
    reset.onclick=()=>{
      job.disabled=when.disabled=send.disabled=false;
      send.firstChild.nodeValue=t('Testaanvraag sturen','Send sample request');
      $('#rule-note').hidden=$('#waiting').hidden=false;
      $('#received').hidden=reset.hidden=quote.hidden=true;
      outcome.value='pending';
      quoted=false;
      jump(job);
    };
    const download=$('#tracker-download');
    download.hidden=false;
    download.onclick=()=>{
      const header=t('Offertenummer;Aanvraagdatum;Installatie;Woningtype;Bedrag EUR;Verantwoordelijk;Status;Volgende stap;Opvolgdatum;Laatste reactie;Herinnering gestopt',
        'Quote ID,Request date,Installation,Property type,Amount EUR,Owner,Status,Next action,Due date,Last reply,Reminder stopped');
      const url=URL.createObjectURL(new Blob(['\uFEFF'+header+'\r\n'],{type:'text/csv;charset=utf-8'}));
      const link=document.createElement('a');
      link.href=url;
      link.download=t('offerteoverzicht.csv','quote-tracker.csv');
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(()=>URL.revokeObjectURL(url),30000);
    };
  }

  const comparison=$('.cost-compare');
  if(comparison){
    const chosen=$('#chosen'), alternative=$('#alternative'), period=$('#months');
    const format=new Intl.NumberFormat(nl?'nl-NL':'en-GB',{maximumFractionDigits:0});
    const euro=n=>'€'+format.format(n);
    const scope={
      Landing:t('Eén pagina voor één aanbod en een contactlink.', 'One page for a single offer and a contact link.'),
      Business:t('Tot vijf pagina’s. Je regelt zelf het onderhoud.', 'Up to five pages. You handle upkeep.'),
      BusinessCare:t('Tot vijf pagina’s, linkcontrole, mobiele controle en 20 minuten kleine wijzigingen per maand.', 'Up to five pages, link and mobile checks and 20 minutes of minor edits per month.'),
      Website:t('Inclusief intake en een opvolgtaak voor een medewerker.', 'Includes enquiry intake and a follow-up task assigned to a team member.')
    };
    chosen.value='BusinessCare';
    alternative.value='Business';
    function price(select){
      const option=select.selectedOptions[0];
      const setup=Number(option.dataset.setup), monthly=Number(option.dataset.monthly);
      const total=setup+Number(period.value)*monthly;
      return {total,name:option.textContent,formula:euro(setup)+' + '+period.value+' × '+euro(monthly)+' = '+euro(total)};
    }
    function compare(){
      if(chosen.value===alternative.value){
        const other=this===alternative?chosen:alternative;
        other.value=other.value==='Business'?'BusinessCare':'Business';
      }
      const a=price(chosen), b=price(alternative);
      const output=comparison.querySelector('output');
      output.replaceChildren();
      for(const row of [a,b]){
        const line=document.createElement('div'), label=document.createElement('strong');
        label.textContent=row.name;
        line.append(label,document.createTextNode(row.formula));
        output.append(line);
      }
      const difference=document.createElement('p');
      difference.textContent=t('Verschil excl. btw','Difference excl. VAT')+' · '+euro(Math.abs(a.total-b.total));
      output.append(difference);
      comparison.querySelector('.plan-scope').textContent=a.name+' — '+scope[chosen.value]+' '+b.name+' — '+scope[alternative.value];
    }
    for(const input of [chosen,alternative,period]) input.addEventListener('change',compare);
    compare();
    comparison.querySelector('button').onclick=()=>{
      const a=price(chosen);
      $('#project').dispatchEvent(new CustomEvent('startbrief',{detail:{
        interest:'website',text:t('Ik wil graag meer weten over ','I’d like to discuss ')+a.name+
          ' ('+period.selectedOptions[0].textContent+', '+euro(a.total)+t(' excl. btw).',' excl. VAT).')
      }}));
    };
    comparison.hidden=false;
  }
  // Carry only a coarse source and public route. No cookies or raw referrer storage.
  const params = new URLSearchParams(location.search);
  const source = (() => {
    const tag = params.get('utm_source');
    if (['gclid','gbraid','wbraid','msclkid','dclid','fbclid'].some(key => params.has(key))) return 'unknown';
    if (params.has('utm_medium') && /^(cpc|ppc|cpm|paid.*|display|retargeting)$/i.test(params.get('utm_medium'))) return 'unknown';
    if (tag !== null) return ['partner','referral','linkedin','directory','organic'].includes(tag) ? tag : 'unknown';
    if ([...params.keys()].some(key => key.startsWith('utm_'))) return 'unknown';
    try {
      const from = new URL(document.referrer);
      const engines = ['google.com','google.nl','google.hu','google.co.uk','google.de','google.be',
        'bing.com','duckduckgo.com','search.yahoo.com','ecosia.org','search.brave.com'];
      if (from.protocol === 'https:' && engines.includes(from.hostname.replace(/^www\./,''))) return 'organic';
    } catch { /* Missing referrers stay unknown. */ }
    return 'unknown';
  })();
  const origins = ["home", "installers", "website", "webshop", "booking", "costs", "haarlem", "brief", "contact", "start", "services", "care", "solutions", "connect", "assist", "intake", "work", "products", "guide", "other"];
  const form = $('form[data-project]');
  const route=location.pathname.split('/')[2] || 'home';
  const entry = [params.get('entry'),route,'other'].find(key=>origins.includes(key));
  // Keep the link graph canonical. Attach attribution only during a real navigation.
  document.addEventListener('click', event => {
    const link=event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target) return;
    if (link.getAttribute('href').startsWith('#') || link.hasAttribute('download')) return;
    const url=new URL(link.href);
    if (url.origin !== location.origin || !/^\/(en|nl)\//.test(url.pathname)) return;
    url.searchParams.set('entry',entry);
    if (source !== 'unknown') url.searchParams.set('utm_source',source);
    else url.searchParams.delete('utm_source');
    event.preventDefault();
    location.assign(url.href);
  });
  const prices=$('.estimates');
  if(prices && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    prices.addEventListener('change',event=>{
      for(const value of event.target.closest('.estimate-panel').querySelectorAll('[data-year],[data-base]')){
        value.animate([{opacity:.55,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:220,easing:'ease-out'});
      }
    });
  }
  if (!form) return;
  const publicBrief=!!form.querySelector('#brief-note');
  const rehearsal=publicBrief && location.hostname==='127.0.0.1';
  const send = form.querySelector('button[type=submit]'), output = form.querySelector('output');
  const label = send.firstChild;
  const steps=[...form.querySelectorAll('.brief-step')];
  const back=form.querySelector('.previous'), selected=$('.folio-selection');
  const progress=form.querySelector('progress'), review=form.querySelector('.brief-review');
  const field=name=>form.elements.namedItem(name);
  const titleOf=input=>input.closest('label').querySelector('span').firstChild.textContent;
  const selection=()=>titleOf(form.querySelector(':checked'));
  const titles=[t('Startpunt','Starting point'),t('Doel','Goals'),t('Contact','Contact'),t('Controle','Review')];
  const original=[field('today').placeholder,field('change').placeholder];
  let sections=[];
  let step=0, editing=false, pending=false, previous='', key, estimate='', summary='', reviewed='';
  const configure=()=>{
    const choice=field('interest').value;
    const tools=choice==='connect', unsure=choice==='unsure';
    steps[1].querySelector('h3').textContent=tools?t('Welke tools gebruik je?', 'What tools do you use?'):
      unsure?t('Waar loop je tegenaan?', 'What’s getting in the way?'):t('Wat moet je site doen?', 'What should your site do?');
    const hints=tools&&form.dataset.project!=='installers'?
      [t('We kopiëren e-mails naar een spreadsheet.', 'We copy emails into a spreadsheet.'),t('Zet aanvragen direct in ons CRM.', 'Send new enquiries straight to our CRM.')]:
      unsure?[t('Waar verlies je tijd?', 'Where do you lose time?'),t('Wat zou een goede uitkomst zijn?', 'What would a good outcome look like?')]:original;
    field('today').placeholder=hints[0];
    field('change').placeholder=hints[1];
  };
  function add(parent,tag,text){
    const node=document.createElement(tag);node.textContent=text;parent.append(node);return node;
  }
  function reviewBrief(){
    review.replaceChildren();
    const groups=[
      [selection(),summary],
      [field('website').value,field('today').value,field('change').value],
      [field('owner').value,field('company').value,field('email').value]
    ];
    const labels=[[titles[0],t('Raming excl. btw','Estimate excl. VAT')],
      ['Website',t('Nu','Today'),t('Gewenst','Goal')],[t('Naam','Name'),t('Bedrijf','Business'),'Email']];
    sections=[];
    const lines=[];
    groups.forEach((values,index)=>{
      const rows=[];
      sections.push({heading:titles[index],rows});
      const section=add(review,'div','');
      const edit=add(section,'button',t('Wijzig','Edit'));edit.type='button';
      edit.setAttribute('aria-label',edit.textContent+' · '+titles[index]);
      edit.onclick=()=>{editing=true;showStep(index)};
      values.forEach((value,i)=>{
        if(!value.trim())return;
        const text=labels[index][i]+' · '+value.trim();
        const line=add(section,'p','');
        add(line,'small',labels[index][i]);
        add(line,'span',value.trim());
        lines.push(text);
        rows.push({label:labels[index][i],detail:value.trim()});
      });
    });
    reviewed=lines.join('\n');
  }
  function showStep(next,focus=true){
    step=next;
    $('#project').classList.toggle('brief-in-progress',step>0);
    steps.forEach((part,i)=>{part.hidden=i!==step});
    output.textContent='';
    if(step===1)configure();
    if(step===3){editing=false;reviewBrief()}
    progress.value=step+1;
    progress.previousElementSibling.textContent='0'+(step+1)+' / 04   ·   '+titles[step];
    back.hidden=step===0;
    label.nodeValue=step===3?t('Verstuur aanvraag','Send project brief'):
      editing||step===2?t('Controleer aanvraag','Review brief'):t('Verder','Continue');
    if(focus){
      const target=steps[step].querySelector('h3,legend');
      target.focus({preventScroll:true});
      const block=$('#project');
      const box=block.getBoundingClientRect();
      if(box.top<80||box.bottom>innerHeight)block.scrollIntoView({block:'start',behavior:'instant'});
    }
  }
  back.onclick=()=>{editing=false;showStep(step-1)};
  let draft='';
  $('#project').addEventListener('startbrief',({detail})=>{
    if(pending || form.classList.contains('brief-done')){
      $('#project').scrollIntoView();return;
    }
    const change=field('change');
    if(!change.value.trim() || change.value===draft){
      change.value=draft=detail.text;
      clearError(change);
    }else if(change.value.startsWith(draft) && draft){
      const revised=detail.text+change.value.slice(draft.length);
      if(revised.length<=change.maxLength){change.value=revised;draft=detail.text}
    }
    field('interest').value=detail.interest;
    clearError(form.querySelector(':checked'));
    estimate=summary='';
    selected.hidden=true;
    editing=false;
    $('#project').hidden=false;
    showStep(1);
  });
  const handoff=event=>{
    event.preventDefault();
    if(pending)return;
    const panel=event.currentTarget.closest('[data-plan]');
    const plan=panel.dataset.plan;
    const care=!!panel.querySelector('input:checked');
    estimate=plan+(care?' + Care':'');
    field('interest').value=['Intake','Connect'].includes(plan)?'connect':plan==='Custom'?'unsure':'website';
    const amounts=panel.querySelectorAll('dd');
    summary=panel.querySelector('h3').textContent+(care?t(' met onderhoud',' with maintenance'):'')+' · '+
      (amounts.length?amounts[0].textContent+' + '+amounts[1].textContent+t('/mnd','/mo')+' · '+
        panel.querySelector('[data-year]').textContent+t(' eerste jaar',' year one'):t('Op aanvraag','By quote'));
    selected.textContent=summary+t(' · excl. btw',' · excl. VAT');
    selected.hidden=false;
    clearError(form.querySelector(':checked'));
    editing=false;
    $('#project').hidden=false;
    showStep(1);
    $('#project').scrollIntoView({behavior:'instant'});
  };
  const links=document.querySelectorAll('.estimate-panel .quote-action a');
  links.forEach(link=>link.addEventListener('click',handoff));
  form.addEventListener('change',e=>{
    if(e.target.name==='interest'){estimate='';summary='';selected.hidden=true}
  });
  if(publicBrief && form.dataset.project==='brief'){
    const plan=params.get('plan');
    if(['Landing','Business','Website','Connect','Intake','Custom'].includes(plan)){
      const labels={"care": ["Websiteonderhoud", "Site maintenance"], "hosting": ["Hosting en domein", "Hosting and domain"], "booking": ["Online boeken", "Appointment booking"], "shop": ["Webshop", "Online shop"], "brand": ["Visuele identiteit", "Brand identity"], "app": ["Webapplicatie", "Web application"], "ai": ["AI-implementatie", "AI implementation"], "reporting": ["Data en rapportage", "Data and reporting"], "crm": ["CRM-inrichting", "CRM implementation"], "automation": ["Extra automatisering", "Additional automation"], "integration": ["Extra koppeling", "Additional integration"], "support": ["Extra ondersteuning", "Extended support"], "custom": ["Maatwerksoftware", "Custom development"], "cloud": ["Flowtus CRM \u00b7 interesse in demo", "Flowtus CRM \u00b7 demo interest"], "workflow": ["Flowtus Automate \u00b7 interesse in demo", "Flowtus Automate \u00b7 demo interest"], "launch": ["Launch", "Launch"], "grow": ["Grow", "Grow"], "scale": ["Scale", "Scale"], "enterprise": ["Enterprise", "Enterprise"]};
      const extras=[...new Set(params.getAll('extra'))].filter(k=>Object.hasOwn(labels,k));
      const scopes=extras.map(k=>labels[k][nl?0:1]);
      const care=extras.includes('care')&&['Landing','Business'].includes(plan);
      estimate=plan+(care?' + Care':'');
      const connect=['Connect','Intake'].includes(plan)||extras.some(k=>['crm','automation','integration','workflow'].includes(k));
      const website=plan!=='Custom'||extras.some(k=>['shop','booking','launch'].includes(k));
      field('interest').value=connect?'connect':website?'website':'unsure';
      if(scopes.length && !field('change').value)
        field('change').value=t('Ik wil graag meer weten over ','I’d like to discuss ')+scopes.join(', ')+'.';
      selected.textContent=summary=t('Startpunt · ','Starting point · ')+[plan,...scopes].join(' · ');
      const language=document.querySelector('.actions [hreflang]:not([aria-current])');
      if(language){
        const url=new URL(language.href);
        url.searchParams.set('plan',plan);
        for(const extra of extras)url.searchParams.append('extra',extra);
        language.href=url.href;
      }
      selected.hidden=false;
    }
  }
  showStep(0,false);

  // Show corrections in the form so the person can edit without losing context.
  const clearError=input=>{
    const row=input.type==='radio'?input.closest('fieldset'):input.closest('label');
    row.querySelector('.brief-error')?.remove();
    for(const field of row.querySelectorAll('[aria-invalid]')){
      field.removeAttribute('aria-invalid');
      field.removeAttribute('aria-describedby');
    }
  };
  form.addEventListener('input',e=>clearError(e.target));
  form.noValidate=true;
  send.disabled=false;

  form.onsubmit = async event => {
    event.preventDefault();
    if (pending) return;
    let first;
    for(const field of steps[step].querySelectorAll('input[required],textarea[required]')){
      if(field.type==='radio' && field!==form.elements.interest[0])continue;
      clearError(field);
      const emailOK=field.type!=='email'||/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(field.value);
      if(field.validity.valid && emailOK && field.value.trim())continue;
      const radio=field.type==='radio';
      const row=field.closest(radio?'fieldset':'label');
      const message=document.createElement('span');
      message.className='brief-error';
      message.id='brief-error-'+field.name;
      message.textContent=radio?t('Kies een startpunt.','Choose a starting point.'):
        field.type==='email'?t('Vul een geldig e-mailadres in.','Enter a valid email address.'):
        t('Vul dit veld in.','Please complete this field.');
      row.append(message);
      for(const input of radio?form.elements.interest:[field]){
        input.setAttribute('aria-invalid','true');
        input.setAttribute('aria-describedby',message.id);
      }
      first??=field;
    }
    if(first){
      first.focus({preventScroll:true});
      // Reveal the question and its error as a group when they fit above the fold.
      const progressRow=progress.parentElement;
      const top=progressRow.getBoundingClientRect().top;
      const bottom=first.closest(first.type==='radio'?'fieldset':'label').getBoundingClientRect().bottom;
      const edge=($('.mast')?.getBoundingClientRect().bottom||0)+16;
      if(top<edge||bottom>innerHeight-12){
        if(bottom-top<=innerHeight-edge-12)window.scrollBy({top:top-edge,behavior:'instant'});
        else first.scrollIntoView({block:'center',behavior:'instant'});
      }
      return;
    }
    if(step<3){showStep(editing?3:step+1);return}
    const data = Object.fromEntries(new FormData(form));
    const body = JSON.stringify({...data,kind:'project',page:form.dataset.project,entry,estimate,
      lang:nl?'nl':'en',source});
    if (body!==previous) {key=crypto.randomUUID();previous=body}
    pending=true;
    for (const el of form.querySelectorAll('input,textarea,button')) el.disabled=true;
    label.nodeValue=t('Bezig…','Sending…');
    output.textContent='';
    let receipt;
    try {
      const response=await fetch('/intake',{method:'POST',headers:{'Content-Type':'application/json','Idempotency-Key':key},
        body,signal:AbortSignal.timeout(10000)});
      if (!response.ok) throw new Error(String(response.status));
      const {id} = await response.json();
      if(typeof id!=='string'||!/^[a-f0-9]{20}$/.test(id))throw new Error();
      // Once storage confirms, even a presentation error must leave a usable receipt.
      receipt=t('Referentie · ','Reference · ')+id;
      links.forEach(link=>{
        link.removeEventListener('click',handoff);
        link.addEventListener('click',e=>{e.preventDefault();$('#project').scrollIntoView()});
        link.firstChild.nodeValue=t('Bekijk ontvangstbewijs','View receipt');
      });
      $('#project').classList.remove('brief-in-progress');
      const intro=$('.brief-intro');
      const title=intro.querySelector('#brief-heading');
      title.textContent=t('Bedankt, ','Thank you, ')+data.owner.trim().split(/\s+/)[0]+'.';
      intro.querySelector('p').textContent=t('Bewaar een kopie van je aanvraag voor ','Keep a copy of your brief for ')+data.company.trim()+'.';
      form.removeAttribute('aria-describedby');
      form.replaceChildren();
      form.classList.add('brief-done');
      const mark=add(form,'div','');mark.className='done-mark';
      mark.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 13l5 5L20 6"/></svg>';
      const heading=add(form,title.tagName==='H1'?'h2':'h3',publicBrief&&!rehearsal?t('Aanvraag ontvangen','Brief received'):t('Lokaal ontvangen','Brief received locally'));
      heading.tabIndex=-1;
      output.replaceChildren();
      add(output,'span',t('Referentie','Reference'));
      add(output,'code',id);
      form.append(output);
      const note=publicBrief && !rehearsal ? t(
        'Je aanvraag staat in onze inbox. Bewaar je referentie. Je hebt nog niets besteld.',
        'Your brief is in our inbox. Keep your reference for any follow-up. No order has been placed.'
      ) : t('Dit is een lokale test. Er is niets gemaild of besteld.',
        'This is a local preview. No email was sent or order placed.');
      add(form,'p',note);
      const print=add(form,'button',t('Bekijk en bewaar als PDF','Preview and save as PDF'));
      print.type='button';print.className='primary';
      print.onclick=()=>reviewDocument({
        title:t('Projectaanvraag','Project brief'),subject:data.company,caption:publicBrief&&!rehearsal?'Flowtus':t('Lokale preview','Local preview'),
        reference:receipt,sections,foot:note,demo:!publicBrief||rehearsal
      },print);
      const download=add(form,'button',t('Download als tekst','Download text file'));
      download.type='button';download.className='plain-download';
      download.onclick=()=>{
        const a=document.createElement('a');
        a.href=URL.createObjectURL(new Blob(['Flowtus · '+receipt+'\n\n'+reviewed+'\n\n'+note],{type:'text/plain;charset=utf-8'}));
        a.download='Flowtus-'+id+'.txt';document.body.append(a);a.click();a.remove();
        setTimeout(()=>URL.revokeObjectURL(a.href),10000);
      };
      if(!publicBrief){
        const portal=add(form,'a',t('Al een uitnodiging? Open je project ↗','Already invited? Open your project ↗'));
        portal.href=nl?'/nl/project':'/en/project';
      }
      heading.focus({preventScroll:true});
      $('#project').scrollIntoView({block:'start'});
    } catch (error) {
      if(receipt){
        form.classList.add('brief-done');
        form.removeAttribute('aria-describedby');
        output.textContent=t('Aanvraag ontvangen. ','Brief received. ')+receipt;
        form.replaceChildren(output);
        jump(output);
        return;
      }
      pending=false;
      for(const el of form.querySelectorAll('input,textarea,button')) el.disabled=false;
      label.nodeValue=t('Opnieuw proberen','Try again');
      output.textContent=error.message==='429' ? t('Wacht even en probeer het opnieuw.', 'Please wait a minute and try again.') :
        t('Geen bevestiging ontvangen. Je antwoorden staan er nog. Probeer opnieuw.', 'We couldn’t confirm receipt. Your answers are still here. Try again.');
      jump(output);
    }
  };
})();

;(() => {
  const $ = sel => document.querySelector(sel);
  for (const menu of document.querySelectorAll('.mast .fly')) {
    const links = [...menu.querySelectorAll('a')];
    const objects = [...menu.querySelectorAll('[data-art]')];
    const initial = menu.querySelector('[aria-current=page]') || links[0];
    const summary = menu.querySelector('summary');
    function preview(link) {
      links.forEach(item => item.classList.toggle('is-preview', item === link));
      const art=link.dataset.preview || initial.dataset.preview;
      objects.forEach(item => item.classList.toggle('is-preview', item.dataset.art === art));
    }
    for (const link of links) {
      link.addEventListener('focus', () => preview(link));
      link.addEventListener('pointerenter', () => preview(link));
    }
    menu.addEventListener('focusout', event => {
      if(event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open=false;
    });
    menu.addEventListener('keydown', event => {
      const i = links.indexOf(event.target);
      if (!menu.open && !['ArrowDown','ArrowUp'].includes(event.key)) return;
      const next = {ArrowDown:i+1, ArrowUp:i < 0 ? -1 : i-1, Home:0, End:-1}[event.key];
      if (next === undefined || event.altKey || event.metaKey || event.ctrlKey) return;
      event.preventDefault();
      menu.open = true;
      links[next % links.length].focus();
    });
    menu.addEventListener('toggle', () => {
      if (!menu.open) preview(initial);
      else if (matchMedia('(max-width:850px)').matches) summary.scrollIntoView({block:'nearest'});
    });
    preview(initial);
  }
  const letter=$('[data-scenario]');
  if (!letter) return;
  const nl = document.documentElement.lang === 'nl';
  const t = (a,b) => nl ? a : b;
  const motion = matchMedia('(prefers-reduced-motion:no-preference)');
  const cards = [...document.querySelectorAll('.offering')];
  const inventory=cards.length?cards:[...$('#inventory').content.children];
  const services = new Map(inventory.map(card=>[card.dataset.key,card]));
  const name = key => services.get(key).querySelector('strong').textContent;
  const showPage=cards.length?gallery():null;
  function gallery(){
    const controls = $('.gallery-nav');
    const size=6;
    let first = 0;
    function showPage(index, animate=true){
      first = Math.floor(((index + cards.length) % cards.length)/size)*size;
      const number = n=>String(n).padStart(2,'0');
      controls.querySelector('span').textContent = number(first/size+1)+' / '+number(Math.ceil(cards.length/size));
      cards.forEach((card,i)=>{
        card.hidden=i<first || i>=first+size;
        if(card.hidden) card.open=false;
        else if(animate && motion.matches) card.animate([
          {opacity:.25,transform:'translateY(12px)'},{opacity:1,transform:'none'}
        ],{duration:280,delay:(i-first)*45,fill:'backwards',easing:'ease-out'});
      });
    }
    const shift = direction=>showPage(first+direction*size);
    controls.querySelector('button').onclick=()=>shift(-1);
    controls.querySelector('button:last-child').onclick=()=>shift(1);
    const shelf=$('.service-shelf');
    let start;
    shelf.addEventListener('pointerdown',e=>{
      if(e.isPrimary && e.pointerType==='touch')start=[e.clientX,e.clientY];
    });
    shelf.addEventListener('pointercancel',()=>start=null);
    shelf.addEventListener('pointerup',e=>{
      if(!start||!e.isPrimary)return;
      const dx=e.clientX-start[0],dy=e.clientY-start[1];
      start=null;
      if(Math.abs(dx)>Math.max(46,Math.abs(dy)*1.5)){
        shift(dx<0?1:-1);
        shelf.addEventListener('click',ev=>{if(ev.detail)ev.preventDefault()},
          {capture:true,once:true,signal:AbortSignal.timeout(240)});
      }
    });
    showPage(0,false);
    return showPage;
  }

  const choices = {
    business: t(['een restaurant','een winkel','een installatiebedrijf','een salon','een studio','een ander bedrijf'],
                ['a restaurant','a shop','an installation firm','a salon','a design studio','another business']),
    goal: t(['online reserveren','een offerte aanvragen','een afspraak boeken','online bestellen','sneller antwoord krijgen','een gesprek plannen'],
            ['book a table online','request a quote','make an appointment','order online','get a faster reply','book a call'])
  };
  const goals = [['web','calendar','auto'],['web','crm'],['web','calendar'],['web','shop'],['crm','auto'],['web','calendar']];
  // Landing pages offer editable examples. A blank home letter implies no choices.
  const scenarios={
    installers:[2,1], webshop:[1,3], booking:[3,2],
    website:[4,5], haarlem:[0,0], costs:[1,1]
  };
  const [business,goal]=scenarios[letter.dataset.scenario] || [null,null];
  const state={business,goal};
  const values=key=>key==='goal' && state.business===3 && !nl
    ? choices.goal.map((v,i)=>i===2?'book a visit':v) : choices[key];
  const choice=key=>values(key)[state[key]];
  const suggestion=()=>letter.dataset.scenario==='installers' && state.goal===1
    ? ['links','crm','auto'] : goals[state.goal];
  const selected=new Set(suggestion());
  let edited=false;
  const picker=$('.picker'), list=$('[data-options]');
  const footer=$('.plan-save');
  const fields=[...document.querySelectorAll('[data-choice]')];
  const label=key=>key==='web'?'Website':key==='crm'?'CRM':name(key);
  function render(){
    $('[data-audience]').textContent=state.business===0?t('gasten','guests'):t('klanten','customers');
    for(const field of fields){
      const value=choice(field.dataset.choice)||field.dataset.placeholder;
      field.classList.toggle('is-empty',!choice(field.dataset.choice));
      field.querySelector('span').textContent=value;
      field.setAttribute('aria-label',field.dataset.title+' '+value);
    }
    const example=!edited && state.goal===null;
    $('[data-setup-title]').textContent=example?t('Voorbeeld','Example setup'):t('Jouw keuze','Your setup');
    const items=[];
    for(const key of example?goals[0]:selected){
      const item=document.createElement('span');
      item.append(services.get(key).querySelector('.instrument').cloneNode(),label(key));
      // Attach a turn to the previous row so wrapped labels set its height.
      if(items.length%3)item.prepend($('#cable').content.cloneNode(true));
      else if(items.length)items.at(-1).append($('#bend').content.cloneNode(true));
      items.push(item);
    }
    if(!items.length)items.push(t('Help me kiezen','Help me decide'));
    $('.modules').replaceChildren(...items);
    cards.forEach(card=>{
      const added=selected.has(card.dataset.key);
      card.querySelector('.include').textContent=added?t('In je project ✓','In your project ✓'):t('Toevoegen +','Add to project +');
    });
  }
  cards.forEach(card=>card.querySelector('.include').onclick=()=>{
    selected.add(card.dataset.key);
    edited=true;
    render();
    $('.edit-plan').focus({preventScroll:true});
    $('#letter').scrollIntoView();
  });
  function option(value,action,pressed){
    const button=document.createElement('button');
    button.type='button';
    button.textContent=value;
    if(pressed!==undefined)button.setAttribute('aria-pressed',String(pressed));
    button.onclick=action;
    list.append(button);
    return button;
  }
  function prepare(title){
    $('#pick-title').textContent=title;
    footer.hidden=true;
    list.replaceChildren();
    list.scrollTop=0;
    picker.scrollTop=0;
  }
  // On wide screens the same picker occupies the illustration column. The
  // service editor and narrow screens use native modal focus containment.
  const wide = matchMedia('(min-width:851px)');
  const photos = ['lardod','velocb','hammer','norad','web','auto'];
  const goalMarks = ['calendar','quote','calendar','shop','mail','support'];
  let opener;
  const stationery=letter.querySelector('.stationery');
  const paper=[stationery.firstElementChild,stationery.querySelector('.post')];
  function arrangeLetter(update) {
    if(!motion.matches || !wide.matches) return update();
    const positions=()=>paper.map(el=>el.getBoundingClientRect());
    const before=positions();
    update();
    const after=positions();
    paper.forEach((el,i)=>{
      const a=before[i], b=after[i];
      if(!b.width || (a.x===b.x && a.y===b.y && a.width===b.width))return;
      const dx=a.x-b.x+(a.width-b.width)/2;
      const dy=a.y-b.y+(a.height-b.height)/2;
      el.animate([
        {transform:`translate(${dx}px,${dy}px) scale(${a.width/b.width})`},
        {transform:'none'}
      ],{duration:340,easing:'cubic-bezier(.2,.8,.25,1)'});
    });
  }
  function dismiss(restore=true) {
    if (!picker.open) return;
    arrangeLetter(()=>picker.close());
    if (restore) opener?.focus({preventScroll:true});
    opener?.setAttribute('aria-expanded','false');
    opener = null;
  }
  $('[data-dismiss]').onclick=()=>dismiss();
  picker.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
  picker.addEventListener('click',e=>{
    if(e.target!==picker || !picker.matches(':modal'))return;
    const rect=picker.getBoundingClientRect();
    if(e.clientX<rect.left || e.clientX>rect.right || e.clientY<rect.top || e.clientY>rect.bottom)dismiss();
  });
  document.addEventListener('click',e=>{
    if(opener && !picker.contains(e.target) && !e.target.closest('[data-choice]'))dismiss(false);
  },true);
  letter.addEventListener('keydown',e=>{
    if(opener && e.key==='Escape'){e.preventDefault();dismiss();return}
    if(!list.contains(e.target) || !opener)return;
    const i=[...list.children].indexOf(e.target);
    const next={ArrowDown:i+1,ArrowUp:i-1,Home:0,End:-1}[e.key];
    if(next===undefined)return;
    e.preventDefault();
    list.children[(next+list.children.length)%list.children.length].focus();
  });
  document.addEventListener('focusin', e=>{
    // WebKit can focus the enclosing main between pointerdown and click.
    // Wait for that click before moving either phrase under the pointer.
    if(opener && !e.target.contains(picker) && !picker.contains(e.target) && !fields.includes(e.target))dismiss(false);
  });
  wide.addEventListener('change',()=>{if(opener)dismiss()});
  for(const field of fields){
    field.dataset.placeholder=field.querySelector('span').textContent;
    field.dataset.title=field.getAttribute('aria-label');
    field.onclick=()=>{
      if(opener===field){dismiss();return}
      opener?.setAttribute('aria-expanded','false');
      const key=field.dataset.choice;
      prepare(field.dataset.title);
      opener=field;
      field.setAttribute('aria-expanded','true');
      picker.dataset.kind=key;
      values(key).forEach((value,i)=>{
        const button=option(value,()=>{
          state[key]=i;
          if(key==='goal'&&!edited){
            selected.clear();
            suggestion().forEach(k=>selected.add(k));
          }
          render();
          dismiss();
          if(motion.matches)field.querySelector('span').animate([
            {opacity:.4,transform:'translateY(4px)'},{opacity:1,transform:'none'}
          ],{duration:210,easing:'ease-out'});
        },i===state[key]);
        if(key==='business'){
          const image=document.createElement('img');
          image.alt='';
          image.src='/art/'+photos[i]+'.webp';
          button.prepend(image);
        }else{
          const mark=document.createElement('span');
          mark.className='instrument';
          mark.setAttribute('aria-hidden','true');
          mark.dataset.art=goalMarks[i];
          button.prepend(mark);
        }
      });
      if(wide.matches){
        if(!picker.open)arrangeLetter(()=>picker.show());
        const rect=stationery.getBoundingClientRect();
        if(rect.top<92 || rect.bottom>innerHeight)
          stationery.scrollIntoView({block:rect.height>innerHeight-100?'start':'center',behavior:motion.matches?'smooth':'instant'});
      }else picker.showModal();
      list.children[state[key]??0].focus({preventScroll:true});
      if(!wide.matches)list.children[state[key]??0].scrollIntoView({block:'nearest',behavior:'instant'});
    };
  }
  $('.edit-plan').onclick=()=>{
    dismiss(false);
    delete picker.dataset.kind;
    prepare(t('Kies je diensten','Choose your services'));
    const draft=new Set(!edited && state.goal===null?goals[0]:selected);
    footer.hidden=false;
    const updateCount=()=>footer.querySelector('span').textContent=draft.size+t(' gekozen',' selected');
    updateCount();
    for(const key of services.keys()){
      const button=option(name(key),()=>{
        if(draft.has(key))draft.delete(key);
        else draft.add(key);
        button.setAttribute('aria-pressed',String(draft.has(key)));
        updateCount();
      },draft.has(key));
      button.prepend(services.get(key).querySelector('.instrument').cloneNode());
    }
    if(edited && state.goal!==null)option(t('Gebruik het advies','Use suggested setup'),()=>{
      edited=false;
      selected.clear();
      suggestion().forEach(k=>selected.add(k));
      render();
      picker.close();
    });
    footer.querySelector('button').onclick=()=>{
      edited=true;
      selected.clear();
      draft.forEach(k=>selected.add(k));
      render();
      picker.close();
    };
    picker.showModal();
    list.firstChild.focus();
  };
  render();

  const brief=$('#project');
  function reveal(hash){
    if(cards.length&&(hash==='#services'||hash==='#solutions')) $('.options').open=true;
    if(hash==='#project') brief.hidden=false;
    const card=cards.find(c=>'#'+c.id===hash);
    if(card){
      $('.service-index').open=false;
      showPage(cards.indexOf(card),false);
      card.open=true;
      card.querySelector('summary').focus({preventScroll:true});
      card.scrollIntoView({block:'start'});
    }
  }
  if(cards.length)brief.hidden=true;
  reveal(location.hash);
  window.addEventListener('hashchange',()=>reveal(location.hash));
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href^="#"]');
    if(a&&!a.hasAttribute('data-book-inline')&&!e.metaKey&&!e.ctrlKey) reveal(a.hash);
  },true);
  $('[data-write]').onclick = e => {
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    const lines=[];
    if(choice('business'))lines.push(t('Ik heb ','I run ')+choice('business')+'.');
    if(choice('goal'))lines.push(t('Ik wil dat klanten ','I want customers to ')+choice('goal')+'.');
    if(selected.size)lines.push(t('Diensten','Services')+' — '+[...selected].map(label).join(' + '));
    brief.hidden=false;
    if(!lines.length&&!e.currentTarget.hasAttribute('data-book-inline')){
      brief.scrollIntoView();
      brief.querySelector('.brief-step:not([hidden]) :is(legend,h3)')?.focus({preventScroll:true});
      return;
    }
    const interest=!selected.size?'unsure':['web','shop','apps','brand'].some(key=>selected.has(key))?'website':'connect';
    brief.dispatchEvent(new CustomEvent('startbrief',{detail:{interest,text:lines.join(' '),inline:e.currentTarget.hasAttribute('data-book-inline')}}));
  };
})();

;(() => {
  const estimate = document.querySelector('.estimate-tool');
  if(estimate){
    const receipt=estimate.querySelector('.glass-estimate');
    const summary=document.createElement('button');
    summary.type='button';
    summary.className='quick-total';
    const jump=()=>{
      receipt.tabIndex=-1;
      receipt.focus({preventScroll:true});
      receipt.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    };
    summary.onclick=jump;
    estimate.querySelector('.estimate-heading').after(summary);
    const total=receipt.querySelector('output');
    const update=()=>summary.textContent=receipt.querySelector('.total-label').textContent+' · '+total.textContent+' ↓';
    new MutationObserver(update).observe(total,{childList:true,subtree:true,characterData:true});
    update();
    const compare=document.querySelector('.cost-compare #months');
    if(compare){
      estimate.addEventListener('change',e=>{
        if(e.target.name==='term'&&compare.value!==e.target.value){
          compare.value=e.target.value;
          compare.dispatchEvent(new Event('change',{bubbles:true}));
        }
      });
      compare.addEventListener('change',()=>{
        const term=estimate.querySelector('[name=term][value="'+compare.value+'"]');
        if(term&&!term.checked)term.click();
      });
    }
  }
})();

// Let the glass stack follow a horizontal swipe. The radios still own package
// selection, support choices and the URL. Vertical gestures belong to the page.
;(() => {
  const options = [...document.querySelectorAll('.offer-picker input[name=bundle]')];
  if(options.length<2)return;
  const motion=matchMedia('(prefers-reduced-motion:no-preference)');
  for (const stack of document.querySelectorAll('.offer-panels .glass-layers')) {
    let drag;
    stack.addEventListener('pointerdown', e=>{
      if(!e.isPrimary || e.button!==0)return;
      drag={id:e.pointerId,x:e.clientX,y:e.clientY,last:e.clientX,time:e.timeStamp,speed:0};
    });
    stack.addEventListener('pointermove', e=>{
      if(drag?.id!==e.pointerId)return;
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(!drag.active){
        if(Math.abs(dy)>7&&Math.abs(dy)>Math.abs(dx)){drag=null;return}
        if(Math.abs(dx)<7)return;
        drag.active=true;
        stack.setPointerCapture(e.pointerId);
      }
      drag.speed=(e.clientX-drag.last)/Math.max(e.timeStamp-drag.time,1);
      drag.time=e.timeStamp;
      drag.last=e.clientX;
      stack.style.translate=dx+'px 0';
    });
    function settle(e){
      // Moving capture to the SVG releases the child path that first received the touch.
      if(drag?.id!==e.pointerId || (e.type==='lostpointercapture' && e.target!==stack))return;
      const d=drag;
      drag=null;
      if(!d.active)return;
      const dx=d.last-d.x;
      stack.style.translate='';
      if(e.type==='pointerup'&&(Math.abs(dx)>44||(e.timeStamp-d.time<80&&Math.abs(d.speed)>.52))){
        const i=options.findIndex(input=>input.checked);
        options[(i+(dx<0?1:-1)+options.length)%options.length].click();
      }else if(motion.matches){
        stack.animate([{translate:dx+'px 0'},{translate:'0px 0'}],{duration:155,easing:'ease-out'});
      }
    }
    for(const type of ['pointerup','pointercancel','lostpointercapture'])stack.addEventListener(type,settle);
  }
  const cue=document.createElement('span');
  cue.className='stack-hint';
  cue.textContent=document.documentElement.lang==='nl'?'↔  Veeg om pakketten te vergelijken':'↔  Swipe to compare packages';
  document.querySelector('.offer-picker').after(cue);
})();

;(() => {
  const prices=document.querySelector('.cost-grid');
  if(!prices)return;
  const table=prices.querySelector('table');
  const open=document.createElement('button');
  open.type='button';
  open.className='all-prices';
  open.textContent=document.documentElement.lang==='nl'?'Alle prijzen vergelijken':'Compare all prices';
  table.id='all-rates';
  open.setAttribute('aria-controls',table.id);
  const mobile=matchMedia('screen and (max-width:680px)');
  const display=expanded=>{
    open.setAttribute('aria-expanded',String(expanded));
    table.hidden=!expanded;
  };
  prices.prepend(open);
  open.onclick=()=>display(table.hidden);
  mobile.addEventListener('change',()=>display(!mobile.matches));
  display(!mobile.matches);
})();

;(() => {
  const nl = document.documentElement.lang === 'nl';
  const t = (en, dutch) => nl ? dutch : en;
  const zoom = document.querySelector('#zoom-gift');
  if (zoom) {
    const view = zoom.closest('.winter-window');
    const art = view.querySelector('.winter-art');
    const controls = view.querySelector('.winter-controls');
    const choices = [...view.querySelectorAll('[data-side]')];
    const inside = art.querySelector('.inside');
    const update = (settle=false) => {
      view.classList.toggle('settling',settle===true);
      const percent = zoom.valueAsNumber;
      const radius = 73 * percent / 100;
      inside.style.clipPath = 'circle(' + radius + '% at 50% 49%)';
      view.style.setProperty('--pos',percent+'%');
      choices.forEach(button => button.setAttribute('aria-pressed',String(Number(button.dataset.side)===percent)));
      zoom.setAttribute('aria-valuetext',percent===0?choices[0].textContent:percent===100?choices[1].textContent:percent+'% '+choices[1].textContent);
    };
    zoom.addEventListener('input',update);
    choices.forEach(button=>button.onclick=()=>{zoom.value=button.dataset.side;update(true)});
    // The full photo accepts a horizontal thumb gesture. Vertical browsing stays native.
    let drag;
    art.addEventListener('pointerdown',e=>{
      if(!e.isPrimary||e.button!==0)return;
      drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:zoom.valueAsNumber,width:art.clientWidth};
      art.setPointerCapture(e.pointerId);
    });
    art.addEventListener('pointermove',e=>{
      if(!drag||drag.id!==e.pointerId)return;
      const dx=e.clientX-drag.x;
      if(!drag.active){
        if(Math.abs(e.clientY-drag.y)>Math.abs(dx)&&Math.abs(e.clientY-drag.y)>6){drag=null;return}
        if(Math.abs(dx)<6)return;
        drag.active=true;
      }
      zoom.value=drag.start+100*dx/(drag.width*.72);
      update();
    });
    const finish=e=>{
      if(!drag||e.pointerId!==drag.id)return;
      if(e.type!=='pointerup')zoom.value=drag.start;
      else if(drag.active)zoom.value=zoom.valueAsNumber>=50?100:0;
      else zoom.value=drag.start>=50?0:100;
      drag=null;
      update(true);
    };
    for(const kind of ['pointerup','pointercancel','lostpointercapture'])art.addEventListener(kind,finish);
    controls.hidden=false;
    update();
  }
  const compact = matchMedia('screen and (max-width:760px)');
  const panels=[
    ['#plan.planner',t('Get a project recommendation','Krijg advies over je project')],
    ['.cost-compare',t('Compare two websites','Vergelijk twee websites')],
    ['main:has(.estimate-tool) #letter',t('Build your own project','Stel je project samen')]
  ];
  for (const [selector,label] of panels) {
    const panel=document.querySelector(selector);
    if(!panel)continue;
    if(!panel.id)panel.id='compare-offers';
    const button=document.createElement('button');
    button.type='button';
    button.className='compact-chapter';
    button.setAttribute('aria-controls',panel.id);
    button.textContent=label;
    panel.before(button);
    let open=false;
    const sync=()=>{
      if(location.hash && panel.contains(document.getElementById(location.hash.slice(1))))open=true;
      panel.classList.toggle('quiet-panel',compact.matches&&!open);
      button.hidden=!compact.matches;
      button.setAttribute('aria-expanded',String(open));
    };
    button.onclick=()=>{
      if(open&&location.hash&&panel.contains(document.getElementById(location.hash.slice(1)))){
        history.replaceState(history.state,'',location.pathname+location.search);
      }
      open=!open;
      sync();
    };
    window.addEventListener('hashchange',()=>{
      sync();
      if(location.hash==='#'+panel.id)panel.scrollIntoView({block:'start',behavior:'instant'});
    });
    compact.addEventListener('change',sync);
    sync();
  }
})();

;(() => {
  const nl = document.documentElement.lang === 'nl';
  const t = (dutch, english) => nl ? dutch : english;
  const flow = document.querySelector('.flow-scene');
  if(flow){
    const steps = [...flow.querySelectorAll('li')];
    const control = flow.querySelector('[data-run]');
    const reset = flow.querySelector('.flow-caption button');
    const status = flow.querySelector('[role=status]');
    let step = -1, timer;
    function display() {
      steps.forEach((li,i)=>li.classList.toggle('lit',i===step));
      control.querySelector('span').textContent = timer ? control.dataset.pause :
        step===steps.length-1 ? control.dataset.again : step<0 ? control.dataset.run : t('Verder','Resume');
      status.textContent = step<0 ? '' : steps[step].querySelector('h2').textContent;
      flow.dataset.step=String(step);
    }
    function advance() {
      step=(step+1)%steps.length;
      timer=step===steps.length-1 ? null : setTimeout(advance,2400);
      display();
    }
    control.onclick=()=>{
      if(!timer)return advance();
      clearTimeout(timer);
      timer=null;
      display();
    };
    reset.onclick=()=>{clearTimeout(timer); timer=null; step=-1; display();};
    control.hidden=reset.hidden=false;
    display();
  }

})();

// Let the existing comparison stay the source of the amounts and handoff.
// The extra marks are decorative, scaled against the more expensive option.
;(() => {
  const panel = document.querySelector('.cost-compare');
  if (!panel) return;
  const output = panel.querySelector('output');
  function compareSizes() {
    const months = Number(panel.querySelector('#months').value);
    const totals = ['chosen','alternative'].map(id => {
      const row = panel.querySelector('#'+id).selectedOptions[0].dataset;
      return Number(row.setup) + months * Number(row.monthly);
    });
    output.querySelectorAll('div').forEach((row,i)=>{
      row.style.setProperty('--extent',totals[i] / Math.max(...totals) * 100 + '%');
    });
  }
  panel.addEventListener('change',compareSizes);
  compareSizes();

  // Keep the original bilingual options and change events as the only source
  // of pricing, automatic alternative selection and the brief handoff.
  const fields=panel.querySelector('.compare-fields');
  const dialog=document.createElement('dialog');
  if(!dialog.showModal)return;
  const nl=document.documentElement.lang==='nl';
  const t=(a,b)=>nl?a:b;
  const money=new Intl.NumberFormat(nl?'nl-NL':'en-GB',{style:'currency',currency:'EUR',maximumFractionDigits:0});
  const price=n=>money.format(Number(n));
  const controls=[...fields.querySelectorAll('select')];
  const months=panel.querySelector('#months');
  const labels=new Map(controls.map(el=>[el,el.labels[0].firstChild.textContent.trim()]));
  const art={Landing:'web',Business:'business',BusinessCare:'business',Website:'web'};
  function symbol(value){
    const mark=document.createElement('span');
    mark.className='instrument';
    mark.dataset.art=art[value];
    mark.setAttribute('aria-hidden','true');
    if(value==='BusinessCare'||value==='Website'){
      const badge=mark.cloneNode();
      badge.dataset.art=value==='BusinessCare'?'support':'crm';
      mark.append(badge);
    }
    return mark;
  }
  function button(){
    const node=document.createElement('button');
    node.type='button';
    return node;
  }
  function select(el,value){
    if(el.value===value)return;
    const other=controls.find(input=>input!==el && input!==months);
    // Comparing against the opposite choice swaps the columns, keeping both plans.
    if(el!==months && other.value===value)other.value=el.value;
    el.value=value;
    el.dispatchEvent(new Event('change',{bubbles:true}));
  }

  dialog.className='plan-list';
  dialog.id='plan-list';
  dialog.setAttribute('aria-labelledby','plan-list-title');
  dialog.innerHTML='<div class="plan-list-head"><h3 id="plan-list-title"></h3></div><div class="plan-list-options"></div><small></small>';
  const close=button();
  close.setAttribute('aria-label',t('Sluiten','Close'));
  close.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>';
  dialog.firstChild.append(close);
  dialog.lastChild.textContent=t('Richtprijzen excl. btw','Indicative prices excluding VAT');
  panel.append(dialog);
  const list=dialog.querySelector('.plan-list-options');
  let trigger;
  function dismiss(){
    dialog.close();
    trigger.setAttribute('aria-expanded','false');
    trigger.focus({preventScroll:true});
  }
  close.onclick=dismiss;
  dialog.oncancel=e=>{e.preventDefault();dismiss()};
  dialog.onclick=e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss();
  };
  list.onkeydown=e=>{
    const i=[...list.children].indexOf(e.target);
    const n=list.children.length;
    const next={ArrowDown:i+1,ArrowUp:i-1,Home:0,End:n-1}[e.key];
    if(next===undefined||e.altKey||e.ctrlKey||e.metaKey)return;
    e.preventDefault();
    list.children[(next+n)%n].focus();
  };
  function openPlans(el,opener){
    trigger=opener;
    trigger.setAttribute('aria-expanded','true');
    dialog.querySelector('h3').textContent=labels.get(el);
    list.replaceChildren();
    for(const option of el.options){
      const row=button();
      row.value=option.value;
      const copy=document.createElement('span');
      const detail=document.createElement('small');
      const {setup,monthly}=option.dataset;
      detail.textContent=price(setup)+t(' eenmalig',' once')+
        (Number(monthly)?' + '+price(monthly)+t(' per maand',' / month'):t(' · geen maandkosten',' · no monthly fee'));
      copy.append(option.textContent,detail);
      row.append(symbol(option.value),copy);
      row.setAttribute('aria-pressed',String(option.selected));
      row.onclick=()=>{select(el,option.value);dismiss()};
      list.append(row);
    }
    dialog.showModal();
    list.children[el.selectedIndex].focus();
  }

  const plans=new Map();
  const period=document.createElement('div');
  period.className='plan-period';
  period.setAttribute('role','group');
  period.setAttribute('aria-label',labels.get(months));
  for(const option of months.options){
    const segment=button();
    segment.textContent=option.textContent;
    segment.value=option.value;
    segment.onclick=()=>select(months,option.value);
    period.append(segment);
  }
  const header=document.createElement('div');
  header.className='compare-heading';
  fields.before(header);
  header.append(panel.querySelector('#compare-title'),period);
  for(const el of controls){
    const label=el.labels[0];
    label.hidden=true;
    if(el===months)continue;
    const opener=button();
    opener.dataset.planPicker=el.id;
    opener.setAttribute('aria-haspopup','dialog');
    opener.setAttribute('aria-controls',dialog.id);
    opener.setAttribute('aria-expanded','false');
    opener.onclick=()=>openPlans(el,opener);
    const text=document.createElement('span');
    const caption=document.createElement('small');
    caption.textContent=labels.get(el);
    const name=document.createElement('span');
    text.append(caption,name);
    opener.append(text);
    fields.append(opener);
    plans.set(el,{opener,name});
  }
  function refresh(){
    for(const [el,{opener,name}] of plans){
      const option=el.selectedOptions[0];
      if(name.textContent===option.textContent)continue;
      opener.querySelector('.instrument')?.remove();
      opener.prepend(symbol(el.value));
      name.textContent=option.textContent;
    }
    for(const segment of period.children)segment.setAttribute('aria-pressed',String(segment.value===months.value));
  }
  fields.classList.add('plan-fields');
  panel.addEventListener('change',refresh);
  refresh();
})();

// The actual select remains the labelled form field, including for CRM rows
// created after load. Keep native controls for multi-selects and list boxes.
;(()=>{
  if(!document.body?.hasAttribute('data-flow-ui') || !document.createElement('dialog').showModal)return;
  const nl=document.documentElement.lang==='nl';
  const t=(a,b)=>nl?a:b;
  const glyphs={
    pump:'M4 4h16q2 0 2 2v12H2V6q0-2 2-2ZM5 18v2m14-2v2M9 6.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9M9 11l1-2m-1 2-2 .2M9 11l1.2 1.8M17 8h2m-2 3h2m-2 3h2',
    charge:'M3 21h13M5 21V5q0-2 2-2h6q2 0 2 2v16M15 11h1q2 0 2 2v3a2 2 0 1 0 4 0V8l-3-3M11 7l-3 4h4l-3 4',
    solar:'M5 9h14l3 10H2zM10 9 9 19m5-10 1 10M4 14h16M9 22h6m-3 0v-3M9 6a3 3 0 0 1 6 0M12 1v.5M7 3l.5.5M17 3l-.5.5',
    time:'M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20M12 6v6l4 2',
    reply:'M12 3C6 3 2 6.5 2 11q0 4 4 6l-1 4 6-2c6 .5 11-3 11-8S17 3 12 3ZM8 10h8m-8 4h5',
    accept:'M3 12l6 6L21 6',decline:'M5 5l14 14M19 5 5 19'
  };
  function icon(field,option){
    const key=field.id==='job'?['pump','charge','solar'][option.index]:
      field.id==='when'||option.value==='pending'?'time':option.value;
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24');
    svg.setAttribute('aria-hidden','true');
    svg.classList.add('choice-glyph');
    const line=document.createElementNS(svg.namespaceURI,'path');
    line.setAttribute('d',glyphs[key]);
    svg.append(line);
    return svg;
  }
  const scene=document.querySelector('.handoff .scene');
  function mark(field){
    field.parentElement.querySelector('.choice-glyph')?.remove();
    field.before(icon(field,field.selectedOptions[0]));
  }
  if(scene){
    for(const field of scene.querySelectorAll('#job,#when,#outcome')){
      mark(field);
      field.addEventListener('change',()=>mark(field));
    }
    const outcome=scene.querySelector('#outcome');
    if(outcome)scene.querySelector('#reset').addEventListener('click',()=>mark(outcome));
  }

  function eligible(el){
    return el instanceof HTMLSelectElement && !el.multiple && el.size<=1 &&
      !el.matches(':disabled') && !el.closest('.cost-compare') && el.options.length;
  }
  function show(field){
    const dialog=document.createElement('dialog');
    const installer=scene?.contains(field);
    dialog.className='ft-choices';
    if(installer && field.id!=='outcome')dialog.classList.add('veldwerk');
    const label=field.labels?.[0];
    const title=field.getAttribute('aria-label') ||
      field.getAttribute('aria-labelledby')?.split(' ').map(id=>document.getElementById(id)?.textContent).join(' ') ||
      [...label?.childNodes||[]].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim() ||
      field.title || t('Maak een keuze','Choose an option');
    dialog.setAttribute('aria-labelledby','ft-choice-heading');
    dialog.innerHTML='<header><h2 id="ft-choice-heading"></h2><button type="button"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg></button></header><div class="ft-choice-list"></div>';
    const list=dialog.lastElementChild;
    dialog.querySelector('h2').textContent=title;
    const close=dialog.querySelector('button');
    close.setAttribute('aria-label',t('Sluiten','Close'));
    const dismiss=()=>{
      dialog.close();
      dialog.remove();
      if(field.isConnected)field.focus({preventScroll:true});
    };
    close.onclick=dismiss;
    dialog.oncancel=e=>{e.preventDefault();dismiss()};
    dialog.onclick=e=>{
      if(e.target!==dialog)return;
      const r=dialog.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss();
    };
    const options=[];
    for(const option of field.options){
      if(option.hidden||option.closest('optgroup[hidden]'))continue;
      const row=document.createElement('button');
      row.type='button';
      row.disabled=option.matches(':disabled');
      row.setAttribute('aria-pressed',String(option.selected));
      row.dataset.index=option.index;
      if(installer)row.append(icon(field,option));
      if(field.closest('#crm-preview') && ['stage','filter'].includes(field.name) &&
        /^(new|active|proposal|won|lost|step[1-8])$/.test(option.value))row.dataset.stage=option.value;
      const text=document.createElement('span');
      text.textContent=option.label||'—';
      row.append(text);
      row.onclick=()=>{
        dismiss();
        if(option.selected || !eligible(field) || option.matches(':disabled') || option.closest('select')!==field)return;
        field.selectedIndex=option.index;
        field.dispatchEvent(new Event('input',{bubbles:true}));
        field.dispatchEvent(new Event('change',{bubbles:true}));
      };
      list.append(row);
      options.push(row);
    }
    const empty=document.createElement('p');
    empty.textContent=t('Geen resultaten. Probeer een andere zoekterm.','No matches. Try another search.');
    empty.setAttribute('role','status');
    empty.hidden=true;
    list.append(empty);
    let search;
    if(options.length>9){
      search=document.createElement('input');
      search.type='search';
      search.placeholder=t('Zoeken','Search');
      search.setAttribute('aria-label',search.placeholder);
      list.before(search);
      search.oninput=()=>{
        const term=search.value.trim().toLocaleLowerCase();
        for(const row of options)row.hidden=!row.textContent.toLocaleLowerCase().includes(term);
        empty.hidden=options.some(row=>!row.hidden);
        list.scrollTop=0;
      };
    }
    let typed='',last=0;
    dialog.onkeydown=e=>{
      if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return;
      const rows=options.filter(row=>!row.disabled&&!row.hidden);
      if(!rows.length)return;
      const i=rows.indexOf(e.target);
      let next;
      if(e.key==='ArrowDown')next=rows[(i+1)%rows.length];
      else if(e.key==='ArrowUp')next=rows[i<=0?rows.length-1:i-1];
      else if(e.target===search)return;
      else if(e.key==='Home')next=rows[0];
      else if(e.key==='End')next=rows.at(-1);
      else if(e.key.length===1 && e.key!==' '){
        typed=(e.timeStamp-last>700?'':typed)+e.key.toLocaleLowerCase();
        last=e.timeStamp;
        next=rows.find(row=>row.textContent.toLocaleLowerCase().startsWith(typed));
      }
      if(next){e.preventDefault();next.focus()}
    };
    document.body.append(dialog);
    dialog.showModal();
    (search||list.querySelector('[aria-pressed=true]:enabled')||list.querySelector('button:enabled')||close).focus();
  }
  // Delegation also covers panels rendered in a second dialog. Native change
  // events still drive the simulation, validation and workspace updates.
  document.addEventListener('mousedown',e=>{
    if(e.button===0 && eligible(e.target))e.preventDefault();
  },true);
  document.addEventListener('click',e=>{
    if(!eligible(e.target))return;
    e.preventDefault();
    show(e.target);
  },true);
  document.addEventListener('keydown',e=>{
    if(!eligible(e.target)||e.metaKey||e.ctrlKey||e.shiftKey)return;
    if(['Enter',' ','ArrowUp','ArrowDown','F4'].includes(e.key)){
      e.preventDefault();
      e.stopPropagation();
      show(e.target);
    }
  },true);
})();
