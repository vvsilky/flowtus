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
if(!window.FLOW_OFFLINE&&!document.documentElement.hasAttribute('data-upload'))setupForms(new URLSearchParams(location.search));

;// Fixed-point arithmetic. Never evaluate user text as JavaScript or SQL.
function calculate(expression,variables=null){
 const scale=1000000n,abs=x=>x<0n?-x:x;
 function divide(a,b){
  if(!b)throw Error('division');
  const q=(abs(a)*2n+abs(b))/(2n*abs(b));
  return (a<0n)!==(b<0n)?-q:q;
 }
 // PostgreSQL trim(text) removes ordinary spaces only. Reject other whitespace
 // consistently so a successful preview cannot fail on the same saved input.
 const trim=value=>value.replace(/^ +| +$/g,'');
 function parse(raw,depth){
  let s=trim(raw),level=0,split=-1;
  if(!s||s.length>160||depth>24)throw Error('expression');
  for(let i=0;i<s.length;i++){
   const c=s[i];
   if(c==='(')level++;
   else if(c===')')level--;
   else if(!level&&('+-'.includes(c)||'*/'.includes(c)&&(split<0||'*/'.includes(s[split]))))split=i;
   if(level<0)throw Error('parentheses');
  }
  if(level)throw Error('parentheses');
  let v;
  if(split>=0){
   const a=parse(s.slice(0,split),depth+1),b=parse(s.slice(split+1),depth+1);
   if(!variables)return 0n;
   v=s[split]==='+'?a+b:s[split]==='-'?a-b:s[split]==='*'?divide(a*b,scale):divide(a*scale,b);
  }else if(s.startsWith('(')&&s.endsWith(')'))return parse(s.slice(1,-1),depth+1);
  else{
   if(/^(amount|field[1-4]|input[1-4])$/.test(s)){
    if(!variables)return 0n;
    if(!['string','number'].includes(typeof variables[s]))throw Error('number');
    s=trim(String(variables[s]));
   }
   if(!/^-?[0-9]{1,12}(\.[0-9]{1,6})?$/.test(s))throw Error('number');
   const [whole,part='']=s.replace('-','').split('.');
   v=BigInt(whole+part.padEnd(6,'0'))*(s.startsWith('-')?-1n:1n);
  }
  if(abs(v)>=10n**18n)throw Error('overflow');
  return v;
 }
 const cents=divide(parse(expression,0),10000n);
 return (cents<0n?'-':'')+String(abs(cents)/100n)+'.'+String(abs(cents)%100n).padStart(2,'0');
}

// Independent read-only history browser. Keep cursors on the mounted form so
// a late response cannot overwrite a newer query or a replacement workspace.
function createRunSearch(ctx,{states,tag,b,runs}){
 const {t,escape:e,field,pick,demo,adapter}=ctx;
 const searches=new WeakMap();
 function healthPanel(){
  return '<details class="wf-archive"><summary>'+t('Workflowstatus','Workflow health')+'</summary><p>'+
   t('Alle pipelines. Kies een periode om actuele cijfers te laden.','Across all pipelines. Select a period to load current figures.')+
   '</p><div class="cr-buttons">'+b('health',t('7 dagen','7 days'),'7')+b('health',t('30 dagen','30 days'),'30')+
   '</div><div class="wf-health" role="status"></div></details>';
 }
 function demoHealth(days){
  const now=Date.now(),all=runs(),attention=all.filter(r=>r.status==='failed'&&!r.acknowledged)
   .sort((a,b)=>b.at_time.localeCompare(a.at_time));
  const daily=Array.from({length:days},(_,i)=>({day:new Date(now-i*86400000).toISOString().slice(0,10),total:0,failed:0,deferred:0}));
  for(const r of all)for(const s of r.segments||[]){
   const d=daily.find(x=>x.day===s.started.slice(0,10));
   if(!d||Date.parse(s.started)>now)continue;
   d.total++;if(s.outcome==='failed'||s.outcome==='deferred')d[s.outcome]++;
  }
  return {daily,waiting:all.filter(r=>r.status==='waiting').length,unreviewed:attention.length,
   attention:attention.slice(0,5).map(r=>({...r,name:r.spec.name}))};
 }
 let healthTicket=0;
 async function health(days){
  const out=ctx.root.querySelector('.wf-health'),ticket=++healthTicket;
  out.textContent=t('Laden…','Loading…');
  try{
   const report=demo?demoHealth(days):await adapter.flows('workflow_health',{days});
   if(ticket!==healthTicket)return;
   const sum=k=>report.daily.reduce((n,x)=>n+Number(x[k]),0);
   const max=Math.max(1,...report.daily.map(x=>x.total));
   out.innerHTML='<h5>'+t('Nu','Right now')+'</h5><p>'+Number(report.waiting)+' '+t('in afwachting','waiting')+' · '+
    Number(report.unreviewed)+' '+t('onbekeken fouten','unreviewed failures')+'</p>'+
    report.attention.map(r=>b('health-run',e(r.name)+' · v'+Number(r.version)+' · '+e(new Date(r.at_time).toLocaleString(ctx.locale)),r.id)).join('')+
    (report.unreviewed?b('health-all',t('Bekijk alle onbekeken fouten','View all unreviewed failures')):'')+
    '<h5>'+days+t(' dagen · UTC',' days · UTC')+'</h5><p>'+sum('total')+' '+t('uitvoeringsdelen','execution segments')+' · '+sum('failed')+' '+t('mislukt','failed')+' · '+sum('deferred')+' '+t('uitgesteld','deferred')+'</p>'+
    '<p>'+t('Elke hervatting telt apart. Alleen de laatste 100 delen per uitvoering blijven bewaard. Oudere cijfers kunnen onvolledig zijn.',
    'Each resume counts separately. Only the latest 100 segments per run are retained. Earlier totals can be incomplete.')+'</p>'+
    '<table><thead><tr><th>UTC</th><th>'+t('Totaal','Total')+'</th><th>'+t('Fouten','Failed')+'</th><th>'+t('Uitstel','Deferred')+'</th></tr></thead><tbody>'+
    report.daily.map(x=>'<tr><th scope="row">'+e(x.day)+'</th><td><meter aria-hidden="true" min="0" max="'+max+'" value="'+Number(x.total)+'"></meter> '+Number(x.total)+'</td><td>'+Number(x.failed)+'</td><td>'+Number(x.deferred)+'</td></tr>').join('')+'</tbody></table>';
  }catch{if(ticket===healthTicket)out.textContent=t('Rapport niet beschikbaar. Controleer je toegang.','Report unavailable. Check your access.')}
 }
 function investigate(id){
  const form=ctx.root.querySelector('.wf-search');
  form.closest('details').open=true;
  form.elements.term.value=id;
  form.elements.result_filter.value=id?'':'unreviewed';
  return searchRuns('search');
 }
 function archive(){
  return '<details class="wf-archive"><summary>'+t('Alle uitvoeringen doorzoeken','Search all runs')+'</summary><p>'+
   t('Alle pipelines. Hersteld betekent dat een eerdere fout nog in de uitvoeringsdetails staat.','Across all pipelines. Recovered means a completed run still has a failure in its retained history.')+
   '</p><form class="wf-search">'+field('term',t('Workflownaam of uitvoerings-ID','Workflow name or run ID'),'','search')+
   pick('result_filter',t('Resultaat','Outcome'),'',[['',t('Alle resultaten','All outcomes')],['unreviewed',t('Onbekeken fouten','Unreviewed failures')],['recovered',t('Hersteld','Recovered')],...Object.entries(states)])+
   '<button type="submit" class="cr-primary">'+t('Zoeken','Search runs')+'</button></form><div class="wf-results" tabindex="-1" aria-live="polite"></div></details>';
 }
 function demoPage({term,result_filter},cursor){
  const key=term.toLowerCase();
  const rows=runs().map(r=>({id:r.id,name:r.spec.name,version:r.version,status:r.status,at_time:r.at_time,
   acknowledged:r.acknowledged,had_failure:r.segments?.some(s=>s.outcome==='failed')}))
   .filter(r=>(r.name.toLowerCase().includes(key)||String(r.id).toLowerCase()===key)&&
    (!result_filter||result_filter===r.status||(result_filter==='unreviewed'&&r.status==='failed'&&!r.acknowledged)||
     (result_filter==='recovered'&&r.status==='completed'&&r.had_failure)))
   .sort((a,b)=>b.at_time.localeCompare(a.at_time)||String(b.id).localeCompare(String(a.id)));
  const start=cursor?rows.findIndex(r=>r.id===cursor.id)+1:0;
  return {rows:rows.slice(start,start+20),more:rows.length>start+20};
 }
 async function searchRuns(direction){
  const form=ctx.root.querySelector('.wf-search'),output=form.nextElementSibling;
  const previous=searches.get(form);
  if(direction!=='search'&&!previous)return;
  const filters=direction==='search'?{term:form.elements.term.value.trim(),result_filter:form.elements.result_filter.value}:previous.filters;
  const pages=direction==='search'?[null]:direction==='older'?[...previous.pages,previous.next]:previous.pages.slice(0,-1);
  const cursor=pages.at(-1),request={filters,pages};
  searches.set(form,request);
  output.textContent=t('Zoeken…','Searching…');
  try{
   const page=demo?demoPage(filters,cursor):await adapter.flows('search_workflow_runs',{...filters,before_time:cursor?.at_time||null,before_id:cursor?.id||null});
   if(searches.get(form)!==request)return;
   request.next=page.rows.at(-1);
   output.innerHTML='<p>'+t('Pagina ','Page ')+pages.length+' · '+(page.rows.length?t('Nieuwste eerst','Newest first'):t('Geen resultaten. Pas je zoekopdracht aan.','No matches. Try another name or outcome.'))+'</p>'+
    page.rows.map(r=>'<details class="wf-log"><summary>'+tag(states[r.status]||r.status,r.status)+' '+e(r.name)+' · v'+e(r.version)+' · '+e(new Date(r.at_time).toLocaleString(ctx.locale))+
     (r.status==='completed'&&r.had_failure?' · '+t('Hersteld','Recovered'):'')+'</summary><p>ID · '+e(r.id)+'</p>'+
     b('archive-details',t('Uitvoeringsdetails laden','Load execution details'),r.id)+'<div class="wf-diagnostics" role="status"></div></details>').join('')+
    '<div class="cr-buttons">'+(pages.length>1?b('newer',t('Nieuwere','Newer runs')):'')+(page.more?b('older',t('Oudere','Older runs')):'')+'</div>';
   output.focus();
  }catch{
   if(searches.get(form)===request)output.textContent=t('Zoeken mislukt. Controleer je toegang en probeer opnieuw.','Search failed. Check access and try again.');
  }
 }
 function clear(form){
  searches.delete(form);
  form.nextElementSibling.replaceChildren();
 }
 return {archive,searchRuns,clear,healthPanel,health,investigate};
}



// Shared visual editor. Hosted runs are evaluated in PostgreSQL. Only the fictional
// preview executes actions here, against its disposable in-memory records.
function createFlows(ctx){
 const {t,escape:e,button,field,pick,stages,prefs,team,me,date,demo,adapter,draw,notify}=ctx;
 const documentEvents={'task.received':t('Document ontvangen','Document received'),'task.changes':t('Aanpassing gevraagd','Document needs changes'),'task.approved':t('Document goedgekeurd','Document approved')};
 const entryEvent=s=>['contact.entry_created','contact.entry_updated'].includes(s.event);
 const profileEvent=s=>['contact.profile','deal.profile','task.profile'].includes(s.event);
 const fieldsFor=ev=>demo?(ev?.startsWith('contact.')?[{key:'demoBudget',label:t('Verlengingsbudget','Renewal budget'),type:'number'},
  {key:'demoDeposit',label:t('Aanbetaling','Deposit'),type:'number'}]:[]):
  (ctx.layouts?.[ev?.split('.')[0]]?.fields||[]).filter(f=>f.type&&!f.retired);
 const events={...Object.fromEntries(['contact','deal','task'].filter(k=>!demo||k==='contact').map(k=>[k+'.profile',
  ({contact:t('Contact','Contact'),deal:t('Kans','Deal'),task:t('Taak','Task')})[k]+t(' · extra veld voldoet aan voorwaarde',' · custom field starts matching')])),
 'contact.entry_created':t('Registeritem toegevoegd','Register entry created'),'contact.entry_updated':t('Registeritem gewijzigd','Register entry updated'),...documentEvents,'deal.stage':t('Fase verandert','Deal changes stage'),'deal.new':t('Nieuwe kans','Deal created'),'contact.new':t('Nieuw contact','Contact created'),'task.done':t('Taak afgerond','Task completed'),'deal.due':t('Sluitdatum bereikt','Deal reaches close date'),'task.due':t('Deadline bereikt','Task becomes due'),'deal.manual':t('Handmatig op een kans','Manual deal run')};
 const ops={eq:t('is gelijk aan','equals'),contains:t('bevat','contains'),empty:t('is leeg','is empty'),present:t('is ingevuld','is present'),gte:t('minimaal','at least'),lte:t('maximaal','at most')};
 const customKey=k=>k?.startsWith('x_')||['demoBudget','demoDeposit'].includes(k);
 const customType=(ev,k)=>fieldsFor(ev).find(f=>f.key===k)?.type;
 const numeric=ev=>fieldsFor(ev).filter(f=>f.type==='number').map(f=>[f.key,f.label]);
 const bindings=['input1','input2','input3','input4'];
 const kinds={profile:t('Extra veld invullen','Set custom field'),review_email:t('E-mail ter controle','Email for review'),wait:t('Wachten','Wait'),branch:t('Vertakking','Nested branch'),formula:t('Berekening','Formula'),document:t('Document opvragen','Request document'),source:t('Herkomst wijzigen','Set contact source'),owner:t('Contactbeheerder wijzigen','Set contact owner label'),task:t('Taak maken','Create task'),note:t('Notitie toevoegen','Add note'),move:t('Fase wijzigen','Move deal')};
 const actionNames=()=>({...kinds,...Object.fromEntries(['field1','field2','field3','field4'].map(k=>[k,t('Veld invullen','Set field')+' · '+(prefs()[k]||k)]))});
 const waits={'':t('Direct doorgaan','Continue immediately'),received:t('Wacht op ontvangst','Wait for receipt'),approved:t('Wacht op goedkeuring','Wait for approval')};
 const states={waiting:t('In afwachting','Waiting'),cancelled:t('Gestopt','Cancelled'),completed:t('Uitgevoerd','Completed'),skipped:t('Overgeslagen','Skipped'),failed:t('Mislukt','Failed')};
 const b=(a,label,id='',cls='')=>button('wf-'+a,label,id,cls);
 const stageOptions=()=>stages.map(k=>[k,prefs()[k]]);
 const task=()=>({kind:'task',text:t('Neem contact op','Follow up with customer'),days:1,owner:''});
 const template=()=>({name:t('Overdracht na akkoord','Won deal handover'),enabled:false,event:'deal.stage',match:'all',conditions:[{field:'stage',op:'eq',value:'won'}],yes:[{...task(),text:t('Plan de start met de klant','Arrange kickoff with customer'),owner:'actor'}],no:[]});
 const quoteTemplate=()=>({...template(),name:t('Offerte en documenten','Quote and documents'),event:'deal.manual',conditions:[],
   yes:[{kind:'branch',text:t('Grote opdracht','Large project'),match:'all',conditions:[{field:'amount',op:'gte',value:'2000'}],
    yes:[{kind:'formula',text:'amount * 0.30',target:'note',label:t('Voorbeeld aanbetaling','Example deposit')},
     {kind:'document',text:t('Goedgekeurde projectomschrijving','Approved project brief'),days:3,owner:'actor'}],
    no:[{...task(),text:t('Controleer de opdracht','Review scope')}]}]});
 const templates=()=>[
  ...(ctx.books().length?[{...template(),name:t('Nieuw registeritem opvolgen','Follow up on a new entry'),event:'contact.entry_created',
   register:ctx.books()[0].id,entryField:'',entryOp:'eq',entryValue:'',conditions:[],
   yes:[{...task(),text:t('Controleer het nieuwe registeritem','Review the new register entry'),owner:'actor'}],no:[]}]:[]),
  template(),
  {...template(),name:t('Offerte opnieuw beoordelen','Recheck a quote'),event:'deal.manual',conditions:[],
   yes:[{kind:'wait',text:'2'},{kind:'branch',text:t('Actuele waarde','Current value'),match:'all',conditions:[{field:'amount',op:'gte',value:'2000'}],
    yes:[{kind:'formula',text:'amount * 0.30',target:'note',label:t('Nieuwe aanbetaling','Updated deposit')}],
    no:[{...task(),text:t('Controleer de aangepaste offerte','Review revised quote')}]},
    {kind:'review_email',text:t('Je offerte','Your quotation'),body:t('Beste klant,\n\nDit is een automatisch voorbereid bericht over je aangevraagde offerte. Kloppen de werkzaamheden nog? Je kunt wijzigingen doorgeven door op deze e-mail te antwoorden.','Hello,\n\nThis follow-up was prepared automatically for your requested quotation. Is the scope still correct? Please reply with any changes.')}]},
  {...template(),name:t('Van aanvraag naar opvolging','Document to follow-up'),event:'deal.manual',conditions:[],
   yes:[{kind:'document',text:t('Projectplan','Project plan'),days:3,owner:'actor',waitFor:'received'},
    {...task(),text:t('Beoordeel het projectplan','Review project plan'),days:0,owner:'actor'},
    {kind:'wait',text:'2'},
    {...task(),text:t('Controleer de volgende stap met de klant','Check next steps with customer'),days:0,owner:'actor'}]},
  {...template(),name:t('Offerte na drie dagen opvolgen','Three-day proposal follow-up'),conditions:[{field:'stage',op:'eq',value:'proposal'}],
   yes:[{kind:'wait',text:'3'},{...task(),text:t('Controleer of de offerte opvolging nodig heeft','Check whether the proposal needs a follow-up'),days:0,owner:'actor'}]},
  {...template(),name:t('Ontvangen document controleren','Review incoming document'),event:'task.received',conditions:[],
   yes:[{...task(),text:t('Controleer het ontvangen document','Review the submitted document'),owner:'actor'}]},
  quoteTemplate(),

  {...template(),name:t('Concept na offerte','Prepare proposal reply'),conditions:[{field:'stage',op:'eq',value:'proposal'}],
   yes:[{kind:'note',text:'[draft] '+t('Beste {{person}}, heb je nog vragen over de offerte voor {{deal}}? Ik licht de onderdelen graag schriftelijk toe.','Hi {{person}}, do you have any questions about the proposal for {{deal}}? I can walk you through the details by email.')},
    {...task(),owner:'actor',text:t('Controleer het concept bij Notities en bepaal of je mag reageren','Review the draft in Notes and check permission to reply')}]},

  {...template(),name:t('Nieuwe aanvragen verdelen','Triage new enquiries'),event:'contact.new',
   conditions:[{field:'email',op:'present',value:''}],yes:[{...task(),text:t('Beantwoord de aanvraag','Reply to the enquiry'),days:0,owner:'actor'}],
   no:[{...task(),text:t('Controleer de contactgegevens','Check contact details'),days:0}]},
  {...template(),name:t('Grotere offertes beoordelen','Review larger proposals'),conditions:[{field:'stage',op:'eq',value:'proposal'},{field:'amount',op:'gte',value:'2500'}],
   yes:[{...task(),text:t('Controleer prijs en omvang','Review price and scope'),days:0},{kind:'note',text:t('Interne beoordeling aangevraagd','Internal review requested')}]},
  {...template(),name:t('Open offertes opvolgen','Check proposals at close date'),event:'deal.due',conditions:[{field:'stage',op:'eq',value:'proposal'}],
   yes:[{...task(),text:t('Controleer of de klant heeft gereageerd','Check whether the customer replied'),days:0}]},
  ...(demo?[budgetTemplate(),{...budgetTemplate(),name:t('Aanbetaling berekenen','Calculate a renewal deposit'),
    yes:[{kind:'branch',text:t('Grote verlenging','Large renewal'),match:'all',conditions:[{field:'demoBudget',op:'gte',value:'500'}],
     yes:[{kind:'formula',text:'input1 * 0.30',inputs:{input1:'demoBudget'},target:'demoDeposit'}],
     no:[{kind:'profile',field:'demoDeposit',text:'25'}]}]}]:[])
 ];
 function profileControls(s){
  if(!profileEvent(s))return '';
  const fields=fieldsFor(s.event),col=fields.find(f=>f.key===s.profileField);
  const choices=Object.entries(ops).filter(([op])=>op==='contains'?col?.type==='text':!['gte','lte'].includes(op)||['number','date'].includes(col?.type));
  return '<p>'+t('Start zodra een wijziging aan dit veld voor het eerst aan de voorwaarde voldoet. Een volgende start vereist dat de waarde eerst niet meer voldoet.',
   'Starts when an edit takes this field from outside the condition to inside it. Further edits that still match do not start another run.')+'</p>'+
   pick('profileField',t('Extra veld','Custom field'),s.profileField,[['',t('Kies een veld','Choose a field')],...fields.map(f=>[f.key,f.label])])+
   (col?pick('profileOp',t('Voorwaarde','Comparison'),s.profileOp,choices)+
   (['empty','present'].includes(s.profileOp)?'':col.type==='boolean'?pick('profileValue',t('Waarde','Value'),s.profileValue,[['',t('Kies','Choose')],['true',t('Ja','Yes')],['false',t('Nee','No')]]):
   field('profileValue',t('Vergelijk met','Compare with'),s.profileValue,col.type,true,col.type==='number'?'step="any"':'')):'')+
   (!fields.length?'<p>'+t('Voeg eerst een veld toe via Recordindeling en open de werkruimte opnieuw.','Add a field under Record layout, then reopen the workspace.')+'</p>':'')+
   (demo?'<p>'+t('Activeer de regel en wijzig daarna het verlengingsbudget van een fictief contact.','Enable the rule, then edit Renewal budget on a fictional contact.')+'</p>':'');
 }
 const budgetTemplate=()=>({...template(),name:t('Verlenging opvolgen','Follow up on a renewal'),event:'contact.profile',
  profileField:'demoBudget',profileOp:'gte',profileValue:'100',conditions:[],yes:[{...task(),text:t('Bespreek de verlenging','Review renewal budget')}],no:[]});
 const initial=()=>demo?{rules:[{id:'sample',version:1,spec:template()}],runs:[]}:{rules:[],runs:[]};
 let data=ctx.initial||initial(),draft=null,subject='',preview=null,screen='list',source='new',gates=null,order=[],labels={},dirty=false;
 const revisions=new Map();
 let earlier=null,trail=[];
 const currentBranch=()=>trail.at(-1)||draft.spec;
 // Clone the draft and its breadcrumb references together. A restored nested
 // editor must point into the restored tree. Never snapshot approvals, run
 // results, server identities or optimistic concurrency versions.
 const past=[],future=[];
 let typing=null;
 function resetEdits(){past.length=0;future.length=0;typing=null}
 function snapshot(){return structuredClone({spec:draft.spec,trail,dirty})}
 function checkpoint(field=null){
  clearMap();
  if(!field||field!==typing){
   past.push(snapshot());
   if(past.length>40)past.shift();
  }
  typing=field;future.length=0;
 }
 function editControls(){
  const control=(key,label,items)=>'<button type="button" data-act="wf-'+key+'" data-id=""'+(items.length?'':' disabled')+'>'+label+'</button>';
  return '<div class="wf-edits" role="group" aria-label="'+t('Ontwerpgeschiedenis','Draft history')+'">'+
   control('undo',t('Ongedaan maken','Undo'),past)+control('redo',t('Opnieuw uitvoeren','Redo'),future)+
   '<small>'+t('Alleen wijzigingen in dit ontwerp tot je opslaat.','Draft edits only. History resets when you save.')+'</small></div>';
 }
 function updateEdits(){
  const undo=ctx.root.querySelector('[data-act=wf-undo]'),redo=ctx.root.querySelector('[data-act=wf-redo]');
  if(undo)undo.disabled=!past.length;
  if(redo)redo.disabled=!future.length;
 }
 function travel(back){
  const from=back?past:future,to=back?future:past;
  if(screen!=='editor'||!draft||!from.length)return;
  to.push(snapshot());
  const state=from.pop();
  draft.spec=state.spec;trail=state.trail;dirty=state.dirty;
  typing=null;preview=null;earlier=null;
  draw();
  const controls=ctx.root.querySelector('.wf-edits');
  const primary=controls?.querySelector('[data-act=wf-'+(back?'undo':'redo')+']:enabled');
  (primary||controls?.querySelector('button:enabled'))?.focus({preventScroll:true});
 }
 const scope=s=>!s.event.startsWith('deal.')||(s.pipeline||'main')===ctx.pipeline();
 const visible=()=>data.rules.filter(r=>scope(r.spec));
 const entryChoices=f=>f?.type==='choice'?f.options.map(x=>[x,x]):f?.type==='boolean'?[['true',t('Ja','Yes')],['false',t('Nee','No')]]:null;
 function entryControls(s){
  if(!entryEvent(s))return '';
  const books=ctx.books(),book=books.find(x=>x.id===s.register);
  const control=(x,i)=>{
   const key=i<0?'':'entryChecks.'+i+'.',col=book.fields[x.entryField];
   const choices=Object.entries(ops).filter(([op])=>entryChoices(col)?['eq','empty','present'].includes(op):col?.type==='text'?!['gte','lte'].includes(op):op!=='contains');
   return '<fieldset>'+pick(key+'entryField',t('Controle bij de start','Entry filter')+(i<0?'':' '+(i+2)),x.entryField,
    [...(i<0?[['',t('Alle items','All entries')]]:[]),...book.fields.map((f,j)=>[String(j),f.label])])+
    (col?pick(key+'entryOp',t('Vergelijking','Comparison'),x.entryOp,choices)+
     (['empty','present'].includes(x.entryOp)?'':entryChoices(col)?pick(key+'entryValue',t('Vergelijk met','Compare with'),x.entryValue,[['','—'],...entryChoices(col)]):field(key+'entryValue',t('Vergelijk met','Compare with'),x.entryValue,col.type,true,col.type==='number'?'step="any"':'')):'')+
    (i<0?'':b('drop-check',t('Filter verwijderen','Remove filter'),String(i)))+'</fieldset>';
  };
  return pick('register',t('Register','Record type'),s.register,[['',t('Kies een register','Choose a record type')],...books.map(x=>[x.id,x.name])])+
   (book?control(s,-1):'')+
   (book&&s.entryField?((s.entryChecks?.length?pick('entryMatch',t('Filters combineren','Combine filters'),s.entryMatch,[['all',t('Alle','All')],['any',t('Ten minste één','Any')]]):'')+
    (s.entryChecks||[]).map(control).join('')+((s.entryChecks||[]).length<7?b('add-check',t('+ Registerfilter','+ Entry filter')):'')):'')+
   '<p>'+t('Het registerfilter geldt bij de start. De overige stappen gebruiken de gekoppelde relatie. De test simuleert een passend item.',
    'The entry filter runs when the record changes. Later steps use the linked contact. Preview assumes a matching entry.')+'</p>';
 }
 function evaluateEntry(s,values){
  const book=ctx.books().find(x=>x.id===s.register);
  const decimal=value=>{
   if(!/^-?\d{1,14}(\.\d{1,6})?$/.test(value))throw Error('number');
   const [whole,fraction='']=value.split('.');
   return BigInt(whole+fraction.padEnd(6,'0'));
  };
  const results=[s,...(s.entryChecks||[])].map(x=>{
   const raw=values[x.entryField]||'',value=x.entryValue||'';
   if(x.entryOp==='empty')return raw==='';
   if(x.entryOp==='present')return raw!=='';
   if(!value)throw Error('comparison');
   if(!raw)return false;
   const numeric=book.fields[x.entryField].type==='number';
   const a=numeric?decimal(raw):raw.toLowerCase(),v=numeric?decimal(value):value.toLowerCase();
   return {eq:a===v,contains:String(a).includes(String(v)),gte:a>=v,lte:a<=v}[x.entryOp];
  });
  return {results,matched:s.entryMatch==='any'?results.some(Boolean):results.every(Boolean)};
 }
 function sampleControls(s){
  if(!entryEvent(s)||!s.entryField)return '';
  const book=ctx.books().find(x=>x.id===s.register);if(!book)return '';
  const used=new Set([s,...(s.entryChecks||[])].map(x=>String(x.entryField)));
  return '<details class="wf-sample"><summary>'+t('Registerfilters testen','Test entry filters')+'</summary><p>'+
   t('Gebruik fictieve waarden. Deze lokale controle voert geen acties uit.','Use sample values. This local check runs no actions.')+'</p>'+
   book.fields.map((f,i)=>used.has(String(i))?'<label>'+t('Voorbeeld · ','Sample · ')+e(f.label)+(entryChoices(f)?'<select data-sample="'+i+'"><option value="">—</option>'+entryChoices(f).map(([v,label])=>'<option value="'+e(v)+'">'+e(label)+'</option>').join('')+'</select></label>':'<input autocomplete="off" data-sample="'+i+'" type="'+f.type+'" step="any" maxlength="160"></label>'):'').join('')+
   b('sample',t('Filters controleren','Check filters'))+'<p role="status"></p></details>';
 }
 function entry(row,old){
  const prefix='entry/'+row.id+'/';
  if(old&&(row.archived||old.contact_id!==row.contact_id)){
   for(const run of data.runs.filter(r=>r.event_key.startsWith(prefix))){
    if(run.checkpoint||run.status==='failed')stop(run,'record');
    for(const m of data.mail||[])if(m.run===run.id&&['review','approved'].includes(m.status))m.status='blocked';
   }
  }
  if(row.archived||old?.archived||(old&&old.name===row.name&&old.contact_id===row.contact_id&&JSON.stringify(old.details)===JSON.stringify(row.details)))return;
  for(const rule of data.rules){
   const s=rule.spec;
   if(!s.enabled||s.register!==row.register_id||s.event!==(old?'contact.entry_updated':'contact.entry_created'))continue;
   if(s.entryField){
    if(!evaluateEntry(s,row.details).matched)continue;
   }
   simulate(rule,find(row.contact_id),prefix+row.revision);
  }
 }
 function validate(s,at,ev=s.event){
  at.name=profileEvent(s)?'profileValue':entryEvent(s)?'register':'event';
  if(profileEvent(s)&&(!fieldsFor(s.event).some(f=>f.key===s.profileField)||(!['empty','present'].includes(s.profileOp)&&!s.profileValue?.trim())))throw Error('condition');
  if(entryEvent(s)&&(!ctx.books().some(x=>x.id===s.register)||[s,...(s.entryChecks||[])].some(x=>x.entryField&&!['empty','present'].includes(x.entryOp)&&!x.entryValue?.trim())))throw Error('register');
  for(const [i,c] of s.conditions.entries()){
   at.name='conditions.'+i+'.field';
   if(customKey(c.field)&&!customType(ev,c.field))throw Error('field');
   at.name='conditions.'+i+'.value';
   if(!['empty','present'].includes(c.op)&&!String(c.value).trim())throw Error('condition');
   if(customType(ev,c.field)==='number'&&!['empty','present'].includes(c.op))fixed(c.value);
  }
  at.name='profileValue';
  if(profileEvent(s)&&customType(s.event,s.profileField)==='number'&&!['empty','present'].includes(s.profileOp))fixed(s.profileValue);
  for(const side of ['yes','no'])for(const [i,a] of s[side].entries()){
   const key=side+'.'+i+'.';
   at.name=key+(a.kind==='review_email'&&a.text.length<=150?'body':'text');
   if(a.kind==='review_email'&&(!a.body?.trim()||a.text.length>150||a.body.length>2000))throw Error('message');
   if(a.kind==='wait'&&(!/^[1-9][0-9]{0,2}$/.test(a.text)||+a.text>365))throw Error('wait');
   at.name=key+'text';
   if(!a.text.trim())throw Error('action');
   if(a.kind==='branch'){
    at.path.push(a);
    validate(a,at,ev);
    at.path.pop();
   }
   if(a.kind==='profile')at.name=key+'field';
   if(a.kind==='profile'&&!customType(ev,a.field))throw Error('field');
   if(a.kind==='profile'&&customType(ev,a.field)==='number')fixed(a.text);
   if(a.kind==='formula'){
    calculate(a.text);
    if(!ev?.startsWith('deal.')&&a.text.includes('amount'))throw Error('number');
    if(customKey(a.target)&&customType(ev,a.target)!=='number')throw Error('number');
    for(const k of bindings)if(a.text.includes(k)&&customType(ev,a.inputs?.[k])!=='number')throw Error('number');
   }
  }
 }
 // Local feedback only. The server independently validates saved definitions.
 function checkDraft(show){
  const spec=draft.spec,at={name:'name',path:[]};
  let error='';
  try{
   if(!spec.name.trim()||spec.name.trim().length>100)throw Error('name');
   if(!spec.yes.length){at.name='match';throw Error('action')}
   validate(spec,at);
   const invalid=ctx.root.querySelector('.wf-form :invalid');
   if(invalid){at.name=invalid.name;throw Error('input')}
  }catch(err){
   const messages={
    name:t('Geef de workflow een naam van maximaal 100 tekens.','Enter a workflow name of up to 100 characters.'),
    condition:t('Vul de ontbrekende voorwaarde in.','Complete the missing condition value.'),
    register:t('Controleer het register en de voorwaarden.','Check the register and its conditions.'),
    action:t('Vul de actie in voordat je opslaat.','Complete the action before saving.'),
    field:t('Kies een beschikbaar veld.','Choose a field available on this record type.'),
    wait:t('Vul een wachttijd van 1 tot 365 hele dagen in.','Enter a delay of 1 to 365 whole days.'),
    message:t('Controleer onderwerp en inhoud.','Complete the message and keep the subject within 150 characters.'),
    input:t('Controleer de gemarkeerde invoer.','Check the highlighted field.')
   };
   error=messages[err.message]||t('Controleer de formule, getalvelden en deler.','Check numeric values, formula inputs and division by zero.');
  }
  if(!error&&!show)return true;
  if(error&&at.path.length){trail=at.path;draw()}
  const form=ctx.root.querySelector('.wf-form');
  const target=error&&(form.elements.namedItem(at.name)||form.querySelector('input,select'));
  const box=ctx.root.querySelector('.wf-review');
  box.classList.toggle('has-error',!!error);
  box.innerHTML=error?'<strong>'+e(error)+'</strong>'+b('jump',t('Naar veld','Go to field'),target.name):
   '<strong>'+t('Lokale controle geslaagd','Local checks passed')+'</strong><span>'+
   t('Er is niets opgeslagen of uitgevoerd.','Nothing was saved or run.')+'</span>';
  if(target)target.setAttribute('aria-invalid','true');
  box.scrollIntoView?.({block:'nearest'});
  return !error;
 }
 function remember(rule){
  if(rule)revisions.set(rule.id,[structuredClone(rule),...(revisions.get(rule.id)||[])].slice(0,20));
 }
 const records=()=>ctx.records(),find=id=>records().find(r=>r.id===id);
 const fields=s=>({...Object.fromEntries(fieldsFor(s.event).map(f=>[f.key,f.label])),name:t('Naam van record','Record name'),source:t('Herkomst contact','Contact source'),owner:t('Contactbeheerder','Contact owner'),email:'Email',
  ...Object.fromEntries(['field1','field2','field3','field4'].filter(k=>prefs()[k]||s.conditions.some(c=>c.field===k)).map(k=>[k,prefs()[k]||k])),
  ...(s.event.startsWith('deal.')?{stage:t('Fase','Stage'),amount:t('Waarde','Value')+' · '+prefs().currency}:{})});
 const allowed=(from,to)=>from===to||!prefs().transitions?.[from]||prefs().transitions[from].includes(to);
 function fixed(v){
  const n=String(v).trim();
  if(!/^-?[0-9]{1,12}([.][0-9]{1,6})?$/.test(n))throw Error('number');
  const [whole,part='']=n.replace('-','').split('.');
  return BigInt(whole+part.padEnd(6,'0'))*(n.startsWith('-')?-1n:1n);
 }
 function evaluate(s,r){
  const c=find(r.contact_id)||r;
  const checks=s.conditions.map(({field:k,op,value})=>{
   if(customKey(k)){
    const typ=customType(r.kind+'.profile',k);
    if(!typ)throw Error('field');
    const raw=String((demo?r[k]:r.profileValues?.[k])??'').trim();
    if(op==='empty')return !raw;
    if(op==='present')return !!raw;
    if(!raw)return false;
    const a=typ==='number'?fixed(raw):raw.toLowerCase(),b=typ==='number'?fixed(value):value.trim().toLowerCase();
    return op==='contains'?a.includes(b):op==='gte'?a>=b:op==='lte'?a<=b:a===b;
   }
   const v=String(k==='name'?r.name:k==='stage'?r.stage:k==='amount'?r.cents:c[k]??c.extra?.[k]??'');
   switch(op){
    case 'empty':return !v.trim();
    case 'present':return !!v.trim();
    case 'contains':return v.toLowerCase().includes(value.toLowerCase());
    case 'gte':return +v>=Math.round(+value*100);
    case 'lte':return +v<=Math.round(+value*100);
    default:return v.toLowerCase()===value.toLowerCase();
   }
  });
  const groups=new Map();
  s.conditions.forEach((c,i)=>{const k=c.group||'1';groups.set(k,(groups.get(k)??true)&&checks[i])});
  const match=s.match==='groups'?[...groups.values()].some(Boolean):s.match==='all'?checks.every(Boolean):checks.some(Boolean);
  return {checks,branch:!checks.length||match?'yes':'no'};
 }
 function segment(todo,r,inspect,onValue){
  const queue=[...todo],steps=[],decisions=[];
  while(queue.length){
   const a=queue.shift();
   if(a.kind==='branch'){
    const child=evaluate(a,r);
    inspect?.(a,child);
    decisions.push({name:a.text,branch:child.branch,checks:child.checks});
    queue.unshift(...a[child.branch]);
   }else if(a.kind==='formula'){
    inspect?.(a);
    const vars={...(find(r.contact_id)||r).extra,amount:r.kind==='deal'?(r.cents/100).toFixed(2):undefined};
    for(const k of bindings)vars[k]=demo?r[a.inputs?.[k]]:r.profileValues?.[a.inputs?.[k]];
    const value=calculate(a.text,vars);
    onValue?.(value);
    steps.push(customKey(a.target)?{kind:'profile',field:a.target,text:value}:
     {kind:a.target,text:(a.target==='note'?(a.label||'Result').slice(0,60)+' · ':'')+value});
   }else{
    inspect?.(a);
    steps.push(a);
    if(a.kind==='wait'||(a.kind==='document'&&a.waitFor))return {steps,decisions,remaining:queue};
   }
  }
  return {steps,decisions};
 }
 function resolve(s,r,onValue){
  const result=evaluate(s,r),todo=s[result.branch],part=segment(todo,r,null,onValue);
  return part.remaining||todo.some(a=>['branch','formula'].includes(a.kind))?{...result,...part}:result;
 }
 function decision(s,r){
  const result=resolve(s,r),paths=[];let from=r.stage;
  for(const a of result.steps||s[result.branch])if(a.kind==='move'&&from!==a.text){
   paths.push({from,to:a.text,allowed:allowed(from,a.text),rule:ctx.path(from,a.text)});from=a.text;
  }
  return paths.length?{...result,paths,pipelineRevision:ctx.revision()}:result;
 }
 function recordSegment(run,resumed,phase,actions){
  run.segments=[{started:run.at_time,resumed,phase,actions,outcome:run.status,code:run.trace.code||null},...(run.segments||[])].slice(0,100);
  return run;
 }
 function stop(run,reason){
  const resumed=!!run.checkpoint;
  run.status='cancelled';run.trace.stop=reason;run.checkpoint=null;recordSegment(run,resumed,'stop',[]);
 }
 function gateState(run){
  const gate=run.checkpoint,r=find(run.subject),rule=data.rules.find(x=>x.id===run.flow);
  if(!rule?.spec.enabled||rule.version!==run.version)return 'version';
  if(!r||!ctx.active(r.kind).includes(r)||r.stage!==gate.stage||(r.contact_id||r.id)!==gate.contact||
    r.deal_id!==gate.deal||r.request_state==='cancelled')return 'record';
  if(gate.document){
   const doc=find(gate.document);
   if(!doc||doc.archived||doc.request_state==='cancelled')return 'document';
   return doc.request_state==='approved'||doc.request_state===gate.until?'ready':'hold';
  }
  return Date.parse(gate.wake)<=Date.now()?'ready':'hold';
 }
 function resume(jump=''){
  for(const run of data.runs.filter(x=>x.status==='waiting'&&scope(x.spec))){
   const state=gateState(run);
   if(state==='hold'&&!(run.id===jump&&run.checkpoint.wake))continue;
   if(!['hold','ready'].includes(state)){stop(run,state);continue}
   simulate(data.rules.find(x=>x.id===run.flow),find(run.subject),run.event_key,run);
  }
 }
 function simulate(rule,r,key,prior){
  const s=rule.spec;
  const existing=data.runs.find(x=>x.flow===rule.id&&(x.version===rule.version||key.startsWith('due/'))&&x.subject===r.id&&x.event_key===key);
  if(existing&&!prior)return existing;
  let trace;
  const saved=prior?.checkpoint;
  const before=saved?structuredClone(prior.trace):null,messages=[];
  try{
   trace=before?structuredClone(before):resolve(s,r);delete trace.code;delete trace.step;
   if(saved&&trace.remaining){
    const part=segment(trace.remaining,r);delete trace.remaining;
    trace={...trace,...part,steps:[...trace.steps,...part.steps],decisions:[...trace.decisions,...part.decisions]};
   }
  }catch{trace={...before,code:'formula',step:saved?.next||0}}
  const actions=trace.steps||s[trace.branch]||[],added=[],updates={};
  let stage=r.stage,step=saved?.next||0,gate=null;
  const now=Math.max(Date.now(),Date.parse(saved?.wake)||0,prior?.clock||0),offset=Math.round((now-Date.now())/86400000);
  const run=prior||{id:crypto.randomUUID(),flow:rule.id,version:rule.version,subject:r.id,event_key:key,spec:structuredClone(s)};
  Object.assign(run,{trace,acknowledged:false,attempts:(run.attempts||0)+1,clock:now,at_time:new Date(now).toISOString(),status:actions.length?'completed':'skipped'});
  if(!prior)data.runs.unshift(run);
  const attempted=[];
  if(trace.code){run.status='failed';return recordSegment(run,!!saved,'evaluate',attempted)}
  for(const a of actions.slice(step)){
   step++;attempted.push({step,kind:a.kind});
   if(a.kind==='wait'){gate={wake:new Date(now+Number(a.text)*86400000).toISOString()};break}
   if(a.kind==='review_email'){
    const recipient=(find(r.contact_id)||r).email?.trim();
    if(!recipient||!/^[^@\s]+@[^@\s]+[.][^@\s]+$/.test(recipient)){
     run.status='failed';run.trace={...(before||trace),step,code:'email'};return recordSegment(run,!!saved,'action',attempted);
    }
    messages.push({id:crypto.randomUUID(),run:run.id,record:r.id,recipient,subject:a.text,body:a.body,status:(data.blocks||[]).includes(recipient.toLowerCase())?'blocked':'review'});
    continue;
   }
   if(a.kind==='move'){
    if(stage===a.text)continue;
    const route=ctx.path(stage,a.text);
    if(!allowed(stage,a.text)||!ctx.passes(route,r,!!saved||key.startsWith('due/'),updates)){run.status='failed';run.trace={...(before||trace),step,code:'P0001'};return recordSegment(run,!!saved,'action',attempted)}
    ctx.effects(route,r,added,updates,key.startsWith('due/'));stage=a.text;continue;
   }
   if(a.kind==='profile'){updates[a.field]=a.text;continue}
   if(!['task','note','document'].includes(a.kind)){updates[a.kind]=a.text;continue}
   added.push({id:crypto.randomUUID(),kind:a.kind==='document'?'task':a.kind,request_state:a.kind==='document'?'needed':null,name:a.text,contact_id:r.contact_id||r.id,deal_id:r.kind==='deal'?r.id:r.deal_id||null,
    revision:1,archived:false,generated:true,updated_at:run.at_time,...(a.kind!=='note'?{done:false,due:date(offset + Number(a.days)),assignee_id:a.owner==='actor'?(key.startsWith('due/')?null:me):a.owner||null}:{})});
   if(a.kind==='document'&&a.waitFor){gate={document:added.at(-1).id,until:a.waitFor};break}
  }
  if(stage!==r.stage){Object.assign(r,{stage,lost_reason:null,revision:r.revision+1});ctx.proposal(r)}
  const contact=find(r.contact_id)||r;
  for(const [k,v] of Object.entries(updates)){
   if(customKey(k)){r[k]=v;continue}
   if(k.startsWith('field'))contact.extra={...contact.extra,[k]:v};else contact[k]=v;
   contact.revision++;
  }
  data.mail=[...messages,...(data.mail||[])];
  records().unshift(...added);trace.records=[...(trace.records||[]),...added.map(x=>x.id)];
  run.checkpoint=null;
  if(gate){
   run.status='waiting';
   run.checkpoint={...gate,next:step,stage:r.stage,contact:r.contact_id||r.id,deal:r.deal_id};
   trace.pauses=[...(trace.pauses||[]),{...run.checkpoint,at:run.at_time}];
  }
  return recordSegment(run,!!saved,'finish',attempted);
 }
 function event(r,old){
  if(!demo)return;
  for(const job of data.runs.filter(x=>x.checkpoint)){
   if(job.subject===r.id&&(r.archived||r.stage!==job.checkpoint.stage||r.request_state==='cancelled'))stop(job,'record');
   else if(job.checkpoint.document===r.id&&(r.archived||r.request_state==='cancelled'))stop(job,'document');
  }
  resume();if(r.archived)return;
  if(r.kind==='contact'){
   const eventValues={...r};
   for(const rule of data.rules){
    const s=rule.spec;
    if(!s.enabled||s.event!=='contact.profile'||!customType(s.event,s.profileField))continue;
    const matches=v=>v==null||v===''?s.profileOp==='empty':
     s.profileOp==='present'||(s.profileOp!=='empty'&&(s.profileOp==='eq'?fixed(v)===fixed(s.profileValue):s.profileOp==='gte'?fixed(v)>=fixed(s.profileValue):fixed(v)<=fixed(s.profileValue)));
    if(!matches(old?.[s.profileField])&&matches(eventValues[s.profileField]))simulate(rule,r,'profile/'+r.id+'/'+r.revision);
   }
  }
  const ev=!old?r.kind+'.new':r.kind==='deal'&&old.stage!==r.stage?'deal.stage':r.kind==='task'&&r.done&&!old.done&&r.request_state!=='cancelled'?'task.done':'';
  const doc=r.request_state!==old?.request_state?'task.'+r.request_state:'';
  const key='event/'+r.revision;
  for(const rule of data.rules)if(rule.spec.enabled&&(rule.spec.event===ev||(doc in documentEvents&&rule.spec.event===doc))&&(rule.spec.pipeline||'main')===(r.pipeline_id||'main'))simulate(rule,r,key);
 }
 function sweep(){
  resume();
  for(const rule of visible()){
   const s=rule.spec;if(!s.enabled||!s.event.endsWith('.due'))continue;
   for(const r of ctx.active(s.event.split('.')[0])){
    const day=r.kind==='deal'?r.close_on:r.due;
    if(day&&day<=date(0)&&!r.done&&!r.generated&&!['won','lost'].includes(r.stage))simulate(rule,r,'due/'+day);
   }
  }
 }
 const tag=(text,cls='')=>'<span class="wf-tag '+cls+'">'+e(text)+'</span>';
 const duration=n=>n+' '+(+n===1?t('dag','day'):t('dagen','days'));
 const fieldTitle=k=>['contact','deal','task'].flatMap(kind=>fieldsFor(kind+'.profile')).find(f=>f.key===k)?.label||t('Onbekend veld','Unavailable field');
 const summary=a=>a.kind==='profile'?fieldTitle(a.field)+' ← '+a.text:a.kind==='wait'?kinds.wait+' · '+duration(a.text):actionNames()[a.kind]+' · '+(a.kind==='move'?prefs()[a.text]:a.text)+(['task','document'].includes(a.kind)?' · +'+a.days+' '+(+a.days===1?t('dag','day'):t('dagen','days')):'')+(a.waitFor?' · '+waits[a.waitFor]:'');
 // The homepage can open only one of two fictional deals. Calculate on
 // a copy with the normal draft evaluator. Never execute, save or send.
 const exampleDeal=demo&&ctx.quoteDeal&&find(ctx.quoteDeal);
 let amountText='';
 if(exampleDeal){
  screen='quote';
  subject=exampleDeal.id;
  amountText=String(exampleDeal.cents/100);
 }
 const euro=value=>'€'+Number(value).toLocaleString(ctx.locale,{minimumFractionDigits:Number.isInteger(Number(value))?0:2,maximumFractionDigits:2});
 const validAmount=()=>/^\d{1,11}([.,]\d{1,2})?$/.test(amountText);
 function quoteOutcome(){
  if(!validAmount())return t('Vul een bedrag vanaf nul in met maximaal twee decimalen, bijvoorbeeld 1999,95.',
    'Enter zero or a positive amount with up to two decimals, such as 1999.95.');
  const cents=Math.round(Number(amountText.replace(',','.'))*100);
  let deposit;
  const {steps}=resolve(quoteTemplate(),{...exampleDeal,cents},value=>{deposit=value});
  const first=steps[0];
  const title=first.kind==='task'?first.text:t('Voorbeeld aanbetaling','Example deposit')+' · '+euro(deposit);
  const detail=first.kind==='task'?t('Je team krijgt een taak voor morgen. Controleer samen met de klant wat er in de offerte zit.',
   'Your team gets a task due tomorrow to check the scope with the customer.'):
   t('De regel noteert 30% van de offerte en vraagt om de goedgekeurde projectomschrijving. De termijn is drie dagen.',
     'The rule records 30% of the quote and requests the approved project brief, due in three days.');
  return '<small>'+e(euro(cents/100))+t(' excl. btw',' excl. VAT')+'</small><strong>'+e(title)+'</strong><span>'+detail+'</span>';
 }
 function quoteDemo(){
  const contact=find(exampleDeal.contact_id);
  return '<section class="wf-quote"><small>'+e(contact.name)+' · '+e(exampleDeal.name)+'</small><h3>'+
   t('Test de offerte','Test the quote')+'</h3><p>'+
   t('Pas het bedrag aan. Vanaf €2.000 verandert de volgende stap. Je werkt met een kopie. Er wordt niets opgeslagen of verzonden.',
     'Change the amount to see what happens at €2,000. This uses a copy of the deal. Nothing is saved or sent.')+'</p>'+
   '<div class="wf-compare"><div><label>'+t('Offerte in euro’s, excl. btw','Quote in euros, excl. VAT')+
   '<input name="quote-amount" inputmode="decimal" autocomplete="off" maxlength="14" value="'+e(amountText)+'" aria-describedby="quote-help"></label>'+
   '<small id="quote-help">'+t('Gebruik cijfers zonder duizendtallen te scheiden.','Use digits without thousands separators.')+'</small>'+
   '<div class="cr-buttons">'+[1999,2000].map(n=>'<button type="button" data-act="wf-amount" data-id="'+n+'" aria-pressed="'+(Number(amountText)===n)+'">'+euro(n)+'</button>').join('')+'</div></div>'+
   '<div class="wf-outcome" role="status" aria-atomic="true">'+quoteOutcome()+'</div></div>'+
   '<div class="cr-buttons">'+b('edit-quote',t('Open de workflow','Open workflow editor'),'','cr-primary')+
    b('back',t('Alle workflows','All workflows'))+'</div></section>';
 }
 function tryAmount(input){
  amountText=input.value.trim();
  const valid=validAmount();
  input.setAttribute('aria-invalid',String(!valid));
  const section=input.closest('.wf-quote');
  section.querySelector('[data-act=wf-edit-quote]').disabled=!valid;
  section.querySelector('.wf-outcome').innerHTML=quoteOutcome();
  for(const choice of section.querySelectorAll('[data-act=wf-amount]')){
   choice.setAttribute('aria-pressed',String(valid&&Number(amountText.replace(',','.'))===Number(choice.dataset.id)));
  }
 }
 function scenarioPanel(s,items){
  if(!items.length)return '';
  return '<section class="wf-test wf-lab"><h4>'+t('Scenario testen','Test a scenario')+'</h4><p>'+
   t('Volg het huidige ontwerp stap voor stap, ook vóór het opslaan. De test neemt aan dat de aanleiding past en kan na een pauze verdergaan. Er wordt niets uitgevoerd. Controleer vóór uitvoering het opgeslagen voorbeeld.',
    'Trace the current draft, including unsaved edits. The test assumes the trigger matched and lets you simulate resuming after each wait. It runs locally without writing records, sending messages or checking execution permissions. Preview the saved rule separately before running it.')+'</p>'+
   pick('lab-record',t('Voorbeeldrecord','Scenario record'),subject,items.map(r=>[r.id,[find(r.contact_id)?.name,r.name].filter(Boolean).join(' · ')]))+
   (s.event.startsWith('deal.')?'<label>'+t('Andere waarde (optioneel)','Override amount (optional)')+' · '+e(prefs().currency)+'<input name="lab-amount" inputmode="decimal" maxlength="14"></label>'+
   pick('lab-stage',t('Andere fase','Override stage'),'', [['',t('Huidige fase','Current stage')],...stageOptions()]):'')+
   b('trace',t('Stappen bekijken','Trace steps'))+'<div role="status"></div></section>';
 }
 function invalidateApproval(){
  preview=null;
  ctx.root.querySelector('.wf-approval [role=status]')?.remove();
  ctx.root.querySelector('.wf-approval [data-act="wf-run"]')?.remove();
 }
 const simulations=new WeakMap(),traceRequests=new WeakMap();
 async function inspectDraft(resume=false){
  invalidateApproval();
  const panel=ctx.root.querySelector('.wf-lab'),output=panel.querySelector('[role=status]'),read=k=>panel.querySelector('[name=lab-'+k+']')?.value.trim();
  const previous=resume?simulations.get(panel):null;
  if(resume&&!previous)return;
  const original=previous?.record||find(read('record')),r={...original},s=draft.spec;
  const amount=read(resume?'next-amount':'amount'),stage=read(resume?'next-stage':'stage');
  if(!original)return;
  const pendingWrites={...previous?.pendingWrites},request=Symbol();
  traceRequests.set(panel,request);
  if(!demo&&fieldsFor(s.event).length){
   const data=await adapter.flows('record_profiles',{subjects:[original.id]});
   if(!panel.isConnected||traceRequests.get(panel)!==request||read('record')!==original.id)return;
   r.profileValues={...data.records[original.id]?.values,...pendingWrites};
  }
  if(amount){
   if(!/^\d{1,11}([.,]\d{1,2})?$/.test(amount)){
    const error=t('Gebruik een positief bedrag of nul met maximaal twee decimalen.','Enter zero or a positive amount with up to two decimal places.');
    if(resume)panel.querySelector('[data-lab-error]').textContent=error;else output.textContent=error;
    return;
   }
   r.cents=Math.round(Number(amount.replace(',','.'))*100);
  }
  if(stage)r.stage=stage;
  simulations.delete(panel);
  const log=[];
  if(previous)log.push('<strong>'+t('Hervatting gesimuleerd','Simulated resume')+'</strong>');
  if(s.event.startsWith('deal.'))log.push(e((prefs()[r.stage]||r.stage)+' · '+prefs().currency+' '+(r.cents/100).toFixed(2)));
  if(!previous)play=[];
  cursor=0;
  const describe=(node,result)=>{
   play.push({path:findStep(s,node),label:result?(node.text||s.name)+' · '+(result.branch==='yes'?t('Ja','Match'):t('Anders','Otherwise')):summary(node)});
   if(!result){log.push(e(summary(node)));return}
   const names=fields({...node,event:s.event});
   const tests=node.conditions.map((c,i)=>'<li>'+e([result.checks[i]?t('Ja','Pass'):t('Nee','Fail'),names[c.field],ops[c.op],c.field==='stage'?(prefs()[c.value]||c.value):c.value,node.match==='groups'?'#'+(c.group||'1'):''].filter(Boolean).join(' · '))+'</li>').join('');
   log.push('<strong>'+e(node.text||s.name)+' → '+(result.branch==='yes'?t('Ja','Match'):t('Anders','Otherwise'))+'</strong>'+(tests?'<ul>'+tests+'</ul>':''));
  };
  let message='';
  try{
   let todo=previous?.remaining;
   if(!todo){const first=evaluate(s,r);describe(s,first);todo=s[first.branch]}
   let actionIndex=0;
   const indexes=[];
   const result=segment(todo,r,(node,check)=>{
    describe(node,check);
    if(!check)indexes.push([log.length-1,actionIndex++,node]);
   });
   for(const [index,n,node] of indexes)if(node.kind==='formula')log[index]+=' → '+e(result.steps[n].text);
   if(result.remaining?.length){
    const moved=result.steps.filter(a=>a.kind==='move').at(-1);
    if(moved)r.stage=moved.text;
    // Apply planned writes only at the next segment boundary, on the scenario copy.
    for(const a of result.steps)if(a.kind==='profile'&&customKey(a.field)){
     pendingWrites[a.field]=a.text;
     if(demo)r[a.field]=a.text;
    }
    simulations.set(panel,{remaining:result.remaining,record:r,pendingWrites});
    message=t('Simuleer dat de wachttijd of documentvoorwaarde is vervuld. Controleer de invoer. De test onthoudt wijzigingen in eigen velden. Externe acties worden overgeslagen.',
     'Assume the wait or document requirement is satisfied. Check the inputs below. The test carries forward planned custom field values. It skips external actions and other field changes apart from stage moves.');
   }else if(result.remaining)message=t('De workflow eindigt na deze pauze.','This workflow ends after the wait.');
  }catch{message=t('Test gestopt. Controleer de laatste stap, formule en invoer.','Trace stopped. Check the last step, formula and input values.')}
  const history=(previous?.history||'')+'<ol>'+log.map(line=>'<li>'+line+'</li>').join('')+'</ol>';
  const pending=simulations.get(panel);
  if(pending)pending.history=history;
  mapRefresh();
  output.innerHTML=(play.length?b('show-map',t('Route afspelen','Replay on map')):'')+history+'<p>'+message+'</p>'+(pending?'<fieldset data-lab-next><legend>'+t('Na de pauze','After the wait')+'</legend>'+
   (s.event.startsWith('deal.')?'<label>'+t('Waarde bij hervatting','Amount on resume')+'<input name="lab-next-amount" inputmode="decimal" maxlength="14" value="'+e((r.cents/100).toFixed(2))+'"></label>'+
    pick('lab-next-stage',t('Fase bij hervatting','Stage on resume'),r.stage,stageOptions()):'')+
   '<p data-lab-error role="alert"></p>'+b('continue-trace',t('Test hervatten','Simulate resume'))+'</fieldset>':'');
 }
 function traceHtml(s,tr){
  if(!tr?.branch)return '';
  return '<ol>'+s.conditions.map((c,i)=>'<li>'+e((tr.checks[i]?t('Ja','Yes'):t('Nee','No'))+' · '+fields(s)[c.field]+' '+ops[c.op]+' '+(c.field==='stage'?prefs()[c.value]:c.value)+(s.match==='groups'?' · '+(c.group||'1'):''))+'</li>').join('')+'</ol><strong>'+
   (tr.branch==='yes'?t('Voorwaarden vervuld','Match'):t('Anders','Otherwise'))+'</strong><ol>'+
   (tr.decisions||[]).map(d=>'<li>'+e(d.name)+' → '+(d.branch==='yes'?t('Ja','Match'):t('Anders','Otherwise'))+'</li>').join('')+
   ((tr.steps||s[tr.branch]).map(a=>'<li>'+e(summary(a))+'</li>').join('')||'<li>'+t('Geen actie','No action')+'</li>')+'</ol>'+
   (tr.remaining?.length?'<p>'+t('Na de pauze worden de volgende stappen met de actuele gegevens beoordeeld.','After the pause, these steps use the latest record values.')+'</p><ol>'+tr.remaining.map(a=>'<li>'+e(summary(a))+'</li>').join('')+'</ol>':'')+
   (tr.paths||[]).map(p=>'<p>'+e((prefs()[p.from]||p.from)+' → '+(prefs()[p.to]||p.to)+' · '+(p.allowed?t('Voorwaarden worden bij uitvoering gecontroleerd','Requirements checked at execution'):t('Geblokkeerd','Blocked'))+' '+ctx.describe(p.rule))+'</p>').join('');
 }
 function reason(code){
  return ({manual:t('Gestopt door beheerder','Stopped by an administrator'),version:t('Workflow gewijzigd','Workflow version changed'),
   record:t('Record of fase gewijzigd','Record or stage changed'),document:t('Verzoek niet meer actief','Request no longer active')})[code]||'';
 }
 function waitLabel(g){
  return g.wake?t('Vanaf ','On or after ')+new Date(g.wake).toLocaleString(ctx.locale):waits[g.until]+' · '+(find(g.document)?.name||'—');
 }
 function outbox(){
  if(!data.mail?.length)return '';
  const labels={delivered:t('Afgeleverd bij mailserver','Delivered to receiving server'),bounced:t('Onbestelbaar','Bounced'),complained:t('Spamklacht','Complaint'),failed:t('Aflevering mislukt','Delivery failed'),review:t('Te controleren','Needs review'),approved:t('Goedgekeurd','Approved'),sending:t('In behandeling','Sending'),accepted:t('Geaccepteerd door provider','Provider accepted'),rejected:t('Geweigerd','Rejected'),unknown:t('Controleer bij provider','Check provider'),cancelled:t('Geannuleerd','Cancelled'),blocked:t('Geblokkeerd','Blocked')};
  return '<section class="wf-queue"><h4>'+t('E-mail voor de hele werkruimte','Workspace email')+'</h4><p>'+
   (demo?t('Simulatie. Er wordt niets verzonden.','Simulation. Nothing will be sent.'):adapter.mailEnabled?t('Controleer de ontvanger, inhoud en toestemming. Een goedgekeurd bericht kan automatisch worden verstuurd.','Check the recipient, content and permission. Approved messages can be sent automatically.'):t('Goedkeuring is hier uitgeschakeld.','Approval is disabled in this client.'))+'</p>'+
   data.mail.map(m=>'<details class="wf-log"><summary>'+e(labels[m.status])+' · '+e(m.subject)+' · '+e(m.recipient)+'</summary><p class="wf-message">'+e(m.body)+'</p>'+
    (m.provider_id?'<small>'+e(m.provider_id)+'</small>':'')+'<div class="cr-buttons">'+
    (m.status==='review'&&(demo||adapter.mailEnabled)?b('approve',demo?t('Goedkeuring simuleren','Simulate approval'):t('Verzending goedkeuren','Approve sending'),m.id):'')+
    (['review','approved'].includes(m.status)?b('cancel-mail',t('Annuleren','Cancel message'),m.id):'')+
    b('block',t('Adres blokkeren','Block address'),m.id)+'</div></details>').join('')+'</section>';
 }
 function queue(){
  const pending=data.runs.filter(r=>scope(r.spec)&&r.checkpoint);
  if(!pending.length)return '';
  const checked=Date.parse(data.lastSweep),late=!checked||Date.now()-checked>7200000;
  const health=demo?'':'<p'+(late?' role="alert"':'')+'>'+
   (checked?t('Laatste controle ','Last schedule check ')+e(new Date(checked).toLocaleString(ctx.locale))+'. ':'')+
   (late?t('Geen recente controle. Vernieuw de geschiedenis en controleer de planning en de worker.',
    'No recent check. Refresh history, then check the scheduler and worker logs.'):'')+'</p>';
  return '<section class="wf-queue"><h4>'+t('Lopende workflows','In progress')+' · '+pending.length+'</h4>'+health+'<p>'+
   (demo?t('Test een wachttijd direct. Alleen deze uitvoering springt vooruit.','Skip a delay to test this run only. The demo clock for other records stays unchanged.'):
    t('De volgende controle hervat beschikbare stappen. Vernieuw voor de actuele status.','Eligible steps continue on the next scheduled check. Refresh history for updates.'))+'</p>'+
   pending.map(r=>'<article>'+tag(states[r.status],r.status)+'<strong>'+e(r.spec.name)+' · '+e(find(r.subject)?.name||'—')+'</strong><p>'+
    (r.status==='failed'?t('Controleer de fout in de geschiedenis.','Review the failure in recent runs.'):e(waitLabel(r.checkpoint)))+'</p><div class="cr-buttons">'+
    (r.checkpoint.document&&find(r.checkpoint.document)?button('edit',t('Verzoek openen','Open request'),r.checkpoint.document):'')+
    (demo&&r.status==='waiting'&&r.checkpoint.wake?b('advance',t('Wachttijd simuleren','Skip delay in demo'),r.id,'cr-primary'):'')+
    b('stop',t('Uitvoering stoppen','Cancel run'),r.id)+'</div></article>').join('')+'</section>';
 }
 function diagnosticHint(row){
  if(row.outcome==='deferred')return t('Een record was bezet. De planner probeert het later opnieuw.','A record was busy. The scheduler can resume this run on a later pass.');
  if(row.outcome!=='failed')return '';
  if(row.phase==='evaluate')return t('Controleer voorwaarden, getalvelden, formules en delers.','Check conditions, numeric inputs, formulas and divisors.');
  const kind=row.actions.at(-1)?.kind;
  if(kind==='move')return t('Controleer de toegestane route en vereiste velden.','Check the permitted stage path and its required fields.');
  if(kind==='review_email')return t('Controleer het adres en de wachtrij.','Check the recipient address and review queue.');
  if(['document','task'].includes(kind))return t('Controleer de toegewezen persoon, datum en toegang.','Check the assignee, due date and access.');
  return t('Controleer het record, de invoer en de rechten voordat je opnieuw probeert.','Check the record, inputs and permissions before retrying.');
 }
 function diagnostics(rows){
  if(!rows.length)return '<p>'+t('Geen details beschikbaar voor deze uitvoering.','No execution details were recorded for this run.')+'</p>';
  const phases={prepare:t('Voorbereiden','Preparation'),evaluate:t('Evalueren','Evaluation'),action:t('Actie','Action'),finish:t('Afronden','Finish'),stop:t('Stop','Cancellation')};
  const problem=r=>['failed','deferred'].includes(r.outcome);
  const latest=rows[0],lastProblem=rows.find(problem);
  const count=outcome=>rows.filter(r=>r.outcome===outcome).length;
  const names=actionNames();
  const outcome=r=>r.outcome==='deferred'?t('Uitgesteld','Deferred'):states[r.outcome]||t('Onbekend','Unknown');
  const recovered=latest.outcome==='completed'&&count('failed')>0;
  const timed=rows.every(r=>Number.isSafeInteger(r.duration_ms)&&r.duration_ms>=0);
  const duration=timed?rows.reduce((total,r)=>total+r.duration_ms,0).toLocaleString(ctx.locale):null;
  const where=r=>{
   const step=r.phase==='action'&&r.actions.at(-1);
   return step?t('Stap ','Step ')+Number(step.step)+' · '+(names[step.kind]||step.kind):phases[r.phase]||'';
  };
  const summary='<div class="wf-run-overview"><strong>'+e(recovered?t('Hersteld na een fout','Recovered after failure'):outcome(latest))+'</strong>'+
   '<p>'+rows.length+' '+t('getoond','shown')+' · '+count('failed')+' '+t('mislukt','failed')+' · '+count('deferred')+' '+t('uitgesteld','deferred')+
   (duration===null?'':' · '+e(duration)+' ms '+t('verwerking zonder wachttijd','processing time excluding waits'))+'</p>'+
   (lastProblem?'<p>'+t('Laatste probleem','Last issue')+' · '+e(outcome(lastProblem))+' · '+e(where(lastProblem))+
    (lastProblem.code?' · '+e(lastProblem.code):'')+'</p>':'')+
   (problem(latest)?'<p>'+e(diagnosticHint(latest))+'</p>':'')+'</div>';
  const entries=rows.map((row,index)=>{
   const rollback=problem(row);
   const start=row.phase==='stop'?phases.stop:row.resumed?t('Hervatting','Resume'):t('Start','Start');
   return '<details class="wf-segment'+(rollback?' wf-problem':'')+'"'+(!index||row===lastProblem?' open':'')+'><summary>'+
    '<strong>'+e(start+' · '+outcome(row))+'</strong> <small>'+e(new Date(row.started).toLocaleString(ctx.locale))+
    (row.duration_ms==null?'':' · '+e(row.duration_ms)+' ms')+'</small></summary>'+
    (rollback?'<p>'+e(where(row))+(row.code?' · '+e(row.code):'')+'</p>':'')+
    (row.actions.length?'<ol>'+row.actions.map((a,i)=>{
     const last=i===row.actions.length-1;
     const status=rollback?(last&&row.phase==='action'?(row.outcome==='deferred'?t('Onderbroken','Interrupted'):t('Mislukt','Failed')):t('Teruggedraaid','Rolled back')):
      last&&row.outcome==='waiting'?t('Gepauzeerd','Paused'):t('Verwerkt','Processed');
     return '<li value="'+Number(a.step)+'">'+e(names[a.kind]||a.kind)+' · '+status+'</li>';
    }).join('')+'</ol>':'<p>'+t('Geen acties vastgelegd.','No actions recorded.')+'</p>')+
    (rollback&&index?'<p>'+e(diagnosticHint(row))+'</p>':'')+'</details>';
  }).join('');
  return summary+'<small>'+t('Nieuwste eerst. Een e-mailactie zet een bericht klaar voor beoordeling. Aflevering wordt apart gecontroleerd.',
   'Newest first. Email actions queue messages for review. Delivery is tracked separately.')+'</small>'+
   (rows.length>=100?'<p>'+t('Alleen de laatste 100 gebeurtenissen zijn beschikbaar. Totalen kunnen onvolledig zijn.',
    'Only the last 100 events are available. Totals may be incomplete.')+'</p>':'')+entries;
 }
 const diagnosticRequests=new WeakMap();
 const {healthPanel,health,investigate,archive,searchRuns,clear:clearSearch}=createRunSearch(ctx,{states,tag,b,runs:()=>data.runs});
 function history(){
  return healthPanel()+archive()+'<h4>'+t('Recente uitvoeringen','Recent runs')+'</h4>'+ (data.runs.filter(r=>scope(r.spec)).map(r=>{
   const current=data.rules.find(x=>x.id===r.flow);
   return '<details class="wf-log"><summary>'+tag(states[r.status],r.status)+' '+e(r.spec.name)+' · v'+r.version+' · '+e(find(r.subject)?.name||'—')+' · '+e(new Date(r.at_time).toLocaleString(ctx.locale))+'</summary>'+
    '<p>'+e(events[r.spec.event])+' · '+e(r.event_key)+' · '+t('Pogingen','Attempts')+' '+e(r.attempts||1)+'</p>'+e(reason(r.trace.stop))+
    (r.trace.pauses||[]).map(g=>'<p>'+t('Pauze na stap ','Pause after step ')+e(g.next)+' · '+e(waitLabel(g))+'</p>').join('')+
    b('diagnostics',t('Uitvoeringsdetails laden','Load execution details'),r.id)+'<div class="wf-diagnostics" role="status"></div>'+
    '<small>'+t('Beoordeelde stappen','Evaluated steps')+'</small>'+traceHtml(r.spec,r.trace)+(r.status==='failed'?'<p role="alert">'+t('Deze reeks is teruggedraaid. Eerdere stappen blijven bewaard. Controleer formules, fase, rechten en toegewezen persoon. Stap ','This segment was rolled back. Earlier saved steps remain. Check numeric inputs, formulas, stage permissions and assignment. Step ')+e(r.trace.step)+' · '+e(r.trace.code)+'</p>'+
    (r.acknowledged?tag(t('Bekeken','Reviewed')):b('ack',t('Markeer als bekeken','Mark reviewed'),r.id))+(current?.spec.enabled&&current.version===r.version?b('retry',t('Opnieuw proberen','Retry failed run'),r.id):''):'')+'</details>';
  }).join('')||'<p>'+t('Uitvoeringen verschijnen hier met de gekozen route en acties.','Each run will show the branch taken and its actions here.')+'</p>');
 }
 function privateDrafts(){
  const items=ctx.designs().filter(d=>d.kind==='draft'&&scope(d.body));
  if(!items.length)return '';
  return '<h4>'+t('Mijn concepten','My drafts')+'</h4><p>'+t('Alleen jij ziet deze versies. Publiceer om de gedeelde workflow te wijzigen.','Only you can see these versions. Publishing changes the shared workflow.')+'</p>'+
   items.map(d=>'<article class="wf-row"><div><strong>'+e(d.body.name)+'</strong><p>'+t('Concept ','Draft ')+d.revision+
    (d.rule_id?' · '+t('gebaseerd op versie ','based on version ')+d.base_version:'')+'</p></div><div class="cr-buttons">'+
    b('resume-design',t('Concept openen','Open draft'),d.id)+b('discard',t('Concept verwijderen','Delete draft'),d.id)+'</div></article>').join('');
 }
 function list(){
  const current=visible().filter(r=>!r.spec.archived),running=current.filter(r=>r.spec.enabled).length;
  return '<div class="wf-cover"><div class="cr-bar"><h3 tabindex="-1">'+t('Workflows','Workflows')+'</h3>'+
   '<span>'+running+' '+t('actief','active')+' · '+(current.length-running)+' '+t('gepauzeerd','paused')+'</span></div>'+
   '<p>'+t('Automatiseer de opvolging van een verkoopkans. Test eerst met een voorbeeld. E-mail vereist aparte goedkeuring.',
    'Automate the next step when a deal changes. Try a scenario first. Emails need separate approval.')+'</p>'+
   '<div class="cr-buttons">'+b('new',t('+ Workflow','+ Workflow'),'','cr-primary')+button('canvas',t('Vrij procesontwerp','Open workflow canvas'))+b('stages',t('Fasen verbinden','Edit stage paths'))+'</div></div>'+
   privateDrafts()+queue()+outbox()+'<small>'+t('Toegestane vervolgstappen per fase','Allowed destinations per stage')+'</small><div class="wf-path">'+stageOptions().map(([k,label])=>b('stages',label+' · '+stages.filter(to=>to!==k&&allowed(k,to)).length+' ↗',k)).join('')+'</div>'+
   (current.map(r=>'<article class="wf-row"><div>'+tag(r.spec.enabled?t('Actief','Active'):t('Gepauzeerd','Paused'),r.spec.enabled?'completed':'')+' <small>v'+r.version+'</small><h4>'+e(r.spec.name)+'</h4><small>'+e(events[r.spec.event])+' · '+r.spec.conditions.length+' '+(r.spec.conditions.length===1?t('voorwaarde','condition'):t('voorwaarden','conditions'))+' · '+(r.spec.yes.length+r.spec.no.length)+' '+(r.spec.yes.length+r.spec.no.length===1?t('actie','action'):t('acties','actions'))+'</small></div><div class="cr-buttons">'+b('archive',t('Archiveer regel','Archive rule'),r.id)+b('copy',t('Kopieer','Duplicate'),r.id)+b('edit',t('Open workflow','Open workflow'),r.id,'cr-primary')+'</div></article>').join('')||
   '<p>'+t('Begin met een overdracht na akkoord. Pas het voorbeeld aan en test het voordat je het activeert.','Start with a won deal handover. Adapt the example and test it before activation.')+'</p>')+
   (visible().some(r=>r.spec.archived)?'<details class="wf-log"><summary>'+t('Gearchiveerde workflows','Archived workflows')+'</summary>'+visible().filter(r=>r.spec.archived).map(r=>b('restore',t('Herstel gepauzeerd','Restore paused')+' · '+r.spec.name,r.id)).join('')+'</details>':'')+
   '<h4>'+t('Begin met een voorbeeld','Start from a template')+'</h4><p>'+t('Elk voorbeeld begint gepauzeerd. Kies de voorwaarden en verantwoordelijke voor je het activeert.','Templates start paused. Review the conditions and assignment before enabling one.')+'</p>'+
   '<div class="wf-find"><label>'+t('Voorbeelden zoeken','Find a template')+
   '<input type="search" data-template-filter maxlength="80" placeholder="'+t('Naam, aanleiding of actie','Name, trigger or action')+'"></label>'+
   '<span role="status"></span></div><div class="wf-templates">'+
   templates().map((s,i)=>{
    const steps=Array.from(new Set([...s.yes,...s.no].map(a=>actionNames()[a.kind]))).join(' · ');
    return '<button type="button" data-act="wf-template" data-trigger="'+e(s.event.split('.')[0])+'" data-id="'+i+'" aria-describedby="wf-trigger-'+i+' wf-actions-'+i+'">'+
     '<small aria-hidden="true" id="wf-trigger-'+i+'">'+e(events[s.event])+'</small><strong>'+e(s.name)+'</strong><span aria-hidden="true" id="wf-actions-'+i+'">'+e(steps)+'</span></button>';
   }).join('')+'</div>'+
   (demo?b('sweep',t('Simuleer de datumcontrole','Simulate date check')):b('refresh',t('Geschiedenis vernieuwen','Refresh history')))+history();
 }
 function graph(){
  const targets=(gates[source]||order).filter(k=>k!==source);
  const links=order.filter(k=>k!==source).map(k=>[k,labels[k]]);
  const height=links.length*50;
  return '<div class="wf-map"><div class="wf-origin">'+e(labels[source])+'</div>'+
   '<svg aria-hidden="true" viewBox="0 0 100 '+height+'" preserveAspectRatio="none">'+links.map(([k],i)=>
    '<path d="M0 '+height/2+' C 48 '+height/2+',52 '+(25+i*50)+',100 '+(25+i*50)+'" fill="none" stroke="'+(targets.includes(k)?'#5266c5':'#d4d9e7')+'" stroke-width="2" '+(targets.includes(k)?'':'stroke-dasharray="4 5"')+'/>').join('')+'</svg><section>'+
   links.map(([k,label])=>'<label class="wf-check"><input type="checkbox" name="wf-gate" value="'+k+'" '+(targets.includes(k)?'checked':'')+'>'+e(label)+'</label>').join('')+'</section></div>';
 }
 function paths(){

  return b('back','← Workflows')+'<h3 tabindex="-1">'+t('Toegestane fasen','Allowed stage changes')+'</h3><p>'+
   t('Kies een beginfase en vink de toegestane vervolgstappen aan. Dit geldt ook voor automatische wijzigingen. Nieuwe kansen kunnen in elke fase beginnen.',
   'Select a starting stage and allow its destinations. These limits apply to edits and automations. New deals can start at any stage.')+'</p><div class="wf-path">'+order.map(k=>b('source',labels[k]||k,k,k===source?'cr-primary':'')).join('')+'</div>'+
   '<div class="wf-line">'+field('wf-label',t('Naam van de gekozen fase','Selected stage name'),labels[source],'text',true)+
   (order.indexOf(source)>1&&order.indexOf(source)<order.length-2?b('earlier',t('Eerder','Move earlier')):'')+
   (order.indexOf(source)>0&&order.indexOf(source)<order.length-3?b('later',t('Later','Move later')):'')+
   (order.length<13?b('stage-add',t('+ Fase','+ Stage')):'')+'</div><p>'+t('Nieuwe fasen blijven beschikbaar voor bestaande records en regels. Je kunt ze hernoemen en verplaatsen. Controleer ook de toegestane routes vanuit andere fasen.',
   'Added stages stay available to existing records and rules. You can rename and reorder them. Check allowed paths from other stages too.')+'</p>'+graph()+b('paths-save',t('Fasen opslaan','Save stage paths'),'','cr-primary');
 }
 function condition(c,i,s){
  const typ=customType(s.event,c.field);
  const key='conditions.'+i+'.',operators=typ?(typ==='text'?['eq','contains','present','empty']:typ==='boolean'?['eq','present','empty']:['eq','gte','lte','present','empty']):c.field==='amount'?['gte','lte']:c.field==='stage'?['eq']:['eq','contains','present','empty'];
  return '<div class="wf-line">'+(s.match==='groups'?pick(key+'group',t('Groep','Group'),c.group||'1',['1','2','3','4'].map(k=>[k,k])):'')+pick(key+'field',t('Veld','Field'),c.field,Object.entries(fields(s)))+pick(key+'op',t('Vergelijking','Comparison'),c.op,operators.map(k=>[k,ops[k]]))+
   (c.field==='stage'?pick(key+'value',t('Fase','Stage'),c.value,stageOptions()):['empty','present'].includes(c.op)?'':typ==='boolean'?pick(key+'value',t('Waarde','Value'),c.value,[['',t('Kies','Choose')],['true',t('Ja','Yes')],['false',t('Nee','No')]]):typ?field(key+'value',t('Waarde','Value'),c.value,typ,true,typ==='number'?'step="any"':''):field(key+'value',t('Waarde','Value'),c.value,c.field==='amount'?'number':'text',true,c.field==='amount'?'min="0" max="999999999" step=".01"':''))+
   b('remove',t('Verwijder','Remove'),'conditions.'+i)+'</div>';
 }
 function treeDepth(node){
  return Math.max(0,...[...node.yes,...node.no].filter(x=>x.kind==='branch').map(x=>1+treeDepth(x)));
 }
 function dependencies(node){
  return [...node.yes,...node.no].filter(x=>x.kind==='branch').flatMap(x=>
   [...(x.originRule?.id?[x.originRule]:[]),...dependencies(x)]);
 }
 function dependsOn(rule,id,seen=new Set()){
  if(!id||seen.has(rule.id))return false;
  seen.add(rule.id);
  return dependencies(rule.spec).some(ref=>{
   const source=data.rules.find(r=>r.id===ref.id);
   return ref.id===id||!!source&&dependsOn(source,id,seen);
  });
 }
 function linkedBlock(rule){
  const {name,conditions,match,yes,no}=rule.spec;
  return structuredClone({kind:'branch',text:name+' · v'+rule.version,conditions,match,yes,no,
   originRule:{id:rule.id,version:rule.version}});
 }
 function canonical(value){
  if(Array.isArray(value))return value.map(canonical);
  if(value&&typeof value==='object')return Object.fromEntries(Object.keys(value).sort().map(k=>[k,canonical(value[k])]));
  return value;
 }
 function changesBetween(before,after,path=[]){
  if(before===after)return [];
  if(before&&after&&typeof before==='object'&&typeof after==='object'){
   return [...new Set([...Object.keys(before),...Object.keys(after)])].flatMap(k=>changesBetween(before[k],after[k],[...path,k]));
  }
  const labels={yes:t('Bij overeenkomst','Match'),no:t('Anders','Otherwise'),text:t('Tekst','Text'),conditions:t('Voorwaarden','Conditions'),value:t('Waarde','Value'),days:t('Dagen','Days'),owner:t('Toewijzing','Assignment'),body:t('Bericht','Message'),originRule:t('Bron','Source')};
  const label=path.map(k=>/^\d+$/.test(k)?Number(k)+1:Object.hasOwn(labels,k)?labels[k]:k).join(' / ');
  const display=v=>v===undefined?'—':typeof v==='string'?v||'“”':JSON.stringify(v);
  return ['<li><strong>'+e(label)+'</strong><p>'+e(display(before))+' → '+e(display(after))+'</p></li>'];
 }
 function linkedInfo(node,key){
  const ref=node.originRule;if(!ref)return '';
  const source=reusable().find(r=>r.id===ref.id);
  const next=source&&linkedBlock(source);
  const different=next&&JSON.stringify(canonical(next))!==JSON.stringify(canonical(node));
  const status=!source?t('Bron niet beschikbaar of niet compatibel','Source unavailable or incompatible'):
   source.version!==ref.version?t('Andere versie beschikbaar','Different version available'):
   different?t('Lokale wijzigingen','Local differences'):t('Komt overeen','Matches source');
  const describe=(title,block)=>'<section><h5>'+title+'</h5><p>'+e(block.text)+'</p>'+
   '<p>'+e(block.conditions.length)+' '+t('voorwaarden','conditions')+' · '+e(block.yes.length)+' / '+e(block.no.length)+' '+t('acties','actions')+'</p>'+
   '<pre>'+e(JSON.stringify(canonical(block),null,2))+'</pre></section>';
  return '<details class="wf-reuse" data-linked="'+key+'"><summary>'+e(status)+' · v'+e(ref.version)+'</summary><p>'+
   t('De opgeslagen stappen blijven actief tot je de bovenliggende workflow opnieuw publiceert.','The saved steps remain in effect until you publish the parent workflow again.')+'</p>'+
   (different?'<h5>'+t('Wijzigingen bij vervanging','Changes if replaced')+'</h5><ul class="wf-changes">'+changesBetween(node,next).join('')+'</ul><details><summary>'+t('Volledige definities','Full definitions')+'</summary><div class="wf-compare">'+describe(t('In dit ontwerp','In this draft'),node)+describe(t('Beschikbare bron','Available source'),next)+'</div></details>'+
    b('upgrade-link',t('Vervangen door versie ','Replace with version ')+source.version,key):'')+
   b('detach-link',t('Bron loskoppelen','Detach source'),key)+'</details>';
 }
 function usage(){
  if(!draft.id)return '';
  const users=data.rules.filter(r=>!r.spec.archived&&dependencies(r.spec).some(ref=>ref.id===draft.id));
  return users.length?'<section class="wf-reuse"><strong>'+t('Gebruikt in','Used in')+'</strong><ul>'+users.map(r=>
   '<li>'+e(r.spec.name)+' · '+dependencies(r.spec).filter(ref=>ref.id===draft.id).map(ref=>'v'+e(ref.version)).join(', ')+'</li>').join('')+
   '</ul><p>'+t('Werk elke workflow afzonderlijk bij.','Review and update each parent separately.')+'</p></section>':'';
 }
 function reusable(){
  return visible().filter(r=>r.id!==draft.id&&!dependsOn(r,draft.id)&&!r.spec.archived&&!entryEvent(r.spec)&&!profileEvent(r.spec)&&
   r.spec.event.split('.')[0]===draft.spec.event.split('.')[0]&&trail.length+1+treeDepth(r.spec)<=3);
 }
 function reusePanel(k){
  const rules=reusable();
  if(!rules.length)return '';
  return '<details class="wf-reuse"><summary>'+t('Bestaande workflow hergebruiken','Reuse saved workflow')+'</summary><p>'+
   t('Voeg een versie van de voorwaarden en acties toe. De aanleiding wordt overgeslagen. Controleer toewijzingen en wachttijden. Latere versies kun je eerst vergelijken.',
   'Insert this version of the conditions and actions. The original trigger is skipped. Check assignments and waits. Review later versions before replacing the steps.')+
   '</p><label>'+t('Opgeslagen versie','Saved version')+'<select data-reuse="'+k+'">'+rules.map(r=>'<option value="'+e(r.id)+'">'+e(r.spec.name)+' · v'+e(r.version)+'</option>').join('')+
   '</select></label>'+b('reuse',k==='yes'?t('Toevoegen bij overeenkomst','Insert on match'):t('Toevoegen bij anders','Insert on otherwise'),k)+'</details>';
 }
 function branch(k,s){
  const choices=Object.entries(actionNames()).filter(([id])=>(id!=='move'||s.event.startsWith('deal.'))&&(id!=='profile'||fieldsFor(s.event).length)&&(id!=='branch'||trail.length<3)&&(!id.startsWith('field')||prefs()[id]||s[k].some(a=>a.kind===id)));
  return '<section><small>'+ (k==='yes'?t('Bij overeenkomst','If matched'):t('Anders','Otherwise'))+'</small>'+
   s[k].map((a,i)=>{
    const key=k+'.'+i+'.';
    return '<div class="wf-action"><strong>'+String(i+1).padStart(2,'0')+'</strong>'+pick(key+'kind',t('Actie','Action'),a.kind,choices)+
     (a.kind==='profile'?pick(key+'field',t('Doelveld','Destination field'),a.field,[['',t('Kies','Choose')],...fieldsFor(s.event).map(f=>[f.key,f.label])])+
       (customType(s.event,a.field)==='boolean'?pick(key+'text',t('Nieuwe waarde','New value'),a.text,[['',t('Kies','Choose')],['true',t('Ja','Yes')],['false',t('Nee','No')]]):
        field(key+'text',t('Nieuwe waarde','New value'),a.text,customType(s.event,a.field)||'text',true,'step="any"')):
      a.kind==='review_email'?field(key+'text',t('Onderwerp','Subject'),a.text,'text',true)+'<label>'+t('Bericht','Message')+'<textarea name="'+key+'body" required maxlength="2000" rows="5">'+e(a.body)+'</textarea></label><p>'+t('Komt ter controle in de verzendlijst. Controleer de ontvanger en toestemming.','Queues plain text for review. Check the recipient and permission before approval.')+'</p>':a.kind==='wait'?field(key+'text',t('Wachttijd in dagen','Wait in days'),a.text,'number',true,'min="1" max="365" step="1"')+'<p>'+t('Elke dag telt als 24 uur. De volgende actie wacht op de geplande controle.','Each day is 24 hours. The next action runs on the first scheduled check after the delay.') :a.kind==='move'?pick(key+'text',t('Naar fase','Destination'),a.text,stageOptions()):field(key+'text',a.kind==='formula'?t('Formule','Expression'):a.kind==='branch'?t('Naam vertakking','Branch name'):a.kind==='document'?t('Gevraagd document','Document needed'):a.kind==='note'?t('Notitie','Note'):a.kind==='task'?t('Taak','Task'):t('Nieuwe waarde','New value'),a.text,'text',true))+
     (a.kind==='document'?pick(key+'waitFor',t('Na dit verzoek','After this request'),a.waitFor||'',Object.entries(waits)):'')+
     (a.kind==='branch'?b('inside',t('Vertakking bewerken','Edit branch'),k+'.'+i)+linkedInfo(a,k+'.'+i):'')+
     (a.kind==='formula'?'<p>'+t('Koppel getalvelden aan input1 t/m input4 en gebruik bijvoorbeeld input1 * 0.30. De invoer wordt na elke pauze vernieuwd.',
       'Assign numeric fields to input1 through input4. For example, input1 * 0.30 calculates a deposit. Inputs refresh after each wait.')+
       (s.event.startsWith('deal.')?t(' Gebruik amount voor de waarde van de kans.',' Use amount for the deal value.'):'')+'</p>'+
      (numeric(s.event).length?'<div class="wf-bindings">'+bindings.slice(0,Math.min(4,Math.max(1,...bindings.map((v,j)=>a.inputs?.[v]||a.text.includes(v)?j+2:0)))).map(v=>
       pick(key+v,v,a.inputs?.[v]||'',[['',t('Geen koppeling','Unassigned')],...numeric(s.event)])).join('')+'</div>':'')+
      pick(key+'target',t('Resultaat opslaan','Save result'),a.target,[['note',t('Notitie','Note')],...numeric(s.event),...['field1','field2','field3','field4'].map(x=>[x,x+' · '+(prefs()[x]||t('verborgen','hidden'))])])+
      (a.target==='note'?field(key+'label',t('Omschrijving','Result label'),a.label||''):''):'')+
     (['task','document'].includes(a.kind)?pick(key+'owner',t('Toewijzen aan','Assign to'),a.owner,[['',t('Niet toegewezen','Unassigned')],['actor',t('Uitvoerder (leeg bij planning)','Person triggering it (unassigned on schedule)')],...team.map(m=>[m.id,m.label])])+field(key+'days',t('Deadline over (dagen)','Due in days'),a.days,'number',true,'min="0" max="999" step="1"'):'')+
     '<div class="cr-buttons">'+(i?b('up',t('Omhoog','Move up'),k+'.'+i):'')+(i+1<s[k].length?b('shift',t('Omlaag','Move down'),k+'.'+i+'.'+k+'.'+(i+2)):'')+
      ((k==='no'||s.yes.length>1)&&s[k==='yes'?'no':'yes'].length<5?b('shift',t('Andere route','Switch branch'),k+'.'+i+'.'+(k==='yes'?'no':'yes')+'.'+s[k==='yes'?'no':'yes'].length):'')+(k==='no'||s[k].length>1?b('remove',t('Verwijder','Remove'),k+'.'+i):'')+'</div></div>';
   }).join('')+(!s[k].length?'<p>'+t('Geen actie','No action')+'</p>':'')+(s[k].length<5?b('add',t('+ Actie','+ Action'),k)+reusePanel(k):'')+'</section>';
 }
 // The map and detail controls edit the same ordered execution plan.
 function canvas(s){
  const lane=k=>'<div class="wf-lane" data-lane="'+k+'"><strong>'+ (k==='yes'?t('Ja','Match'):t('Anders','Otherwise'))+'</strong>'+
   s[k].map((a,i)=>'<div draggable="true" data-step="'+k+'.'+i+'">'+b('jump',(i+1)+' · '+actionNames()[a.kind]+' — '+(a.kind==='move'?prefs()[a.text]:a.text),k+'.'+i+'.kind')+'</div>').join('')+
   '<small>'+t('Sleep hierheen om achteraan te plaatsen','Drop here to append')+'</small></div>';
  return '<div class="wf-canvas"><p>'+t('Kies een stap om die te bewerken. Sleep acties naar een andere plek of gebruik de knoppen bij de actie.','Select a step to edit it. Drag actions into position or use the controls beside each action.')+'</p>'+
   b('jump',events[s.event],'event')+b('jump',t('Voorwaarden','Conditions')+' · '+s.conditions.length,'match')+
   '<div class="wf-fork">'+lane('yes')+lane('no')+'</div></div>';
 }
 function relocate(id){
  if(!/^(yes|no)\.[0-4]\.(yes|no)\.[0-5]$/.test(id))return;
  const [a,i,b,j]=id.split('.'),from=currentBranch()[a],to=currentBranch()[b];
  if(!from[i]||+j>to.length)return;
  if(a!==b&&(to.length>=5||a==='yes'&&from.length===1)){
   notify(t('Houd minstens één actie op de eerste route en maximaal vijf per route.','Keep at least one matched action and at most five actions per branch.'));return;
  }
  const pos=+j-(a===b&&+i<+j?1:0);
  if(a===b&&pos===+i)return;
  checkpoint();to.splice(pos,0,...from.splice(+i,1));dirty=true;preview=null;draw();
  ctx.root.querySelector('[data-step="'+b+'.'+pos+'"] button')?.focus();
 }
 function routes(s){
  return (
   '<section class="wf-node"><small>02 · '+t('Selectie','Conditions')+'</small>'+pick('match',t('Voldoe aan','Match'),s.match,[['all',t('Alle voorwaarden','All conditions')],['any',t('Minstens één','Any condition')],['groups',t('Groepen combineren','Match any complete group')]])+
   (s.match==='groups'?'<p>'+t('Binnen een groep moeten alle voorwaarden kloppen. Eén volledige groep is voldoende.','All conditions within a group must pass. One matching group is enough.')+'</p>':'')+
   (s.conditions.map((c,i)=>condition(c,i,s)).join('')||'<p>'+t('Alle records gaan naar de eerste route.','Every record takes the first branch.')+'</p>')+
   (s.conditions.length<8?b('add',t('+ Voorwaarde','+ Condition'),'conditions'):'')+'</section>'+
   '<div class="wf-branches">'+branch('yes',s)+branch('no',s)+'</div>');
 }
 function newAction(val){return val==='review_email'?{kind:val,text:'',body:''}:val==='wait'?{kind:val,text:'1'}:val==='branch'?{kind:val,text:t('Controle','Decision'),match:'all',conditions:[],yes:[task()],no:[]}:
    val==='profile'?{kind:val,field:fieldsFor(draft.spec.event)[0]?.key||'',text:''}:
    val==='formula'?{kind:val,text:draft.spec.event.startsWith('deal.')?'amount * 0.30':numeric(draft.spec.event).length?'input1 * 0.30':'field1 * 0.30',
     inputs:!draft.spec.event.startsWith('deal.')&&numeric(draft.spec.event).length?{input1:numeric(draft.spec.event)[0][0]}:{},target:'note',label:t('Resultaat','Result')}:
    val==='document'?{...task(),kind:val,text:t('Projectomschrijving','Project brief')}:val==='task'?task():{kind:val,text:val==='move'?'active':''}}
 // Paths identify positions in the current draft only. Moving a branch moves
 // its complete subtree. Never infer a new execution order from screen position.
 let zoom=100,selection='',play=[],cursor=-1;
 const mapPath=/^(?:(?:yes|no)\.[0-4]\.){0,3}(?:yes|no)\.[0-5]$/;
 function slot(root,path){
  if(!mapPath.test(path))return null;
  const keys=path.split('.'),index=Number(keys.pop()),side=keys.pop();
  let parent=root;
  for(let i=0;i<keys.length;i+=2){
   parent=parent[ keys[i] ]?.[Number(keys[i+1])];
   if(parent?.kind!=='branch')return null;
  }
  const list=parent[side];
  return index<=list.length?{parent,list,side,index}:null;
 }
 function clearMap(){selection='';play=[];cursor=-1}
 function mapRefresh(focus='',centre=false){
  const tree=ctx.root.querySelector('.wf-outline>div');
  if(!tree||!draft)return;
  const old=tree.querySelector('.wm-scroll'),x=old?.scrollLeft||0,y=old?.scrollTop||0;
  tree.innerHTML=outlineTree();
  const viewport=tree.querySelector('.wm-scroll');
  viewport.scrollLeft=x;viewport.scrollTop=y;
  const target=focus&&tree.querySelector(focus);
  if(target)target.focus({preventScroll:true});
  if(centre)tree.querySelector('[aria-current=step]')?.scrollIntoView?.({block:'nearest',inline:'center'});
 }
 function mapChange(from,to,copy,kind){
  const next=structuredClone(draft.spec),dest=slot(next,to),src=from&&slot(next,from);
  const deny=()=>{const out=ctx.root.querySelector('.wm-help');if(out)out.textContent=t(
   'Deze plek is niet beschikbaar. Houd één actie bij Ja, maximaal vijf per route en drie vertakkingsniveaus. Plaats een vertakking buiten zichzelf.',
   'Unavailable position. Keep a matched action, at most five steps per route and three nested decisions. A branch cannot contain itself.')};
  if(!dest)return deny();
  let item,index=dest.index;
  if(kind){
   if(!available(to).some(([id])=>id===kind))return deny();
   item=newAction(kind);
  }else{
   if(!src||!src.list[src.index]||to.startsWith(from+'.'))return deny();
   item=structuredClone(src.list[src.index]);
   if(!copy){
    src.list.splice(src.index,1);
    if(src.list===dest.list&&src.index<index)index--;
    if(!src.list.length&&src.side==='yes'&&src.list!==dest.list)return deny();
   }
  }
  dest.list.splice(index,0,item);
  if(dest.list.length>5||treeDepth(next)>3)return deny();
  if(JSON.stringify(next)===JSON.stringify(draft.spec))return;
  checkpoint();draft.spec=next;trail=[];dirty=true;preview=null;clearMap();draw();
  const map=ctx.root.querySelector('.wf-outline');map.open=true;
  const path=findStep(next,item);
  const control=map.querySelector('[data-id="'+path+'.kind"]');
  control?.focus();control?.scrollIntoView?.({block:'nearest',inline:'center'});
  const out=map.querySelector('.wm-help');
  if(out)out.textContent=t('Ontwerp bijgewerkt. Kies de stap om details in te vullen.','Draft updated. Select the step to edit its details.');
 }
 function findStep(root,item,prefix=''){
  if(root===item)return 'root';
  for(const side of ['yes','no'])for(const [i,a] of root[side].entries()){
   const path=prefix+side+'.'+i;
   if(a===item)return path;
   if(a.kind==='branch'){const found=findStep(a,item,path+'.');if(found)return found}
  }
  return '';
 }
 function available(path){
  const ev=draft.spec.event;
  return Object.entries(actionNames()).filter(([k])=>
   (k!=='move'||ev.startsWith('deal.'))&&(k!=='profile'||fieldsFor(ev).length)&&
   (k!=='branch'||path.split('.').length<8)&&(!k.startsWith('field')||prefs()[k]));
 }
 function mapAction(act,id){
  const map=ctx.root.querySelector('.wf-outline');
  if(!map||!draft)return;
  if(act==='size'){
   const view=map.querySelector('.wm-scroll'),plan=view.querySelector('.wm-plan'),before=plan.getBoundingClientRect();
   const box=view.getBoundingClientRect(),x=box.left+box.width/2,y=box.top+Math.min(120,box.height/2);
   const ratio=Math.max(65,Math.min(135,zoom+Number(id)))/zoom;
   zoom=Math.round(zoom*ratio);plan.dataset.zoom=String(zoom);map.querySelector('.wm-percent').textContent=zoom+'%';
   const after=plan.getBoundingClientRect();
   view.scrollLeft+=after.left+(x-before.left)*ratio-x;
   view.scrollTop+=after.top+(y-before.top)*ratio-y;
   return;
  }
  if(act==='play'){cursor=Math.max(0,Math.min(play.length-1,cursor+Number(id)));return mapRefresh('[data-act=wf-play][data-id="'+id+'"]',true)}
  if(act==='show-map'){map.open=true;cursor=0;mapRefresh('[data-act=wf-play]',true);map.scrollIntoView?.({block:'start'});return}
  if(act==='place'){const [from,to]=id.split('|');return mapChange(from,to,false)}
  if(act==='copy-step')return mapChange(id,id,true);
  if(act==='insert'){const [path,kind]=id.split('|');return mapChange('',path,false,kind)}
  if(act==='move-step'){selection=id;return mapRefresh('[data-act=wf-cancel-step]')}
  if(act==='cancel-step'){selection='';return mapRefresh('[data-act=wf-size]')}
  if(act==='slot'){
   if(selection)return mapChange(selection,id,false);
   const target=map.querySelector('.wm-library');
   target.innerHTML='<label>'+t('Actie zoeken','Find an action')+'<input type="search" data-action-search></label>'+
    '<div>'+available(id).map(([k,label])=>b('insert',label,id+'|'+k)).join('')+'</div>'+b('cancel-step',t('Sluiten','Close'));
   target.querySelector('input').focus();
  }
 }
 function outlineTree(){
  const names=actionNames(),labels=fields(draft.spec);
  const plus=path=>'<button type="button" class="wm-slot" data-act="wf-slot" data-id="'+path+'" aria-label="'+
   (selection?t('Hier plaatsen','Place here'):t('Stap toevoegen','Insert step'))+' '+path+'">'+(selection?'↳':'+')+'</button>';
  const badge=path=>{
   const n=play.findIndex(x=>x.path===path);
   return n<0?'':' data-visited="true"'+(n===cursor?' aria-current="step"':'');
  };
  const jumps=[];
  function fork(node,path){
   const tests=node.conditions.map(c=>[node.match==='groups'?'#'+(c.group||'1'):'',
    labels[c.field]||c.field,ops[c.op],['empty','present'].includes(c.op)?'':c.field==='stage'?(prefs()[c.value]||c.value):c.value
   ].filter(v=>v!==''&&v!=null).join(' '));
   const condition=tests.length?tests.join(node.match==='any'?t(' of ',' or '):node.match==='groups'?' / ':t(' en ',' and ')):t('Alle records','All records');
   const lanes=['yes','no'].map(side=>{
    const label=side==='yes'?t('Ja','Match'):t('Anders','Otherwise');
    return '<section class="wm-lane"><strong>'+label+'</strong>'+node[side].map((a,i)=>{
     const p=path+side+'.'+i,desc=a.kind==='move'?prefs()[a.text]:a.kind==='wait'?duration(a.text):a.text;
     jumps.push('<option value="'+p+'">'+e(p.replaceAll('yes',t('Ja','Match')).replaceAll('no',t('Anders','Otherwise')).replace(/\.(\d+)/g,(_,n)=>' '+(Number(n)+1)).replaceAll('.',' / '))+' · '+e(names[a.kind]||a.kind)+' '+e(String(desc||'').slice(0,44))+'</option>');
     return plus(p)+'<div class="wm-node" data-kind="'+e(a.kind)+'" draggable="true" data-map-step="'+p+'"'+badge(p)+'>'+
      b('locate',(i+1)+' · '+(names[a.kind]||a.kind)+(desc?' — '+desc:''),p+'.kind')+
      '<div>'+b('move-step',t('Verplaats','Move'),p)+b('copy-step',t('Dupliceer','Duplicate'),p)+'</div></div>'+
      (a.kind==='branch'?fork(a,p+'.')+'<small class="wm-join">'+t('Verder','Continue')+'</small>':'');
    }).join('')+plus(path+side+'.'+node[side].length)+'</section>';
   }).join('');
   return '<div class="wm-condition"'+badge(path?'decision.'+path:'root')+'>'+b('locate',condition,path+'match')+'</div><div class="wm-fork">'+lanes+'</div>';
  }
  const tree=fork(draft.spec,'');
  const scale=(name,dir,delta)=>'<button type="button" aria-label="'+name+'" data-act="wf-size" data-id="'+delta+'">'+dir+'</button>';
  return '<div class="wm-tools">'+scale(t('Uitzoomen','Zoom out'),'−',-15)+'<span class="wm-percent">'+zoom+'%</span>'+scale(t('Inzoomen','Zoom in'),'+',15)+
   '<select data-map-jump aria-label="'+t('Ga naar stap','Jump to step')+'"><option value="">'+t('Ga naar stap','Jump to step')+'</option><option value="start">'+t('Begin','Start')+'</option>'+jumps.join('')+'</select>'+
   (selection?b('cancel-step',t('Verplaatsen annuleren','Cancel move')):'')+
   (play.length?b('play',t('Vorige stap','Previous step'),'-1')+'<span role="status">'+(cursor+1)+' / '+play.length+' · '+e(play[cursor]?.label||'')+'</span>'+b('play',t('Volgende stap','Next step'),'1'):'')+
   '</div><p class="wm-help" role="status">'+(selection?t('Kies een invoegpunt voor de stap.','Choose an insertion point.'):t('Kies een stap om die te bewerken. Sleep naar + of gebruik Verplaats.','Select a step to edit. Drag to + or use Move.'))+'</p><div class="wm-library"></div>'+
   '<div class="wm-scroll" tabindex="0" role="region" aria-label="'+t('Workflowkaart','Workflow map')+'"><div class="wm-plan" data-zoom="'+zoom+'"><div class="wm-start">'+b('locate',events[draft.spec.event],'event')+'</div>'+
   tree+'<small class="wm-join">'+t('Einde','End')+'</small></div></div>';
 }
 function outline(){
  return editControls()+'<details class="wf-outline"><summary>'+t('Alle vertakkingen bekijken','Explore all branches')+
   '</summary><div>'+outlineTree()+'</div></details>';
 }
 function locate(path){
  if(screen!=='editor'||!draft||!/^((yes|no)\.[0-4]\.){0,4}(event|match|kind)$/.test(path))return;
  const parts=path.split('.'),target=parts.pop(),parents=[];
  let node=draft.spec,field=target;
  while(parts.length){
   const side=parts.shift(),index=parts.shift(),step=node[side]?.[Number(index)];
   if(!step)return;
   if(!parts.length&&target==='kind'){field=side+'.'+index+'.kind';break}
   if(step.kind!=='branch')return;
   parents.push(step);node=step;
  }
  trail=parents;draw();
  const control=ctx.root.querySelector('.wf-form')?.elements.namedItem(field);
  control?.focus();
  control?.scrollIntoView?.({block:'center'});
 }
 function sectionLinks(s,canSimulate){
  const count=path=>path.reduce((n,a)=>n+(a.kind==='branch'?count(a.yes)+count(a.no):1),0);
  const links=[
   ['event',t('Start','Trigger')],['match',t('Voorwaarden','Conditions')+' · '+s.conditions.length],
   ['actions',t('Acties','Actions')+' · '+(count(s.yes)+count(s.no))],
   ...(canSimulate?[['simulation',t('Scenario testen','Test scenario')]]:[]),
   ['save',t('Opslagopties','Save options')]];
  return '<div class="wf-guide"><div><strong>'+e(events[s.event])+'</strong><span role="status">'+
   (dirty?t('Niet opgeslagen','Unsaved changes'):draft.design?t('Privéconcept','Private draft'):
    draft.id?'v'+draft.version:t('Nieuw ontwerp','New draft'))+'</span></div>'+
   '<div role="group" aria-label="'+t('Naar onderdeel','Go to section')+'">'+links.map(([key,label])=>b('section',label,key)).join('')+
   b('check',t('Ontwerp controleren','Check draft'),'','wf-check-draft')+'</div></div><div class="wf-review" role="status"></div>';
 }
 function editor(){
  if(trail.length){
   const s={...currentBranch(),event:draft.spec.event};
   return b('outside',t('← Terug naar bovenliggend niveau','← Back to parent'))+
    '<h3 tabindex="-1">'+e([draft.spec.name,...trail.map(a=>a.text)].join(' / '))+'</h3><p>'+
    t('Wijzigingen blijven in het ontwerp. Ga terug naar het hoogste niveau om alles op te slaan.','Changes stay in the draft. Return to the top level to save the complete workflow.')+
    '</p><div class="wf-review" role="status"></div>'+outline()+'<form class="wf-form">'+routes(s)+b('outside',t('Terug naar bovenliggend niveau','Back to parent'))+'</form>';
  }
  const s=draft.spec,items=ctx.active(s.event.split('.')[0]).filter(r=>!(s.event in documentEvents)||r.request_state);
  if(!items.some(x=>x.id===subject))subject=items[0]?.id||'';
  return b('back',t('← Terug zonder opslaan','← Back without saving'))+'<h3 tabindex="-1">'+t('Workflow bewerken','Workflow editor')+'</h3>'+
   (draft.design?'<p>'+t('Privéconcept ','Private draft ')+draft.design.revision+' · '+t('Test zonder gegevens te wijzigen. Sla wijzigingen eerst op.','Preview without changing records. Save edits before publishing.')+'</p>'+b('detach',t('Kopie als nieuwe workflow','Copy as new workflow')):'')+
   sectionLinks(s,items.length)+outline()+usage()+b('refresh-sources',t('Bronversies vernieuwen','Refresh source versions'))+
   (draft.id?b('versions',t('Eerdere versies','Earlier versions')):'')+
   (earlier?'<section class="wf-test"><p>'+t('Laden vervangt je ontwerp en zet de regel op pauze zodra je opslaat.','Loading replaces the draft. Saving pauses the rule unless you enable it again.')+'</p>'+
    (earlier.map(v=>b('revert','v'+v.version+' · '+v.spec.name,String(v.version))).join('')||t('Geen eerdere versies','No earlier versions'))+'</section>':'')+
   '<form class="wf-form">'+field('name',t('Naam workflow','Workflow name'),s.name,'text',true,'pattern=".*\\S.*"')+
   canvas(s)+'<section class="wf-node"><small>01 · '+t('Start','Trigger')+'</small>'+pick('event',t('Wanneer','When'),s.event,Object.entries(events))+profileControls(s)+entryControls(s)+sampleControls(s)+
   (s.event.endsWith('.due')?'<p>'+t('Controle op of na de datum, eenmaal per record, workflow en datum.','Checks on or after the date, once per record, workflow and date.')+'</p>':'')+'</section>'+
   routes(s)+
   '<label class="wf-check"><input name="enabled" type="checkbox" '+(s.enabled?'checked':'')+'>'+t('Activeren bij publicatie','Enable on publish')+'</label>'+
   '<div class="cr-buttons">'+b('store',t('Concept opslaan','Save draft'))+'<button class="cr-primary">'+t('Workflow publiceren','Publish workflow')+'</button><small>'+t('Een concept verandert niets voor je team. Publiceren stopt lopende wachttijden. Eerdere acties blijven bewaard.','A draft leaves the current rule running. Publishing replaces it and cancels unfinished waits. Earlier actions remain.')+'</small></div></form>'+
   b('section',t('↑ Naar overzicht','↑ Back to overview'),'top')+scenarioPanel(s,items)+'<section class="wf-test wf-approval"><h4>'+t('Test met één record','Test one record')+'</h4><p>'+(profileEvent(s)?t('De test neemt aan dat het veld zojuist aan de voorwaarde voldoet. Alleen een echte wijziging start de regel.','Preview assumes the field just started matching. Only a matching edit starts the workflow.'):entryEvent(s)?t('De test gaat uit van een passend registeritem. Alleen een echte registerwijziging kan deze workflow starten.','Preview assumes a matching entry. Only a matching register change can start this workflow.'):t('De test simuleert de aanleiding en controleert de voorwaarden. Alleen handmatig uitvoeren wijzigt gegevens.','Preview assumes the trigger occurred and checks the conditions without writing. Run now applies the selected branch to this record.'))+'</p>'+
   ((!draft.id&&!draft.design)||dirty?'<p>'+t('Sla eerst een concept op.','Save a draft before testing.')+'</p>':!items.length?'<p>'+t('Geen geschikte records.','No eligible records.')+'</p>':
   pick('wf-subject',t('Testrecord','Test record'),subject,items.map(r=>[r.id,[find(r.contact_id)?.name,r.name].filter(Boolean).join(' · ')]))+b('preview',t('Test zonder wijzigingen','Preview without changes'))+
   (preview?'<div role="status">'+traceHtml(s,preview)+'</div>'+(s.enabled&&!draft.design&&!entryEvent(s)&&!profileEvent(s)?b('run',t('Nu uitvoeren','Run now'),'','cr-primary'):''):''))+'</section>';
 }
 function update(el,type){
  if(el.name==='wf-label'){
   labels[source]=el.value;
   const box=el.closest('.wf');
   box.querySelector('.wf-origin').textContent=el.value;
   box.querySelector('[data-act=wf-source].cr-primary').textContent=el.value||source;
   return;
  }
  if(el.name==='wf-gate'){
   gates[source]=Array.from(el.closest('section').querySelectorAll('input:checked'),x=>x.value);
   if(type==='change'){const key=el.value;draw();ctx.root.querySelector('[name=wf-gate][value="'+key+'"]')?.focus({preventScroll:true})}return;
  }
  const sample=ctx.root.querySelector('.wf-sample [role=status]');if(sample)sample.textContent='';
  if(el.name==='wf-subject'){if(type==='change'){subject=el.value;preview=null;draw();ctx.root.querySelector('[name=wf-subject]')?.focus({preventScroll:true})}return}
  if(!el.closest('.wf-form')||!draft||!el.name)return;
  if(el.tagName==='SELECT'&&type!=='change')return;
  const s=currentBranch(),[group,i,key]=el.name.split('.');
  const val=el.type==='checkbox'?el.checked:el.value;
  if(group==='event'&&s.event.split('.')[0]!==val.split('.')[0]){
   const usesFields=x=>x.conditions.some(c=>customKey(c.field))||
    [...x.yes,...x.no].some(a=>a.kind==='profile'||customKey(a.target)||
     Object.values(a.inputs||{}).some(customKey)||(a.kind==='branch'&&usesFields(a)));
   if(usesFields(s)){
    el.value=s.event;
    notify(t('Verwijder eerst verwijzingen naar eigen velden uit voorwaarden, acties en formules. Elk recordtype heeft eigen velden.',
     'Remove custom fields from conditions, actions and formulas before switching record types. Each type has its own fields.'));
    return;
   }
  }
  const leavesDeals=group==='event'&&s.event.startsWith('deal.')&&!val.startsWith('deal.');
  if(leavesDeals){
   const affected=x=>x.conditions.some(c=>['stage','amount'].includes(c.field))||
    [...x.yes,...x.no].some(a=>['move','formula'].includes(a.kind)||(a.kind==='branch'&&affected(a)));
   if(affected(s)&&!confirm(t('Hierdoor verdwijnen voorwaarden voor verkoopkansen en worden berekeningen en fasewijzigingen vervangen door taken. Doorgaan?',
    'This removes deal conditions and replaces formulas and stage moves with tasks, including inside nested branches. Continue?'))){el.value=s.event;return}
  }
  checkpoint(el);
  if(type==='change')typing=null;
  updateEdits();
  dirty=true;preview=null;
  const status=ctx.root.querySelector('.wf-guide [role=status]');
  if(status&&status.textContent!==t('Niet opgeslagen','Unsaved changes'))status.textContent=t('Niet opgeslagen','Unsaved changes');
  ctx.root.querySelector('.wf-review')?.replaceChildren();
  ctx.root.querySelector('.wf-form [aria-invalid=true]')?.removeAttribute('aria-invalid');
  const test=ctx.root.querySelector('.wf-approval');
  if(test)test.innerHTML='<h4>'+t('Opgeslagen versie testen','Preview a saved version')+'</h4><p>'+
   t('Sla je wijzigingen op als privéconcept.','Save your changes as a private draft first.')+'</p>'+
   b('jump',t('Opslagopties','Save options'),'enabled');
  if(!key){
   s[group]=val;
   if(['event','register'].includes(group))s.entryField='';
   if(['event','register','entryField'].includes(group)&&!s.entryField){s.entryChecks=[];s.entryMatch='all'}
   if(['event','register','entryField'].includes(group)){s.entryOp='eq';s.entryValue=''}
   if(group==='event'){
    s.register='';
    delete s.profileField;delete s.profileOp;delete s.profileValue;
    if(profileEvent(s))Object.assign(s,{profileField:fieldsFor(val)[0]?.key||'',profileOp:'present',profileValue:''});
   }
   if(group==='profileField')Object.assign(s,{profileOp:'present',profileValue:''});
   if(group==='profileOp')s.profileValue='';
   if(group==='event'&&leavesDeals){
    const clean=x=>{
     x.conditions=x.conditions.filter(c=>!['stage','amount'].includes(c.field));
     for(const k of ['yes','no'])x[k]=x[k].map(a=>{if(a.kind==='branch')clean(a);return ['move','formula'].includes(a.kind)?task():a});
    };
    clean(s);
   }
  }else{
   const item=s[group][+i];
   if(bindings.includes(key)){
    item.inputs??={};if(val)item.inputs[key]=val;else delete item.inputs[key];
   }else item[key]=val;
   if(key==='op'&&['empty','present'].includes(val))item.value='';
   if(key==='field'&&item.kind==='profile')item.text='';
   if(key==='entryField')Object.assign(item,{entryOp:'eq',entryValue:''});
   if(key==='field'&&group==='conditions')Object.assign(item,{op:val==='amount'?'gte':'eq',value:val==='stage'?'won':val==='amount'?'0':''});
   if(key==='kind')s[group][+i]=newAction(val);
  }
  if(type==='change'&&el.tagName==='SELECT'){
   draw();ctx.root.querySelector('[name="'+el.name+'"]')?.focus({preventScroll:true});
  }
 }
 async function refresh(){
  if(!demo)data=await adapter.flows('workspace_flows',{});
 }
 async function action(act,id){
  typing=null;
  if(!trail.length&&['check','store','save'].includes(act)){
   if(!checkDraft(act==='check')||act==='check')return;
  }
  if(['size','play','show-map','place','copy-step','insert','move-step','cancel-step','slot'].includes(act))return mapAction(act,id);
  if(!['trace','continue-trace','locate'].includes(act))clearMap();
  if(act==='undo'||act==='redo')return travel(act==='undo');
  if(act==='locate')return locate(id);
  if(act==='health')return health(Number(id));
  if(act==='health-run'||act==='health-all')return investigate(act==='health-run'?id:'');
  if(['search','older','newer'].includes(act))return searchRuns(act);
  if(act==='diagnostics'||act==='archive-details'){
   const button=Array.from(ctx.root.querySelectorAll('[data-act=wf-'+act+']')).find(el=>el.dataset.id===id);
   const output=button?.nextElementSibling;if(!output)return;
   const request={};diagnosticRequests.set(output,request);
   const current=()=>output.isConnected&&diagnosticRequests.get(output)===request;
   output.textContent=t('Laden…','Loading…');
   try{
    const rows=demo?data.runs.find(x=>x.id===id)?.segments||[]:await adapter.flows('workflow_diagnostics',{job:id});
    if(current())output.innerHTML=diagnostics(rows);
   }catch{if(current())output.textContent=t('Laden mislukt. Controleer je rechten en probeer opnieuw.','Could not load details. Check access and try again.')}
   return;
  }
  if(screen==='quote'&&demo&&act==='amount'&&['1999','2000'].includes(id)){
   const input=ctx.root.querySelector('[name=quote-amount]');
   input.value=id;tryAmount(input);return;
  }
  if(screen==='quote'&&demo&&act==='edit-quote'&&validAmount()){
   screen='editor';draft={id:null,version:0,spec:quoteTemplate()};draw();
   const panel=ctx.root.querySelector('.wf-lab');
   panel.querySelector('[name=lab-amount]').value=amountText;
   await inspectDraft();
   const heading=ctx.root.querySelector('.wf h3');
   heading.focus({preventScroll:true});heading.scrollIntoView?.({block:'nearest'});
   return;
  }
  if(act==='trace')return inspectDraft();
  if(act==='continue-trace')return inspectDraft(true);
  if(act==='refresh-sources'){await refresh();preview=null;draw();return}
  if(act==='upgrade-link'||act==='detach-link'){
   const [side,index]=id.split('.'),list=currentBranch()[side],node=list?.[index];
   if(!node?.originRule)return;
   if(act==='detach-link'){checkpoint();delete node.originRule}
   else{
    const source=reusable().find(r=>r.id===node.originRule.id);
    if(!source||!confirm(t('Deze vertakking in het ontwerp vervangen? Lokale wijzigingen gaan verloren.','Replace this draft branch? This discards its local edits.')))return;
    checkpoint();list[index]=linkedBlock(source);
   }
   dirty=true;preview=null;draw();return;
  }
  if(act==='reuse'){
   if(!['yes','no'].includes(id)||currentBranch()[id].length>=5)return;
   const sourceId=ctx.root.querySelector('[data-reuse="'+id+'"]')?.value;
   const rule=reusable().find(x=>x.id===sourceId);
   if(!rule)return;
   const block=linkedBlock(rule);
   checkpoint();currentBranch()[id].push(block);dirty=true;preview=null;draw();
   notify(t('Kopie toegevoegd. Controleer de vertakking voor publicatie.','Copy inserted. Review the branch before publishing.'));
   return;
  }
  if(act==='sample'){
   const panel=ctx.root.querySelector('.wf-sample'),out=panel.querySelector('[role=status]'),values=[];
   try{
    for(const input of panel.querySelectorAll('[data-sample]')){
     if(!input.checkValidity())throw Error('sample');
     values[Number(input.dataset.sample)]=input.value.trim();
    }
    const {matched,results}=evaluateEntry(draft.spec,values);
    out.textContent=(matched?t('Komt overeen','Matches'):t('Komt niet overeen','Does not match'))+' · '+
     results.map((ok,i)=>(i+1)+' '+(ok?t('ja','yes'):t('nee','no'))).join(' · ');
   }catch{out.textContent=t('Controleer de filters en voorbeeldwaarden.','Check filter and sample values.')}
   return;
  }
  if(act==='add-check'||act==='drop-check'){
   checkpoint();const s=draft.spec;s.entryChecks??=[];s.entryMatch??='all';
   if(act==='drop-check')s.entryChecks.splice(Number(id),1);
   else if(s.entryChecks.length<7)s.entryChecks.push({entryField:'0',entryOp:'present',entryValue:''});
   dirty=true;preview=null;draw();return;
  }
  if(act==='resume-design'){
   const d=ctx.designs().find(x=>x.kind==='draft'&&x.id===id);
   resetEdits();draft={id:d.rule_id,version:d.base_version,spec:structuredClone(d.body),design:d};
   screen='editor';trail=[];earlier=null;dirty=false;preview=null;subject='';
  }
  if(act==='detach'){
   resetEdits();draft={id:null,version:0,spec:{...draft.spec,enabled:false,name:draft.spec.name.slice(0,95)+' (2)'}};
   dirty=true;preview=null;earlier=null;
  }
  if(act==='discard'){
   const d=ctx.designs().find(x=>x.kind==='draft'&&x.id===id);
   if(!confirm(t('Dit privéconcept verwijderen?','Delete this private draft?')))return;
   await ctx.writeDesign('draft',id,d.revision,null);
  }
  if(act==='store'){
   const s=draft.spec;s.pipeline=s.event.startsWith('deal.')?ctx.pipeline():'main';s.name=s.name.trim();
   draft.design=await ctx.writeDesign('draft',draft.design?.id,draft.design?.revision,s,draft.id,draft.version);
   resetEdits();dirty=false;preview=null;notify(t('Concept opgeslagen. De gedeelde workflow is ongewijzigd.','Draft saved. The shared workflow is unchanged.'));
  }
  if(act==='shift')return relocate(id);
  if(act==='section'){
   const dest={event:'.wf-form [name=event]',match:'.wf-form [name=match]',actions:'.wf-branches',
    simulation:'.wf-lab [name=lab-record]',save:'.wf-form [name=enabled]',top:'.wf-guide button'};
   if(!Object.hasOwn(dest,id))return;
   const target=ctx.root.querySelector(dest[id]);
   if(id==='actions'&&target)target.tabIndex=-1;
   target?.focus({preventScroll:true});target?.scrollIntoView?.({block:'center',behavior:'instant'});return;
  }
  if(act==='jump'){ctx.root.querySelector('.wf-form')?.elements.namedItem(id)?.focus();return}
  const [group,i]=id.split('.');
  if(act==='back'){resetEdits();screen='list';draft=null;dirty=false;preview=null}
  if(act==='stages'){source=id||'new';order=[...stages];labels=Object.fromEntries(stageOptions());gates=structuredClone(prefs().transitions||{});screen='paths'}
  if(act==='source')source=id;
  if(act==='stage-add'&&order.length<13){
   source=Array.from({length:8},(_,i)=>'step'+(i+1)).find(k=>!order.includes(k));labels[source]=t('Nieuwe fase ','Custom stage ')+(order.length-4);order.splice(order.length-2,0,source);
  }
  if(act==='earlier'||act==='later'){
   const at=order.indexOf(source),to=at+(act==='earlier'?-1:1);
   if(at>0&&at<order.length-2&&to>0&&to<order.length-2)order.splice(to,0,...order.splice(at,1));
  }
  if(act==='paths-save'){
   if(order.some(k=>!labels[k].trim())||new Set(order.map(k=>labels[k].trim().toLowerCase())).size!==order.length){
    notify(t('Geef elke fase een unieke naam.','Give every stage a distinct name.'));return;
   }
   await ctx.paths({transitions:structuredClone(gates),stageOrder:[...order],...labels});return;
  }
  if(act==='inside')trail.push(currentBranch()[group][+i]);
  if(act==='outside')trail.pop();
  if(act==='versions')earlier=earlier?null:demo?(revisions.get(draft.id)||[]):await adapter.flows('workspace_rule_versions',{rule_id:draft.id});
  if(act==='revert'){
   const old=earlier.find(v=>v.version===Number(id));
   checkpoint();draft.spec={...structuredClone(old.spec),enabled:false,archived:false};
   dirty=true;preview=null;earlier=null;subject='';
  }
  if(['new','edit','copy','template'].includes(act)){
   resetEdits();earlier=null;trail=[];
   draft=['new','template'].includes(act)?{id:null,version:0,spec:act==='template'?templates()[+id]:template()}:structuredClone(data.rules.find(r=>r.id===id));
   if(act==='copy'){draft.id=null;draft.version=0;draft.spec.enabled=false;draft.spec.name+=' (2)'}
   dirty=false;preview=null;subject='';screen='editor';
  }
  if(['add','remove','up'].includes(act)){
   checkpoint();const items=currentBranch()[group];dirty=true;preview=null;
   if(act==='add')items.push(group==='conditions'?{field:'source',op:'eq',value:''}:task());
   if(act==='remove')items.splice(+i,1);
   if(act==='up')items.splice(+i-1,0,...items.splice(+i,1));
  }
  let cancelWaits=false;
  if(act==='save'&&draft.design&&dirty){notify(t('Sla eerst je conceptwijzigingen op.','Save draft changes before publishing.'));return}
  if(act==='archive'||(act==='save'&&!trail.length)){
   const count=data.runs.filter(r=>r.checkpoint&&r.flow===(act==='save'?draft.id:id)).length;
   cancelWaits=count>0;
   if(count&&!confirm(t('Hiermee stop je lopende uitvoeringen ('+count+'). Opgeslagen acties blijven bestaan. Doorgaan?',
    'This cancels unfinished runs ('+count+'). Saved actions remain. Continue?')))return;
  }
  if(act==='archive'||act==='restore'){
   const rule=data.rules.find(r=>r.id===id);
   const spec={...rule.spec,enabled:false,archived:act==='archive'};
   if(demo){for(const r of data.runs)if(r.flow===id&&r.checkpoint)stop(r,'version');remember(rule);rule.spec=spec;rule.version++}
   else{await adapter.flows('publish_workspace_flow',{cancel_waits:cancelWaits,rule_id:id,expected:rule.version,definition:spec});await refresh()}
   notify(act==='archive'?t('Gearchiveerd. De geschiedenis blijft bewaard.','Archived. Run history is preserved.'):t('Gepauzeerd hersteld.','Restored in paused state.'));
  }
  if(act==='save'&&trail.length){trail.pop();draw();return}
  if(act==='save'){
   const s=draft.spec;s.pipeline=s.event.startsWith('deal.')?ctx.pipeline():'main';s.name=s.name.trim();
   if(demo&&draft.id&&data.rules.find(x=>x.id===draft.id)?.version!==draft.version)throw Error('stale');
   const key=demo?draft.id||crypto.randomUUID():draft.design?
    await adapter.flows('review_workspace_draft',{operation:'publish',item_id:draft.design.id,expected:draft.design.revision,cancel_waits:cancelWaits}):
    await adapter.flows('publish_workspace_flow',{cancel_waits:cancelWaits,rule_id:draft.id,expected:draft.version,definition:s});
   if(draft.design)ctx.forget(draft.design.id);
   if(demo)for(const r of data.runs)if(r.flow===key&&r.checkpoint)stop(r,'version');
   earlier=null;if(demo)remember(data.rules.find(r=>r.id===key));
   if(demo)data.rules=[{id:key,version:draft.version+1,spec:structuredClone(s)},...data.rules.filter(x=>x.id!==key)];
   else await refresh();
   resetEdits();draft=structuredClone(data.rules.find(x=>x.id===key));dirty=false;preview=null;
   notify(t('Workflow gepubliceerd.','Workflow published.'));
  }
  if(act==='preview'||act==='run'){
   const r=find(subject),dry=act==='preview';
   if(draft.design){
    if(!dry||dirty||!r)return;
    preview=demo?decision(draft.spec,r):await adapter.flows('review_workspace_draft',{operation:'preview',item_id:draft.design.id,expected:draft.design.revision,subject_id:r.id});
    draw();ctx.root.querySelector('.wf-approval [role=status]')?.scrollIntoView?.({block:'nearest'});return;
   }
   if(!r||dirty||!draft.id||(!dry&&(!preview||!draft.spec.enabled||entryEvent(draft.spec)||profileEvent(draft.spec))))return;
   if(!dry&&demo&&JSON.stringify(preview)!==JSON.stringify(decision(draft.spec,r)))throw Error('Preview changed');
   const result=demo?(dry?decision(draft.spec,r):simulate(draft,r,'manual/'+r.revision)):
    await adapter.flows('run_workspace_flow',{rule_id:draft.id,expected:draft.version,subject_id:r.id,record_version:r.revision,preview:dry,approved:dry?null:preview});
   if(dry)preview=result;
   else{
    resetEdits();preview=null;screen='list';await ctx.reload();await refresh();
    notify(states[result.status]+'. '+t('Bekijk de geschiedenis.','See recent runs.'));
   }
  }
  if(act==='ack'){
   if(demo)data.runs.find(x=>x.id===id).acknowledged=true;
   else{await adapter.flows('acknowledge_workspace_failure',{receipt:id});await refresh()}
  }
  if(['approve','block','cancel-mail'].includes(act)){
   const m=data.mail.find(x=>x.id===id),operation=act==='cancel-mail'?'cancel':act;
   if(!m||(!demo&&act==='approve'&&!adapter.mailEnabled))return;
   if(act==='approve'&&!confirm((demo?t('Goedkeuring simuleren voor ','Simulate approval for '):t('Ik heb toestemming en keur verzending goed aan ','I have permission and approve sending to '))+m.recipient+'?'))return;
   if(act==='block'&&!confirm(t('Dit adres in de hele werkruimte blokkeren?','Block this address across the workspace?')))return;
   if(demo){
    if(act==='block'){
     (data.blocks??=[]).push(m.recipient.toLowerCase());
     for(const other of data.mail)if(other.recipient.toLowerCase()===m.recipient.toLowerCase()&&['review','approved'].includes(other.status))other.status='blocked';
    }else m.status=act==='approve'?'approved':'cancelled';
   }else{await adapter.flows('review_workspace_mail',{message:id,operation});await refresh()}
  }
  if(act==='advance'&&demo)resume(id);
  if(act==='stop'){
   const run=data.runs.find(x=>x.id===id);
   if(!run?.checkpoint||!confirm(t('Resterende stappen stoppen? Opgeslagen acties blijven bestaan.','Cancel remaining steps? Already saved actions will remain.')))return;
   if(demo)stop(run,'manual');
   else{await adapter.flows('cancel_workspace_wait',{receipt:id,position_index:run.checkpoint.next});await refresh()}
  }
  if(act==='retry'){
   if(demo){const r=data.runs.find(x=>x.id===id);if(r.checkpoint&&gateState(r)!=='ready'){const state=gateState(r);if(state==='hold')r.status='waiting';else stop(r,state)}else simulate(data.rules.find(x=>x.id===r.flow),find(r.subject),r.event_key,r)}
   else await adapter.flows('retry_workspace_flow',{receipt:id});
   await ctx.reload();await refresh();
  }
  if(demo&&['save','archive','restore'].includes(act))for(const r of data.runs){
   if(r.checkpoint&&data.rules.find(x=>x.id===r.flow)?.version!==r.version)stop(r,'version');
  }
  if(act==='sweep'&&demo)sweep();
  if(act==='refresh'){await ctx.reload();await refresh()}
  draw();
  ctx.root.querySelector('.cr-frame').inert=false;
  if(act==='stage-add'){const el=ctx.root.querySelector('[name=wf-label]');el.focus();el.select();return}
  const focus=['store','save','preview'].includes(act)?'.wf-approval':act==='source'?'.wf-path':act==='add'||act==='remove'||act==='up'?'.wf-form':'h3';
  const node=ctx.root.querySelector('.cr-body '+focus);
  if(node){node.tabIndex=-1;node.focus({preventScroll:true});if(['store','preview','save','edit','new','template','copy','stages','run'].includes(act))node.scrollIntoView?.({block:'nearest'})}
 }
 function input(el,type){
  if(el.hasAttribute('data-template-filter')){
   const terms=el.value.toLowerCase().trim().split(/\s+/);
   let matches=0;
   for(const option of ctx.root.querySelectorAll('[data-act=wf-template]')){
    const name=Array.from(option.children,node=>node.textContent).join(' ').toLowerCase();
    option.hidden=!terms.every(term=>name.includes(term));
    if(!option.hidden)matches++;
   }
   el.closest('.wf-find').querySelector('[role=status]').textContent=!el.value.trim()?'':matches?
    t('Gevonden','Matches')+' · '+matches:t('Geen resultaten. Probeer een andere zoekterm.','No matches. Try another word.');
   return;
  }
  if(screen==='quote'&&demo&&el.name==='quote-amount')return tryAmount(el);
  if(el.hasAttribute('data-map-jump')){
   if(type!=='change'||!el.value)return;
   const dest=el.value==='start'?'.wm-start button':'[data-map-step="'+el.value+'"]>button';
   const target=ctx.root.querySelector(dest);el.value='';
   target?.focus({preventScroll:true});target?.scrollIntoView?.({block:'center',inline:'center'});
   return;
  }
  if(el.hasAttribute('data-action-search')){
   for(const button of ctx.root.querySelectorAll('.wm-library [data-act=wf-insert]'))button.hidden=!button.textContent.toLowerCase().includes(el.value.trim().toLowerCase());
   return;
  }
  if(!el.closest('[data-lab-next]'))clearMap();
  if(el.closest('.wf-search'))return clearSearch(el.closest('.wf-search'));
  if(el.closest('.wf-lab')){traceRequests.delete(el.closest('.wf-lab'));invalidateApproval()}
  if(el.closest('[data-lab-next]'))return;
  const trace=ctx.root.querySelector('.wf-lab [role=status]');
  if(trace){simulations.delete(trace.closest('.wf-lab'));trace.textContent=''}
  update(el,type);
  const info=el.closest('.wf-action')?.querySelector('[data-linked]');
  if(info&&draft){
   const key=info.dataset.linked,[side,index]=key.split('.'),node=currentBranch()[side]?.[index];
   if(node?.originRule){
    const wasOpen=info.open;
    info.outerHTML=linkedInfo(node,key);
    if(wasOpen)ctx.root.querySelector('[data-linked="'+key+'"]').open=true;
   }
  }
  const tree=ctx.root.querySelector('.wf-outline>div');
  if(tree&&draft)tree.innerHTML=outlineTree();
  const map=ctx.root.querySelector('.wf-canvas');
  if(map&&draft)map.outerHTML=canvas(draft.spec);
 }
 return {entry,event,refresh,input,action,allowed,exportRules:()=>data.rules,invalidate(){resetEdits();preview=null;screen='list';draft=null;trail=[];dirty=false},render:()=>'<div class="wf">'+(screen==='quote'?quoteDemo():screen==='editor'?editor():screen==='paths'?paths():list())+'</div>',
  unsaved:()=>dirty&&screen==='editor',
  transfer(id){
   for(const run of data.runs)if(run.subject===id&&['waiting','failed'].includes(run.status))stop(run,'record');
   for(const m of data.mail||[])if(m.record===id&&['review','approved'].includes(m.status))m.status='cancelled';
  },
  switchBoard(){resetEdits();screen='list';draft=null;preview=null;trail=[];dirty=false},
  reset(){resetEdits();trail=[];dirty=false;revisions.clear();earlier=null;data=initial();screen='list';draft=null;preview=null},
  failed:()=>data.runs.filter(r=>scope(r.spec)&&r.status==='failed'&&!r.acknowledged).length};
}

// The default stays strict for API callers. Review mode separates invalid rows before any write.
function parseContacts(source, existing, nl=false, mapping=null, review=false) {
 const t=(a,b)=>nl?a:b;
 const fail=(a,b)=>{throw new Error(t(a,b))};
 if(source.length>250000)fail('Bestand te groot.','File is too large.');
 const text=source.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').replace(/^\n+/,'');
 // Count delimiters outside quoted headings. Tabs support pasting a spreadsheet selection.
 const counts=new Map([[',',0],[';',0],['\t',0]]);
 let inQuote=false;
 for(const c of text){
  if(c==='"')inQuote=!inQuote;
  if(inQuote)continue;
  if(c==='\n')break;
  if(counts.has(c))counts.set(c,counts.get(c)+1);
 }
 const separator=[...counts].sort((a,b)=>b[1]-a[1])[0][0];
 const rows=[];let row=[],value='',quoted=false,closed=false;
 for(let i=0;i<=text.length;i++){
  const c=text[i]??'\n';
  if(quoted){
   if(c==='"'&&text[i+1]==='"'){value+='"';i++}
   else if(c==='"'){quoted=false;closed=true}
   else value+=c;
  }else if(c===separator||c==='\n'){
   row.push(value.trim());value='';closed=false;
   if(c==='\n'){if(row.some(Boolean))rows.push(row);row=[]}
  }else if(c==='"'&&!value&&!closed)quoted=true;
  else if(closed||c==='"')fail('Controleer de aanhalingstekens.','Check the quotation marks.');
  else value+=c;
 }
 if(quoted)fail('Sluit de aanhalingstekens.','Unclosed quoted field.');
 const headers=rows.shift()||[];
 if(!headers.length||headers.length>80)fail('Gebruik 1 tot 80 kolommen.','Use 1 to 80 columns.');
 if(mapping==='headers')return headers;
 const aliases={
  name:['company','company name','business','business name','organization','organisation','naam','bedrijf','bedrijfsnaam','organisatie'],
  person:['contact','contact person','contact name','contactpersoon'],
  email:['email address','e mail','e mailadres','emailadres','mail'],
  phone:['phone number','telephone','tel','telefoon','telefoonnummer','mobiel','mobile'],
  owner:['account owner','eigenaar','beheerder'],source:['lead source','bron']
 };
 const allowed=Object.keys(aliases);
 if(mapping==='suggest'){
  const normalized=headers.map(h=>h.toLowerCase().replace(/[-_\s]+/g,' '));
  const fields=normalized.map(h=>allowed.find(k=>k===h||aliases[k].includes(h))||'');
  // Never guess which of two columns with the same meaning to keep.
  return fields.map(k=>fields.indexOf(k)===fields.lastIndexOf(k)?k:'');
 }
 const fields=mapping||headers.map(k=>k.toLowerCase());
 if(fields.length!==headers.length||!fields.includes('name')||fields.some(k=>!(mapping&&k==='')&&!allowed.includes(k)))
  fail('Koppel één kolom aan Bedrijf of naam.','Map one column to Company or name.');
 if(new Set(fields.filter(Boolean)).size!==fields.filter(Boolean).length)
  fail('Koppel elk veld maar één keer.','Map each field only once.');
 if(!rows.length||rows.length>200)fail('Importeer 1 tot 200 contacten.','Import 1 to 200 contacts.');
 const seen=new Map(existing.filter(r=>r.kind==='contact'&&r.email).map(r=>[r.email.trim().toLowerCase(),0]));
 return rows.map((cells,i)=>{
  const number=i+2;
  const r=Object.fromEntries(fields.flatMap((k,j)=>k?[[k,cells[j]||'']]:[]));
  const email=r.email?.toLowerCase();
  let issue='';
  if(cells.length!==fields.length)issue=t('Aantal kolommen klopt niet','Column count differs from the header');
  else if(!r.name)issue=t('Naam ontbreekt','Missing name');
  else if(cells.some((v,j)=>fields[j]&&(v.length>160||/[\u0000-\u001f\u007f\ufffd]/.test(v))))
   issue=t('Controleer tekens en lengte (max. 160)','Check characters and length (160 maximum)');
  else if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))issue=t('Ongeldig e-mailadres','Invalid email');
  else if(email&&seen.has(email))issue=seen.get(email)?
   t('Dubbel e-mailadres · zie regel ','Duplicate email · see record ')+seen.get(email):
   t('Dubbel e-mailadres · al in CRM','Duplicate email · already in CRM');
  if(!issue&&email)seen.set(email,number);
  const contact={...r,kind:'contact',archived:false};
  if(review)return {contact,number,issue};
  if(issue)throw new Error(issue+' · '+t('Regel ','Record ')+number);
  return contact;
 });
}

// Field positions and types stay stable so saved workflow conditions retain their meaning.
function createRegisters(c){
 const {t,escape:e,button:b,field,pick,dialog,demo,admin,byId}=c;
 let filter=null;
 let review=null;
 let books=[],entries=[],rows=[],book='',person='',term='',hidden=false,more=false;
 const rpc=(name,args)=>c.adapter.flows(name,args);
 const current=()=>books.find(x=>x.id===book);
 const close=()=>b('cancel',t('Sluiten','Close'));
 const types=[['text',t('Tekst','Text')],['number',t('Getal','Number')],['date',t('Datum','Date')],['boolean',t('Ja of nee','Yes or no')],['choice',t('Keuzelijst','Choice list')]];
 const heading=name=>'<h3 id="cr-edit-title">'+e(name)+'</h3>';
 const canWrite=()=>!c.readOnly&&!c.locked('contact');
 function reset(){
  review=null;
  books=demo?[{id:'assets',name:t('Installaties','Installations'),fields:[{label:t('Model','Model'),type:'text'},{label:t('Onderhoud op','Service date'),type:'date'}]}]:c.books||[];
  entries=demo?[{id:'example',register_id:'assets',name:t('Warmtepomp','Heat pump'),contact_id:'c0',details:['H12',c.date(30)],revision:1,archived:false}]:[];
  filter=null;book='';person='';term='';hidden=false;rows=[];
 }
 reset();
 const allBooks=async()=>demo?books:rpc('workspace_registers',{});
 const comparisons={eq:t('is gelijk aan','equals'),contains:t('bevat','contains'),gte:t('minimaal / vanaf','at least / on or after'),lte:t('maximaal / tot en met','at most / on or before'),present:t('ingevuld','has a value'),empty:t('leeg','is empty')};
 function filterInput(index,op,value){
  const f=current()?.fields[index];
  if(!f)return '';
  const ops=current().contract?.[index]?.operators||['eq','present','empty',...(f.type==='text'?['contains']:['date','number'].includes(f.type)?['gte','lte']:[])];
  const label=t('Filterwaarde','Filter value');
  return pick('comparison',t('Vergelijking','Comparison'),op,ops.map(k=>[k,comparisons[k]]))+
   (['empty','present'].includes(op)?'':f.type==='boolean'||f.type==='choice'?
    pick('wanted',label,value,[['','—'],...(f.type==='boolean'?[['true',t('Ja','Yes')],['false',t('Nee','No')]]:f.options.map(x=>[x,x]))]):
    field('wanted',label,value,f.type,false,'step="any"'));
 }
 function filterControls(){
  return !current()?'':'<div class="cr-register-filter">'+pick('field_index',t('Filter op veld','Filter by field'),filter?String(filter.field_index):'',
   [['',t('Alle waarden','All values')],...current().fields.map((f,i)=>[String(i),f.label])])+
   '<div data-comparison>'+filterInput(filter?.field_index,filter?.comparison,filter?.wanted)+'</div></div>';
 }
 function changeFilter(el){
  const form=el.closest('form');
  if(form?.dataset.op!=='filter')return;
  const output=form.querySelector('[data-comparison]');
  if(!output)return;
  if(el.name==='book'){form.querySelector('.cr-register-filter').hidden=el.value!==book;return}
  if(!['field_index','comparison'].includes(el.name))return;
  output.innerHTML=filterInput(form.elements.field_index.value,el.name==='comparison'?el.value:'eq','');
  if(el.name==='comparison')form.elements.comparison?.focus();
 }
 function matches(x){
  if(!filter)return true;
  const {field_index:i,comparison:op,wanted:b}=filter;
  const a=(x.details[i]||'').trim();
  if(!a)return op==='empty';
  if(op==='empty'||op==='present')return op==='present';
  if(op==='contains')return a.toLowerCase().includes(b.toLowerCase());
  const decimal=v=>{const [w,d='']=v.replace('-','').split('.');return BigInt(w+d.padEnd(6,'0'))*(v.startsWith('-')?-1n:1n)};
  const norm=current().fields[i].type==='number'?decimal:v=>v.toLowerCase();
  return op==='eq'?norm(a)===norm(b):op==='gte'?norm(a)>=norm(b):norm(a)<=norm(b);
 }
 function table(){
  return '<div class="cr-register-table" role="region" tabindex="0" aria-label="'+e(current().name)+'"><table><thead><tr><th scope="col">'+t('Naam','Name')+'</th><th scope="col">'+t('Relatie','Contact')+'</th>'+
   current().fields.map(f=>'<th scope="col">'+e(f.label)+'</th>').join('')+'</tr></thead><tbody>'+
   rows.map(x=>'<tr><th scope="row">'+b('reg-edit',x.name,x.id)+'</th><td>'+e(byId(x.contact_id)?.name)+'</td>'+
    current().fields.map((f,i)=>'<td>'+e(!x.details[i]?'—':f.type==='boolean'?(x.details[i]==='true'?t('Ja','Yes'):t('Nee','No')):x.details[i])+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 }
 async function page(cursor,all=false){
  if(!demo&&!all&&filter)return rpc('filter_workspace_entries',{book,person:person||null,hidden,term,cursor_id:cursor,...filter});
  if(!demo)return rpc('workspace_entries',{book:all?null:book||null,person:all?null:person||null,hidden:all?null:hidden,term:all?'':term,cursor_id:cursor});
  return entries.filter(x=>(!cursor||x.id>cursor)&&(all||((!book||x.register_id===book)&&(!person||x.contact_id===person)&&x.archived===hidden&&matches(x)&&c.live(byId(x.contact_id))&&
   [x.name,byId(x.contact_id)?.name,...x.details].join(' ').toLowerCase().includes(term.toLowerCase())))).sort((a,b)=>a.id<b.id?-1:1).slice(0,51);
 }
 async function exportData(){
  const registers=await allBooks(),items=[];
  for(;;){
   const next=await page(items.at(-1)?.id||null,true);
   items.push(...next.slice(0,50));if(next.length<=50)break;
  }
  if(demo||!admin)return {registers,entries:items};
  const relationships=[];
  for(;;){
   const next=await rpc('directory_export_links',{after_id:relationships.at(-1)?.id||null});
   relationships.push(...next.slice(0,200));if(next.length<=200)break;
  }
  return {registers,entries:items,relationships,relationshipTypes:await rpc('relationship_types',{})};
 }
 async function list(append=false){
  review=null;
  const next=await page(append?rows.at(-1)?.id:null);
  more=next.length>50;rows=[...(append?rows:[]),...next.slice(0,50)];
  dialog.innerHTML=heading(person?byId(person)?.name:t('Eigen registers','Custom registers'))+
   '<p>'+t('Koppel bijvoorbeeld voertuigen, contracten of installaties aan een relatie.','Track vehicles, contracts or installations against a contact.')+'</p>'+
   '<form class="cr-register" data-op="filter">'+pick('book',t('Register','Register'),book,[['',t('Alle registers','All registers')],...books.map(x=>[x.id,x.name])])+
   field('term',t('Zoeken in registers','Search registers'),term,'search')+filterControls()+'<button>'+t('Zoeken','Search records')+'</button></form>'+
   '<div class="cr-buttons">'+(admin?b('reg-define',t('+ Register','+ Record type')):'')+
   (current()&&admin&&!c.readOnly?b('reg-schema',t('Velden beheren','Manage fields')):'')+
   (current()?.contract&&admin&&canWrite()&&person&&!hidden&&rows.length?
    b('reg-review',t('Velden controleren','Review fields')):'')+
   (current()&&canWrite()&&!hidden?b('reg-edit',t('+ Item','+ Entry'),'','cr-primary'):'')+
   b('reg-archive',hidden?t('Actieve items','Active entries'):t('Archief bekijken','Archived entries'))+close()+'</div><p role="alert"></p>'+
   (rows.length?current()?table():rows.map(x=>'<article class="cr-entry">'+b('reg-edit',x.name,x.id)+'<small>'+e([books.find(y=>y.id===x.register_id)?.name,byId(x.contact_id)?.name,...x.details].filter(Boolean).join(' · '))+'</small></article>').join(''):
    '<p>'+t('Geen items. Kies een register om iets toe te voegen.','No entries here. Select a record type to add an entry.')+'</p>')+
   (more?b('reg-more',t('Meer tonen','Show more')):'');
  if(!dialog.open)dialog.showModal();
 }
 const column=(i,v)=>'<fieldset><legend>'+t('Veld ','Field ')+i+'</legend>'+field('label',t('Veldnaam','Field label'),v?.label||'','text',true)+
  (v?'<input type="hidden" name="type" value="'+e(v.type)+'"><small>'+e(types.find(x=>x[0]===v.type)?.[1])+'</small>':pick('type',t('Type','Type'),'text',types))+
  '<label class="cr-options" '+(v?.type==='choice'?'':'hidden')+'>'+t('Opties, gescheiden door komma’s','Options, separated by commas')+
  '<input name="options" maxlength="1040" value="'+e((v?.options||[]).join(', '))+'"><small>'+t('Gebruik 2 tot 20 unieke opties. Behoud bestaande opties.','Use 2 to 20 distinct options. Keep existing options.')+'</small></label>'+
  '<label class="wf-check"><input name="required'+i+'" type="checkbox" '+(v?.required?'checked':'')+'>'+t('Verplicht','Required')+'</label></fieldset>';
 function define(existing){
  dialog.innerHTML='<form class="cr-register" data-op="'+(existing?'revise':'create')+'">'+heading(existing?t('Velden beheren','Manage fields'):t('Nieuw register','New record type'))+
   '<p>'+t('Je kunt velden hernoemen en toevoegen. Bestaande typen en volgorde blijven vast voor workflows. Verplichte waarden gelden bij de volgende actieve opslag.','Rename or append fields. Existing types and positions stay fixed for workflows. Required values apply when an active entry is next saved.')+'</p>'+
   field('title',t('Naam register','Record type name'),existing?.name||'','text',true)+(existing?existing.fields.map((v,i)=>column(i+1,v)).join(''):column(1))+
   (existing?.fields.length===8?'':b('reg-field',t('+ Veld','+ Field')))+
   '<p role="alert"></p><button class="cr-primary">'+(existing?t('Velden opslaan','Save fields'):t('Register maken','Create record type'))+'</button>'+close()+'</form>';
 }
 function valueControl(v,key,value){
  const label=e(v.label)+(v.required?' *':'');
  return ['choice','boolean'].includes(v.type)?
   pick(key,label,value,[['','—'],...(v.type==='choice'?v.options.map(o=>[o,o]):[['true',t('Ja','Yes')],['false',t('Nee','No')]])]):
   field(key,label,value,v.type,false,v.type==='number'?'step="any"':'');
 }
 function spreadsheet(){
  if(!review.report)return '';
  return '<details class="cr-sheet"><summary>'+t('Overzicht en CSV','Summary & CSV')+'</summary>'+
   '<p>'+t('Opgeslagen waarden','Saved values')+'</p>'+
   review.report.map((r,i)=>'<div><strong>'+e(review.contract[i].label)+'</strong> · '+r.filled+'/'+review.rows.length+
    t(' ingevuld',' filled')+(r.total===undefined?'':' · '+t('totaal ','total ')+e(r.total))+'</div>').join('')+
   (review.sheet?'<p>'+t('Bewerk alleen de veldwaarden. Importeer als tekst en bewaar als UTF-8 CSV met komma’s.','Edit only field values. Import as text and save as comma-separated UTF-8 CSV.')+'</p>'+
    '<div class="cr-buttons"><button type="button" data-download>'+t('CSV downloaden','Download CSV')+'</button>'+
    '<button type="button" data-upload>'+t('CSV controleren','Review CSV')+'</button></div><input hidden type="file" accept=".csv,text/csv">':
    '<p>'+t('Te groot voor CSV. Bewerk de velden hier.','Too large for CSV. Edit the fields here.')+'</p>')+
    '<p role="status"></p></details>';
 }
 function wireSheet(){
  const form=dialog.querySelector('form[data-op=preview]'),box=form.querySelector('.cr-sheet');
  const file=box?.querySelector('[type=file]'),snapshot=review;
  if(!file)return;
  const status=box.querySelector('[role=status]');
  let dirty=false;
  form.oninput=event=>{if(event.target!==file)dirty=true};
  box.querySelector('[data-download]').onclick=()=>{
   const url=URL.createObjectURL(new Blob(['\ufeff',snapshot.sheet],{type:'text/csv;charset=utf-8'}));
   const link=document.createElement('a');
   link.href=url;link.download='flowtus-register.csv';link.click();
   setTimeout(()=>URL.revokeObjectURL(url),30000);
  };
  box.querySelector('[data-upload]').onclick=()=>file.click();
  file.onchange=async()=>{
   const source=file.files[0];file.value='';
   if(!source)return;
   status.textContent=t('Bestand controleren…','Checking file…');
   try{
    if(source.size>100000)throw Error('Size');
    const sheet=new TextDecoder('utf-8',{fatal:true}).decode(await source.arrayBuffer());
    const edits=await rpc('read_sheet',{book:snapshot.book,person:snapshot.person,expected:snapshot.expected,sheet});
    if(review!==snapshot||!form.isConnected||!dialog.open)return;
    if(dirty||snapshot.edited){
     status.textContent=t('Controleer eerst je eigen wijzigingen.','Review your unsaved edits first.');return;
    }
    await reviewAction('preview',edits,()=>review===snapshot&&form.isConnected&&dialog.open&&!dirty);
    status.textContent=dirty?t('Controleer eerst je eigen wijzigingen.','Review your unsaved edits first.'):'';
   }catch{
    status.textContent=t('Controleer de kolommen en waarden. Is een item gewijzigd? Open het overzicht opnieuw en download de CSV.','Check the file for changed columns or invalid values. If an entry changed, reopen this view and download a fresh CSV.');
   }
  };
 }
 function reviewForm(){
  const {contract,rows:items}=review;
  const missing=items.reduce((sum,row)=>sum+contract.filter(v=>v.required&&!row.values[v.key]).length,0);
  dialog.innerHTML='<form class="cr-register" data-op="preview">'+heading(current().name)+
   '<p>'+e(byId(person).name)+' · '+items.length+(items.length===1?t(' actief item',' active entry'):t(' actieve items',' active entries'))+' · '+
   (missing?missing+t(' verplicht in te vullen',' required values missing'):t('Alle verplichte velden ingevuld','Required fields complete'))+'</p>'+
   spreadsheet()+items.map((row,i)=>'<fieldset><legend>'+e(row.name)+'</legend>'+
    contract.map(v=>valueControl(v,i+'-'+v.key,row.values[v.key])).join('')+'</fieldset>').join('')+
   '<p role="alert"></p><div class="cr-buttons">'+b('reg-list',t('Annuleren','Cancel'))+
   '<button class="cr-primary">'+t('Wijzigingen bekijken','Review changes')+'</button></div></form>';
  wireSheet();
 }
 async function reviewAction(act,uploaded,valid){
  const scope={book,person,expected:current().revision};
  if(act==='review'){
   review=await rpc('export_fields',scope);
   if(!review.rows.length)return list();
   return reviewForm();
  }
  if(!review||review.book!==book||review.person!==person||review.expected!==scope.expected)throw Error('Refresh');
  if(act==='correct')return reviewForm();
  if(act==='preview'){
   const data=new FormData(dialog.querySelector('form'));
   const edits=uploaded||review.rows.map((row,i)=>({...row,values:Object.fromEntries(review.contract.map(v=>
    [v.key,data.get(i+'-'+v.key).trim()]))}));
   const changes=await rpc('preview_fields',{...scope,rows:edits});
   if(valid&&!valid())return;
   if(!changes.length){
    dialog.querySelector('[role=alert]').textContent=t('Geen wijzigingen.','No changes to save.');
    return;
   }
   review.rows=edits;review.edited=true;
   dialog.innerHTML=heading(t('Wijzigingen bekijken','Review changes'))+'<p>'+e(byId(person).name)+' · '+e(current().name)+'</p>'+
    changes.map(row=>'<section class="cr-field-diff"><strong>'+e(row.name)+'</strong>'+
     review.contract.filter(v=>row.values[v.key]!==row.after[v.key]).map(v=>
      '<p>'+e(v.label)+'</p><div><del>'+e(row.values[v.key]||'—')+'</del> → <strong>'+e(row.after[v.key]||'—')+'</strong></div>').join('')+'</section>').join('')+
    '<p role="alert"></p><div class="cr-buttons">'+b('reg-correct',t('Aanpassen','Edit values'))+
    b('reg-apply',t('Wijzigingen opslaan','Save changes'),'','cr-primary')+'</div>';
   return;
  }
  await rpc('apply_fields',{...scope,rows:review.rows});
  review=null;
  await c.changed(null);
  await list();
  dialog.querySelector('[role=alert]').textContent=t('Wijzigingen opgeslagen.','Changes saved.');
 }
 function editor(id){
  const x=rows.find(y=>y.id===id),def=x?books.find(y=>y.id===x.register_id):current();
  dialog.innerHTML='<form class="cr-register" data-op="write" data-id="'+e(id)+'">'+heading(def.name)+
   '<fieldset '+(canWrite()?'':'disabled')+'>'+field('title',t('Naam','Entry name'),x?.name,'text',true)+
   pick('person',t('Relatie','Linked contact'),x?.contact_id||person,[['',t('Kies een relatie','Select contact')],...c.contacts().map(y=>[y.id,y.name])])+
   def.fields.map((v,i)=>valueControl(v,'value'+i,x?.details[i]||'')).join('')+
   (x?'<label class="wf-check"><input type="checkbox" name="hidden" '+(x.archived?'checked':'')+'>'+t('Gearchiveerd','Archived')+'</label>':'')+'</fieldset>'+
   '<p role="alert"></p>'+(canWrite()?'<button class="cr-primary">'+t('Item opslaan','Save entry')+'</button>':'')+b('reg-list',t('Terug','Back to entries'))+'</form>';
 }
 async function action(act,id){
  if(['review','preview','correct','apply'].includes(act)&&admin&&canWrite()&&person&&current()?.contract)return reviewAction(act);
  if(act==='open'){filter=null;books=await allBooks();person=id;book=books.length===1?books[0].id:'';hidden=false;term='';return list()}
  if(act==='archive'){hidden=!hidden;return list()}
  if(act==='more'||act==='list')return list(act==='more');
  if(act==='define'&&admin)return define();
  if(act==='schema'&&admin&&!c.readOnly)return define(current());
  if(act==='edit')return editor(id);
  const f=dialog.querySelector('form'),data=new FormData(f);
  if(act==='field'){
   const n=f.querySelectorAll('fieldset').length,btn=f.querySelector('[data-act=reg-field]');
   if(n<8)btn.insertAdjacentHTML('beforebegin',column(n+1));
   if(n>=7)btn.disabled=true;return;
  }
  if(act==='filter'){
   const index=data.get('field_index'),comparison=data.get('comparison'),wanted=String(data.get('wanted')||'').trim();
   const next=book===data.get('book')&&index?{field_index:Number(index),comparison,wanted}:null;
   if(next&&!['present','empty'].includes(comparison)&&!wanted)throw Error('missing filter');
   const previous={book,term,filter};
   filter=next;book=data.get('book');term=data.get('term').trim();
   try{return await list()}catch(error){book=previous.book;term=previous.term;filter=previous.filter;throw error}
  }
  const name=data.get('title').trim();if(!name)throw Error('name');
  if(['create','revise'].includes(act)&&admin&&!c.readOnly){
   const labels=data.getAll('label').map(x=>x.trim()),formats=data.getAll('type');
   if(name.length>64||labels.some(x=>!x||x.length>50)||new Set(labels.map(x=>x.toLowerCase())).size!==labels.length||books.some(x=>(act!=='revise'||x.id!==book)&&x.name.toLowerCase()===name.toLowerCase()))throw Error('fields');
   const fields=labels.map((label,i)=>{
    const f={label,type:formats[i],required:data.has('required'+(i+1))};
    if(f.type==='choice'){
     const options=String(data.getAll('options')[i]||'').split(',').map(x=>x.trim());
     if(options.length<2||options.length>20||options.some(x=>!x||x.length>50)||
       new Set(options.map(x=>x.toLowerCase())).size!==options.length||
       (act==='revise'&&current().fields[i]?.options?.some(x=>!options.includes(x))))throw Error('options');
     f.options=options;
    }
    return f;
   });
   if(act==='revise'){
    const old=current();
    const updated=demo?{...old,name,fields}:await rpc('revise_register',{book,expected:old.revision,label:name,columns_spec:fields});
    books=books.map(x=>x.id===book?updated:x);return list();
   }
   const added=demo?{id:crypto.randomUUID(),name,fields}:await rpc('add_workspace_register',{label:name,columns_spec:fields});
   filter=null;books.push(added);book=added.id;term='';hidden=false;return list();
  }
  if(act==='write'&&canWrite()){
   const x=rows.find(y=>y.id===id),def=x?books.find(y=>y.id===x.register_id):current();
   const contact_id=data.get('person'),details=def.fields.map((v,i)=>data.get('value'+i).trim()),archived=data.has('hidden');
   if(!archived&&details.some((v,i)=>!v&&def.fields[i].required))throw Error('required');
   if(!contact_id||details.some((v,i)=>v&&def.fields[i].type==='number'&&!/^-?\d{1,14}(\.\d{1,6})?$/.test(v)))throw Error('values');
   if(demo)entries=[{id:id||crypto.randomUUID(),register_id:def.id,name,contact_id,details,archived,revision:(x?.revision||0)+1},...entries.filter(y=>y.id!==id)];
   else await rpc('write_workspace_entry',{book:def.id,item_id:id||null,expected:x?.revision||0,person:contact_id,label:name,details_list:details,hidden:archived});
   await c.changed(demo?entries[0]:null,x);term='';return list();
  }
 }
 return {action,changeFilter,reset,exportData,books:()=>books};
}

// Private table layouts operate on the same permitted records as the normal list.
function createTables(c){
 const {t,escape:e,button:b,pick,field,dialog,byId,fold,money,badge,day,assignee,date}=c;
 let active=null,edit=null,limit=50,exportCurrent=null;
 const labels=()=>({
  name:t('Naam','Name'),contact:t('Relatie','Contact'),person:t('Contactpersoon','Contact person'),
  email:'Email',phone:t('Telefoon','Phone'),source:t('Bron','Source'),owner:t('Beheerder','Owner'),
  stage:t('Fase','Stage'),amount:t('Waarde','Value'),close_on:t('Sluitdatum','Close date'),follow_on:t('Opvolging','Follow-up date'),
  deal:t('Kans','Deal'),status:'Status',assigned:t('Toegewezen aan','Assigned to'),due:t('Deadline','Due date'),
  updated:t('Bijgewerkt','Updated'),...Object.fromEntries(c.fields().map(k=>[k,c.prefs()[k]]))
 });
 const keys=()=>['name',...({contact:['person','email','phone'],deal:['contact','stage','amount','close_on','follow_on'],
  task:['contact','deal','status','assigned','due'],note:['contact','deal']}[c.view()]),'owner','source',...c.fields(),'updated'];
 const type=k=>k==='amount'?'number':['due','close_on','follow_on','updated'].includes(k)?'date':'text';
 const ops=k=>[['eq',t('is','equals')],['ne',t('is niet','does not equal')],...(type(k)==='text'?[['has',t('bevat','contains')]]:
  [['lt','<'],['le','≤'],['gt','>'],['ge','≥'],...(type(k)==='date'?[['past',t('vóór vandaag','before today')],['today',t('vandaag','today')],['week',t('komende 7 dagen','next 7 days')]]:[])]),
  ['empty',t('leeg','empty')],['set',t('ingevuld','has a value')]];
 const needs=op=>!['empty','set','past','today','week'].includes(op);
 const choices=()=>keys().map(k=>[k,labels()[k]]);
 function value(r,k){
  const contact=r.kind==='contact'?r:byId(r.contact_id);
  if(k.startsWith('field'))return contact?.extra?.[k]??'';
  switch(k){
   case 'contact':return contact?.name||'';
   case 'deal':return byId(r.deal_id)?.name||'';
   case 'stage':return c.prefs()[r.stage]||r.stage;
   case 'status':return badge(r);
   case 'assigned':return r.assignee_id?assignee(r.assignee_id):'';
   case 'amount':return (r.cents||0)/100;
   case 'source':case 'owner':return contact?.[k]||'';
   case 'updated':return r.updated_at?new Date(r.updated_at).toLocaleDateString('sv-SE'):'';
   default:return r[k]??'';
  }
 }
 function test(r,{key,op,val}){
  const raw=value(r,key);
  if(op==='empty')return raw==='';
  if(raw==='')return false;
  if(op==='set')return true;
  if(op==='past')return raw<date(0);
  if(op==='today')return raw===date(0);
  if(op==='week')return raw>=date(0)&&raw<date(7);
  const a=type(key)==='number'?Number(raw):fold(raw),v=type(key)==='number'?Number(val):fold(val);
  return op==='has'?a.includes(v):({eq:a===v,ne:a!==v,lt:a<v,le:a<=v,gt:a>v,ge:a>=v})[op];
 }
 const valid=x=>x&&x.view===c.view()&&x.board===c.board()&&typeof x.name==='string'&&typeof x.search==='string'&&typeof x.filter==='string'&&
  ['all','any'].includes(x.mode)&&['asc','desc'].includes(x.direction)&&keys().includes(x.sort)&&Array.isArray(x.columns)&&x.columns[0]==='name'&&
  x.columns.every(k=>keys().includes(k))&&Array.isArray(x.conditions)&&x.conditions.length<=8&&x.conditions.every(v=>v&&keys().includes(v.key)&&
   ops(v.key).some(([k])=>k===v.op)&&typeof v.val==='string');
 function render(list){
  exportCurrent=null;
  if(!valid(active))return null;
  const {columns,conditions,mode,sort,direction}=active;
  const rows=list.filter(r=>!conditions.length||conditions[mode==='all'?'every':'some'](v=>test(r,v)));
  if(!rows.length&&c.empty)return c.empty(conditions.length>0);
  const collator=new Intl.Collator(undefined,{numeric:true,sensitivity:'base'});
  rows.sort((a,b)=>{
   const x=value(a,sort),y=value(b,sort);
   if(x===''||y==='')return Number(x==='')-Number(y==='');
   return (direction==='asc'?1:-1)*(type(sort)==='number'?x-y:collator.compare(String(x),String(y)))||collator.compare(a.name,b.name);
  });
  if(c.download&&rows.length){
   // The page limit is for rendering only. Export every match in displayed order.
   const view=c.view(),headers=columns.map(k=>labels()[k]);
   exportCurrent=()=>c.download(view,headers,rows.map(r=>columns.map(k=>value(r,k))));
  }
  function cell(r,k){
   if(k==='name')return b(r.kind==='contact'?'open':'edit',r.name,r.id);
   const v=value(r,k),text=k==='amount'?money(r.cents):type(k)==='date'?day(v)||'—':v===''?'—':v;
   const editable=c.inline?.(r,k);
   if(!editable)return e(text);
   return '<button type="button" class="fd-cell" data-act="cell" data-id="'+e(r.id)+'" aria-label="'+
    e(t('Wijzig ','Edit ')+labels()[k]+' · '+r.name+' · '+text)+'">'+e(text)+'</button>';
  }
  return '<div class="cr-table-summary"><p role="status">'+e(active.name||t('Tabel','Table'))+' · '+rows.length+' '+(rows.length===1?t('resultaat','result'):t('resultaten','results'))+' · '+conditions.length+' '+(conditions.length===1?t('voorwaarde','condition'):t('voorwaarden','conditions'))+'</p>'+
   (exportCurrent?b('table-csv',t('Exporteer','Export')+' CSV ('+rows.length+')'):'')+'</div>'+
   '<div class="cr-grid-scroll" tabindex="0" role="region" aria-label="'+t('Gegevens','Records')+'"><table><thead><tr>'+
   columns.map(k=>'<th scope="col" data-field="'+e(k)+'"'+(k===sort?' aria-sort="'+(direction==='asc'?'ascending':'descending')+'"':'')+'>'+b('table-sort',labels()[k]+(sort===k?(direction==='asc'?' ↑':' ↓'):''),k)+'</th>').join('')+
   '</tr></thead><tbody>'+rows.slice(0,limit).map(r=>'<tr>'+columns.map(k=>'<td data-field="'+e(k)+'">'+cell(r,k)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'+
   (rows.length>limit?b('table-more',t('Meer tonen','Show more')):'');
 }
 const saved=()=>c.designs().filter(d=>d.kind==='view'&&d.body.view===c.view()&&d.body.board===c.board());
 function controls(){
  return '<div class="cr-saved">'+(c.inline&&!active&&c.view()!=='note'?b('table-quick',t('Tabelweergave','Table view')):'')+b('table-open',active?t('Tabel aanpassen','Edit table'):t('Tabel en filters','Table and filters'))+
   (active?b('table-reset',t('Standaardweergave','Default layout')):'')+saved().map(d=>b('table-load',t('Privé · ','Private · ')+d.body.name,d.id,active?.id===d.id?'cr-current-view':'')).join('')+'</div>';
 }
 function paint(){
  const x=edit,L=labels();
  dialog.innerHTML='<form class="cr-table-form"><div class="cr-edit-head"><h3 id="cr-edit-title"><span class="cr-intent">Flowtus CRM</span>'+t('Mijn tabel','My table')+'</h3>'+
   '<button type="button" class="cr-edit-close" data-act="cancel" aria-label="'+t('Editor sluiten','Close editor')+'">×</button></div><p>'+
   t('Alleen jij ziet deze weergave. De huidige zoekterm en het basisfilter blijven gelden.','Only you see this layout. Your current search and basic filter still apply.')+'</p>'+
   (c.writable()?field('layoutName',t('Naam voor privéweergave (optioneel)','Private view name (optional)'),x.name,'text',false,'placeholder="'+t('Bijvoorbeeld open offertes','For example, open quotes')+'"'):'')+
   (x.conditions.length>1?pick('layoutMode',t('Toon records die voldoen aan','Match'),x.mode,[['all',t('Alle voorwaarden','All conditions')],['any',t('Minstens één','Any condition')]]):'')+
   x.conditions.map(({key,op,val},i)=>'<fieldset><legend>'+t('Voorwaarde ','Condition ')+(i+1)+'</legend>'+pick('key'+i,t('Veld','Field'),key,choices())+pick('op'+i,t('Vergelijking','Operator'),op,ops(key))+
    (needs(op)?field('val'+i,t('Vergelijk met','Compare with'),val,type(key),true,type(key)==='number'?'step="0.01"':''):'')+b('table-drop',t('Verwijder','Remove'),String(i))+'</fieldset>').join('')+
   (x.conditions.length<8?b('table-add',t('+ Voorwaarde toevoegen','+ Add condition')):'')+
   '<details open><summary>'+t('Kolommen','Columns')+'</summary>'+keys().slice(1).sort((a,b)=>(x.columns.includes(a)?x.columns.indexOf(a):99)-(x.columns.includes(b)?x.columns.indexOf(b):99)).map(k=>
    '<div class="cr-col-choice"><label><input type="checkbox" name="col-'+k+'" '+(x.columns.includes(k)?'checked':'')+'>'+e(L[k])+'</label>'+
    (x.columns.indexOf(k)>1?b('table-up',t('Omhoog · ','Move up · ')+L[k],k):'')+'</div>').join('')+'</details>'+
   pick('layoutSort',t('Sorteren op','Sort by'),x.sort,choices())+pick('layoutDir',t('Volgorde','Order'),x.direction,[['asc',t('Oplopend','Ascending')],['desc',t('Aflopend','Descending')]])+
   '<p role="alert"></p>'+
   (c.writable()?'<div class="cr-buttons cr-view-actions">'+b('table-save',edit.id?t('Wijzigingen opslaan','Update private view'):t('Privé opslaan','Save private view'))+(edit.id?b('table-copy',t('Kopie opslaan','Save copy'))+b('table-delete',t('Verwijder weergave','Delete view')):'')+'</div>':'')+
   '<div class="cr-buttons cr-edit-actions">'+b('cancel',t('Annuleren','Cancel'))+'<button class="cr-primary">'+t('Toepassen','Apply table')+'</button></div></form>';
  const form=dialog.querySelector('.cr-table-form');
  c.bindEditorFeedback(form,'table');
  for(const up of form.querySelectorAll('[data-act=table-up]')){
   up.setAttribute('aria-label',up.textContent);
   up.title=up.textContent;
   up.innerHTML='<svg aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M12 19V5m-6 6 6-6 6 6"/></svg>';
  }
 }
 function input(el){
  const k=el.name;
  if(!el.closest('.cr-table-form'))return false;
  const prop={layoutName:'name',layoutSort:'sort',layoutMode:'mode',layoutDir:'direction'}[k];
  if(prop){edit[prop]=el.value;return true}
  if(k.startsWith('col-')){
   const col=k.slice(4);edit.columns=edit.columns.filter(v=>v!==col);if(el.checked)edit.columns.push(col);
  }else{
   const m=/^(key|op|val)(\d+)$/.exec(k);if(!m)return true;
   const v=edit.conditions[+m[2]];v[m[1]]=el.value;
   if(m[1]==='val')return true;
   if(m[1]==='key'){v.op='eq';v.val=''}
  }
  paint();dialog.querySelector('[name="'+k+'"]')?.focus();return true;
 }
 function apply(x){
  active=x;limit=50;if(x)c.base(x.search,x.filter);
  if(dialog.open)dialog.close();c.draw();
 }
 async function action(act,id){
  if(act==='csv'&&exportCurrent)return exportCurrent();
  if(act==='open'){
   edit=structuredClone(valid(active)?active:{name:'',view:c.view(),board:c.board(),columns:keys().slice(0,4),mode:'all',conditions:[],sort:'name',direction:'asc'});
   Object.assign(edit,c.base());paint();dialog.showModal();return;
  }
  if(act==='quick'&&c.inline){
   const columns={contact:['name','person','email','phone','source','owner'],task:['name','contact','assigned','due','status'],deal:['name','contact','stage','amount','close_on']}[c.view()];
   if(columns)return apply({name:'',view:c.view(),board:c.board(),columns,mode:'all',conditions:[],sort:'name',direction:'asc',...c.base()});
  }
  if(act==='reset'){c.base('','all');return apply(null)}
  if(act==='load'){
   const d=saved().find(x=>x.id===id);
   if(!valid(d?.body))return c.notify(t('Controleer verborgen velden.','Check for hidden fields before reopening this view.'));
   return apply({...structuredClone(d.body),id,revision:d.revision});
  }
  if(act==='more'){limit+=50;c.draw();return}
  if(act==='sort'){active.direction=active.sort===id&&active.direction==='asc'?'desc':'asc';active.sort=id;c.draw();return}
  if(act==='add')edit.conditions.push({key:'name',op:'has',val:''});
  else if(act==='drop')edit.conditions.splice(+id,1);
  else if(act==='up'){const i=edit.columns.indexOf(id);edit.columns.splice(i-1,0,...edit.columns.splice(i,1))}
  else{
   const error=msg=>c.showFieldError(dialog.querySelector('[name=layoutName]'),msg);
   if(act==='delete'){
    if(!confirm(t('Deze privéweergave verwijderen?','Delete this private view?')))return;
    await c.write('view',edit.id,edit.revision,null);return apply(null);
   }
   if(!dialog.querySelector('form').reportValidity())return;
   if(act==='apply')return apply(structuredClone(edit));
   if(!edit.name.trim()||edit.name.length>100)return error(t('Geef de weergave een naam van maximaal 100 tekens.','Enter a view name of up to 100 characters.'));
   const body={...edit,name:edit.name.trim()};delete body.id;delete body.revision;
   const copy=act==='copy',d=await c.write('view',copy?null:edit.id,copy?0:edit.revision,body);
   return apply({...body,id:d.id,revision:d.revision});
  }
  paint();
  const next=act==='add'?dialog.querySelector('fieldset:last-of-type select'):
   act==='up'?dialog.querySelector('[name="col-'+id+'"]'):null;
  (next||dialog.querySelector('[data-act=table-add]'))?.focus();
 }
 return {isActive:()=>!!active,controls,render,input,action,reset:()=>{active=null}};
}

// The editor stays mounted, including local drafts and file selections.
// Use the owner's document so the same interaction works in embedded previews.
function reviewDiscard(owner, t, discard, copy={}) {
 if(!owner.open||owner.querySelector('.ft-discard'))return;
 const doc=owner.ownerDocument;
 const prompt=doc.createElement('dialog');
 prompt.className='ft-discard';
 prompt.setAttribute('role','alertdialog');
 prompt.setAttribute('aria-labelledby','ft-discard-question');
 const heading=doc.createElement('h3');
 heading.id='ft-discard-question';
 heading.textContent=copy.question||t('Niet-opgeslagen wijzigingen wissen?','Discard unsaved changes?');
 const keep=doc.createElement('button'),remove=doc.createElement('button');
 keep.type=remove.type='button';
 keep.textContent=t('Verder bewerken','Keep editing');
 remove.textContent=copy.confirm||t('Wijzigingen wissen','Discard changes');
 if(owner.closest('.cr')){
  keep.className='cr-primary';
  remove.className='cr-danger';
 }
 keep.autofocus=true;
 const finish=accepted=>{
  const current=owner.open&&owner.isConnected&&owner.contains(prompt);
  prompt.close();
  prompt.remove();
  if(current&&accepted)discard();
 };
 keep.onclick=()=>finish(false);
 remove.onclick=()=>finish(true);
 prompt.oncancel=event=>{event.preventDefault();finish(false)};
 prompt.append(heading);
 if(copy.detail){
  const detail=doc.createElement('p');
  detail.textContent=copy.detail;
  prompt.append(detail);
 }
 prompt.append(keep,remove);
 owner.append(prompt);
 prompt.showModal();
}






// Shared by the authenticated application and the isolated studio example.
// Adapters return authoritative records after a write. No browser storage is used here.
function mountWorkspace(root, options = {}) {
 const nl=options.lang==='nl', t=(a,b)=>nl?a:b, locale=nl?'nl-NL':'en-GB';
 const demo=!options.adapter, admin=!options.readOnly&&(demo||options.admin);
 const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const daily=options.private&&options.connected&&!options.readOnly&&window.flowDay;
 let scope='mine',selectedDate='',agendaOrigin=null;
 const icons={
  development:'M3 19V5m0 14h18M6 14l5-5 4 3 6-7m-5 0h5v5',
  today:'M3 5h18v16H3z M7 3v4m10-4v4M3 10h18M8 15l3 3 5-5',
  deal:'M3 4h4v15H3z M10 4h4v9h-4z M17 4h4v12h-4z',
  contact:'M15 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0 M4 20a7.5 7.5 0 0 1 15 0',
  task:'M19 12v8H4V5h10 M9 10l3 3 9-10',
  note:'M4 3h16v12l-6 6H4z M14 21v-6h6 M8 8h8 M8 12h4',
  report:'M4 20V10m7 10V4m7 16v-7',
  flows:'M3 3h6v6H3z M15 15h6v6h-6z M6 9v9h9 M17 4v6m-3-3h6',
  settings:'M3 7h4m4 0h10M3 17h10m4 0h4M7 5h4v4H7z M13 15h4v4h-4z'
 };
 const title={development:t('Acquisitie','Development'),today:t('Vandaag','Today'),flows:'Workflows',contact:t('Relaties','Contacts'),deal:t('Verkoop','Pipeline'),task:t('Taken','Tasks'),note:t('Notities','Notes'),report:t('Overzicht','Reports'),settings:t('Instellingen','Settings')};
 const singular={contact:t('Contact','Contact'),deal:t('Kans','Deal'),task:t('Taak','Task'),note:t('Notitie','Note')};
 // Stable slots keep existing values when a label changes or a field is hidden.
 const slots=['field1','field2','field3','field4'];
 const visibleFields=()=>slots.filter(k=>prefs()[k]);
 const team=demo?[{id:'mila',label:'Mila',self:true},{id:'jonas',label:'Jonas',self:false}]:(options.team||[]);
 const me=team.find(m=>m.self)?.id;
 const assignee=id=>team.find(m=>m.id===id)?.label||t('Niet toegewezen','Unassigned');
 const stages=['new','active','proposal','won','lost'];
 const defaults={new:t('Nieuw','New'),active:t('In gesprek','In progress'),proposal:t('Offerte','Proposal'),won:t('Gewonnen','Won'),lost:t('Verloren','Lost'),deal:true,task:true,note:true,report:true,currency:'EUR'};
 const date=offset=>{const d=new Date();d.setDate(d.getDate()+offset);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
 const day=s=>s?new Date(s+'T12:00:00').toLocaleDateString(locale,{day:'numeric',month:'short',year:'numeric'}):'';
 const sample=()=>[
  ...['Studio Linden','Northline Bikes','Atelier West','Kade Coffee','Duin Design'].map((name,i)=>({id:'c'+i,kind:'contact',name,person:['Sam','Alex','Noa','Robin','Kim'][i],email:'studio'+i+'@example.invalid',owner:i%2?'Mila':'Jonas',source:i%2?t('Aanbeveling','Referral'):'Website'})),
  ...[t('Nieuwe website','Website build'),t('Webshop','Online shop'),t('Boekingsagenda','Booking calendar'),t('Tafelreserveringen','Table bookings'),t('CRM-koppeling','CRM integration')].map((name,i)=>({id:'d'+i,kind:'deal',contact_id:'c'+i,name,stage:['proposal','active','new','won','active'][i],cents:[199000,420000,165000,240000,149000][i]})),
  ...[t('Offerte opvolgen','Follow up on the proposal'),t('Voorraadkoppeling controleren','Check inventory integration'),t('Openingstijden opvragen','Request opening hours')].map((name,i)=>({id:'t'+i,deal_id:'d'+i,kind:'task',contact_id:'c'+i,name,due:date(i-1),assignee_id:['mila','jonas',null][i],done:false})),
  {id:'n0',deal_id:'d0',kind:'note',contact_id:'c0',name:t('De klant wil het voorstel eerst schriftelijk bespreken.','The customer would like to review the proposal in writing.')}
 ].map((r,i)=>({...r,revision:1,archived:false,updated_at:new Date(Date.now()-(14-i)*3600000).toISOString()}));
 let records=demo?[...(options.linked||[]),...sample()]:options.records.slice(),config=options.config||null;
 let moreOpen=false;
 let view=options.focus?'task':options.startFlows&&admin?'flows':'deal',selected='',search='',filter='all',archive=false,busy=false,disposed=false,returnFocus=null;
 const review=daily&&!options.focus&&records.find(r=>!r.linked&&location.hash==='#review-'+r.id&&!r.archived&&
  !records.some(parent=>parent.archived&&[r.contact_id,r.deal_id,r.company_id].includes(parent.id)));
 const jump=daily&&!options.focus&&/^#(record|document|plan)-([a-f0-9]{32})(?:-([0-9]+))?$/.exec(location.hash);
 const found=jump&&records.find(r=>!r.linked&&r.id===jump[2]&&!r.archived);
 if(daily&&!options.focus&&records.some(r=>r.kind==='contact'&&!r.archived)){
  view=review?'contact':'today';
  if(review)selected=review.contact_id||review.id;
  if(found&&records.some(c=>c.kind==='contact'&&!c.archived&&c.id===(found.contact_id||found.id))){
   view='contact';selected=found.contact_id||found.id;
  }
 }
 const quoteDeal=demo&&(options.example==='quote-linden'?'d0':options.example==='quote-northline'?'d1':null);
 if(demo&&(quoteDeal||['workflows','canvas'].includes(options.example)))view='flows';
 const sampleConfig=()=>demo&&options.example==='canvas'?{kind:'settings',revision:1,settings:{...defaults,transitions:{new:['active','lost'],active:['proposal','lost'],proposal:['active','won','lost'],won:[],lost:['active']}},
  pipeline_graph:{nodes:{new:{x:0,y:0,progress:0},active:{x:310,y:0,progress:30},proposal:{x:620,y:0,progress:70},won:{x:930,y:0,progress:100},lost:{x:620,y:260,progress:0}},
   routes:{'active:proposal':{label:t('Offerte klaar','Quote ready'),task:t('Controleer de offerte','Review the quote'),days:1,actor:true},'proposal:won':{label:t('Akkoord','Accepted'),note:t('Opdracht bevestigd','Order confirmed')}}}}:null;
 if(demo)config=sampleConfig();
 if(demo&&['linden','northline'].includes(options.example)){view='contact';selected=options.example==='linden'?'c0':'c1'}
 let board='main';
 const boardOf=r=>r?.pipeline_id||'main';
 let configs=options.configs||[config].filter(Boolean);
 const boardConfig=id=>configs.find(x=>boardOf(x)===id);
 if(!demo&&options.lastPipeline&&boardConfig(options.lastPipeline))board=options.lastPipeline;
 config=boardConfig(board);
 const boardName=id=>boardConfig(id)?.settings.pipelineName||t('Hoofdproces','Main');
 const boards=()=>['main',...configs.map(boardOf).filter(id=>id!=='main')].map(id=>[id,boardName(id)]);
 const belongs=r=>r.kind!=='deal'||boardOf(r)===board;
 function prefs(){
  const p={...defaults,...config?.settings},main={...defaults,...boardConfig('main')?.settings};
  for(const k of ['currency','memberLocks',...slots])p[k]=main[k];
  return p;
 }
 function switchBoard(id){
  board=id;config=boardConfig(id);flows.switchBoard();resetView();draw();
 }

 const sampleLimits=()=>[{id:'jonas',revision:0,modules:[]}];
 let limits=demo?sampleLimits():options.limits||[];
 const locked=k=>!admin&&(prefs().memberLocks?.includes(k)||limits.some(x=>x.id===me&&x.modules.includes(k)));
 function accessPanel(){
  if(!admin||!limits.length)return '';
  return '<h4>'+t('Rechten per teamlid','Individual permissions')+'</h4><p>'+
   t('Beperk directe wijzigingen per persoon. Kies toegang tot de werkruimte of alleen leesrechten voor geselecteerde relaties. Automatiseringen houden hun eigen rechten.',
    'Restrict direct edits for one person. Choose workspace access or read-only access to selected contacts. Configured automations retain their permissions.')+'</p>'+
   limits.map(x=>button('limits',assignee(x.id)+' · '+t('Beheer rechten','Manage access'),x.id)).join('');
 }
 function accessDialog(id){
  const x=limits.find(m=>m.id===id);if(!admin||!x)return;
  dialog.innerHTML='<form class="cr-limits" data-id="'+escape(id)+'"><h3 id="cr-edit-title">'+escape(assignee(id))+'</h3><p>'+
   t('Vink aan wat deze persoon alleen mag lezen. Algemene beperkingen blijven gelden.','Check modules this person may only read. Workspace restrictions always apply.')+'</p>'+
   ['contact','deal','task','note'].map(k=>'<label class="wf-check"><input type="checkbox" name="'+k+'" '+(x.modules.includes(k)?'checked':'')+'>'+title[k]+
    (prefs().memberLocks?.includes(k)?t(' · al beperkt voor iedereen',' · already restricted for all members'):'')+'</label>').join('')+
   Object.entries(options.layouts||{}).map(([kind,layout])=>{
    const custom=layout.fields.filter(f=>f.type);
    return custom.length?'<fieldset><legend>'+escape(title[kind])+' · '+t('Alleen-lezen extra velden','Read-only custom fields')+'</legend><p>'+
     t('Deze waarden blijven zichtbaar. Beheerdersregels kunnen ze nog wijzigen.','Values stay visible. Administrator workflows may still update them.')+'</p>'+
     custom.map(f=>'<label class="wf-check"><input type="checkbox" name="protect-custom" value="'+escape(f.key)+'" '+(x.custom_locks?.includes(f.key)?'checked':'')+'>'+
      escape(f.label)+(f.retired?t(' · gearchiveerd',' · retired'):'')+(f.adminOnly?t(' · alleen beheerders',' · admins only'):'')+'</label>').join('')+'</fieldset>':'';
   }).join('')+
   '<fieldset><legend>'+t('Alleen-lezen contactvelden','Read-only contact fields')+'</legend><p>'+
   t('De waarden blijven zichtbaar. Dit beperkt directe invoer en wijzigingen.','Values stay visible. This limits direct entry and edits.')+'</p>'+
   Object.entries({person:t('Contactpersoon','Contact person'),email:'Email',phone:t('Telefoon','Phone'),source:t('Bron','Source'),owner:t('Beheerder','Owner')}).map(([key,label])=>
    '<label class="wf-check"><input type="checkbox" name="protect" value="'+key+'" '+(x.fields?.includes(key)?'checked':'')+'>'+label+'</label>').join('')+'</fieldset>'+
   '<fieldset><legend>'+t('Zichtbaarheid','Record visibility')+'</legend><label><input type="checkbox" name="scoped" '+(Array.isArray(x.contacts)?'checked':'')+'>'+t('Alleen geselecteerde relaties tonen','Only show selected contacts')+'</label><p>'+
   t('In deze modus kan het teamlid alleen de gekozen relaties en gekoppelde gegevens lezen. Geen bestanden of wijzigingen. Zonder selectie is niets zichtbaar.',
    'This mode allows reading selected contacts and linked records only. Files and edits are disabled. An empty selection hides all contacts.')+'</p>'+
   '<div class="cr-scope-list" '+(Array.isArray(x.contacts)?'':'hidden')+'>'+active('contact').map(r=>'<label><input type="checkbox" name="scope-contact" value="'+escape(r.id)+'" '+(x.contacts?.includes(r.id)?'checked':'')+'>'+escape([r.name,r.email].filter(Boolean).join(' · '))+'</label>').join('')+'</div></fieldset>'+
   '<fieldset class="cr-hidden-fields" '+(Array.isArray(x.contacts)?'':'hidden')+'><legend>'+t('Contactvelden verbergen','Hide contact fields')+'</legend><p>'+
   t('Zodra je een veld verbergt of bewerking toestaat, ziet dit teamlid alleen de namen en overige velden van de geselecteerde relaties. Ook gekoppelde gegevens verdwijnen. Controleer of namen en andere velden geen vertrouwelijke kopieën bevatten.',
   'Hiding a field or granting a field edit switches this member to contact cards. Only selected names and remaining fields appear. Related records are unavailable. Check names and other fields for copies of confidential values.')+'</p>'+
   Object.entries({person:t('Contactpersoon','Contact person'),email:'Email',phone:t('Telefoon','Phone'),source:t('Bron','Source'),owner:t('Beheerder','Owner')}).map(([key,label])=>
    '<label class="wf-check"><input type="checkbox" name="hide-field" value="'+key+'" '+(x.hidden?.includes(key)?'checked':'')+'>'+label+'</label>').join('')+'</fieldset>'+
   '<fieldset class="cr-card-edits" '+(Array.isArray(x.contacts)?'':'hidden')+'><legend>'+t('Bewerkbare velden op contactkaarten','Editable contact card fields')+'</legend><p>'+
   t('Sta alleen noodzakelijke wijzigingen toe. Verborgen en alleen-lezen velden blijven geblokkeerd. Wijzigingen kunnen workflows starten. Een gewijzigd e-mailadres kan toekomstige berichten omleiden.',
   'Allow only necessary edits. Hidden and read-only fields stay locked. Edits can trigger workflows. Changing an email address can redirect future messages.')+'</p>'+
   Object.entries({person:t('Contactpersoon','Contact person'),email:'Email',phone:t('Telefoon','Phone'),source:t('Bron','Source'),owner:t('Beheerder','Owner')}).map(([key,label])=>
    '<label class="wf-check"><input type="checkbox" name="edit-card" value="'+key+'" '+(x.editable?.includes(key)?'checked':'')+'>'+label+'</label>').join('')+'</fieldset>'+
   '<p role="alert"></p><div class="cr-buttons"><button class="cr-primary">'+t('Rechten opslaan','Save permissions')+'</button>'+button('cancel',t('Annuleren','Cancel'))+'</div></form>';
  dialog.showModal();
 }
 async function saveLimits(form){
  const x=limits.find(m=>m.id===form.dataset.id);if(!admin||!x)return;
  const restrictions=['contact','deal','task','note'].filter(k=>form.elements.namedItem(k).checked);
  const fields=new FormData(form).getAll('protect');
  const contacts=form.elements.namedItem('scoped').checked?new FormData(form).getAll('scope-contact'):null;
  const hidden=contacts===null?[]:new FormData(form).getAll('hide-field');
  const editable=contacts===null?[]:new FormData(form).getAll('edit-card');
  if(editable.length&&(restrictions.includes('contact')||prefs().memberLocks?.includes('contact')||editable.some(k=>hidden.includes(k)||fields.includes(k)))){
   form.querySelector('[role=alert]').textContent=t('Verwijder de conflicterende bewerkrechten voor verborgen of alleen-lezen velden.','Remove conflicting edit grants for hidden fields, read-only fields or locked contacts.');return;
  }
  if(contacts!==null&&x.editable?.length&&!editable.length&&!hidden.length&&!confirm(t('Gekoppelde gegevens worden weer zichtbaar. Doorgaan?','Related records will become visible again. Continue?')))return;
  if(contacts!==null&&x.hidden?.some(k=>!hidden.includes(k))&&!confirm(t('Hierdoor worden meer gegevens zichtbaar. Doorgaan?','This will reveal additional data. Continue?')))return;
  if(Array.isArray(x.contacts)&&contacts===null&&!confirm(t('Deze persoon krijgt toegang tot alle relaties. Doorgaan?','This person will gain access to all contacts. Continue?')))return;
  busy=true;dialog.inert=true;
  try{
   if(demo){x.modules=restrictions;x.editable=editable;x.hidden=hidden;x.fields=fields;x.contacts=contacts;x.revision++}
   else{
    const args={editable,hidden,fields,person:x.id,expected:x.revision,restrictions,allowed_contacts:contacts};
    limits=options.layouts?await options.adapter.flows('configure_record_access',{...args,custom_locks:new FormData(form).getAll('protect-custom'),
     layout_versions:Object.fromEntries(Object.entries(options.layouts).map(([kind,l])=>[kind,l.revision]))}):await options.adapter.flows('configure_card_access',args);
   }
   dialog.close();notify(t('Rechten opgeslagen.','Permissions saved.'));
  }catch{form.querySelector('[role=alert]').textContent=t('Vernieuw en controleer de huidige rechten.','Refresh and check current permissions.')}
  finally{busy=false;dialog.inert=false}
 }
 const savedViews=()=>Array.isArray(prefs().views)?prefs().views.filter(v=>v&&['contact','deal','task','note'].includes(v.view)&&typeof v.label==='string'&&typeof v.search==='string'&&['all','open','mine','due','late','free','done','documents',...stages].includes(v.filter)):[];
 const money=c=>new Intl.NumberFormat(locale,{style:'currency',currency:prefs().currency,minimumFractionDigits:c%100?2:0}).format(c/100);
 let index=new Map();
 const byId=id=>index.get(id);
 const live=r=>!r.archived&&![r.contact_id,r.company_id,r.deal_id,byId(r.contact_id)?.company_id].some(id=>byId(id)?.archived);
 const active=kind=>records.filter(r=>r.kind===kind&&belongs(r)&&live(r));
 const sum=list=>list.reduce((v,r)=>v+(r.cents||0),0);
 const button=(act,text,id='',cls='')=>`<button type="button" class="${cls}" data-act="${act}" data-id="${escape(id)}">${escape(text)}</button>`;
 const empty=msg=>'<p class="cr-empty">'+escape(msg)+'</p>';
 const requestStates={needed:t('Nog op te vragen','Needed'),requested:t('Opgevraagd','Requested'),received:t('Ontvangen','Received'),changes:t('Aanpassing nodig','Changes needed'),approved:t('Goedgekeurd','Approved'),cancelled:t('Geannuleerd','Cancelled')};
 const badge=r=>r.request_state?requestStates[r.request_state]:r.done?t('Klaar','Done'):r.due&&r.due<date(0)?t('Te laat','Overdue'):t('Open','Open');
 const pick=(key,label,value,opts)=>`<label>${label}<select name="${key}">${opts.map(([id,text])=>`<option value="${escape(id)}" ${id===value?'selected':''}>${escape(text)}</option>`).join('')}</select></label>`;
 const field=(key,label,value='',type='text',required=false,attrs='')=>`<label>${label}<input type="${type}" name="${key}" value="${escape(value)}" maxlength="160" ${required?'required':''} ${attrs}></label>`;
 root.classList.add('cr');
 root.innerHTML='<div class="cr-frame"></div><p class="cr-status" role="status"></p><dialog aria-labelledby="cr-edit-title"></dialog>';
 const frame=root.querySelector('.cr-frame'),status=root.querySelector('.cr-status'),dialog=root.querySelector('dialog');
 const workbench=!!(root.closest('.ft-crm')&&window.flowSuite&&!window.flowReference);
 frame.classList.toggle('cr-workbench',!!workbench);
 function notify(text){
  status.textContent=text;
  if(text)status.insertAdjacentHTML('beforeend',button('dismiss-status',t('Sluiten','Dismiss')));
 }
 async function reload(){
  if(demo||!options.adapter.reloadRecords)return;
  const fresh=await options.adapter.reloadRecords();
  records=fresh.filter(x=>x.kind!=='settings');configs=fresh.filter(x=>x.kind==='settings');config=boardConfig(board);
 }
 let closeCanvas,versions=[];
 const graph=()=>({order:[...stages],labels:Object.fromEntries(stages.map(k=>[k,prefs()[k]])),paths:prefs().transitions||{},meta:config?.pipeline_graph||{nodes:{},routes:{}}});
 function savePaths(patch,meta=config?.pipeline_graph){
  if(meta&&meta===config?.pipeline_graph&&Object.keys(meta.routes).some(id=>{
   const [a,b]=id.split(':');return patch.transitions[a]&&!patch.transitions[a].includes(b);
  })&&!confirm(t('Hiermee verwijder je ook de bijbehorende voorwaarden en acties. Doorgaan?','Removing these paths also removes their requirements and actions. Continue?')))return false;
  if(meta)meta={...meta,routes:Object.fromEntries(Object.entries(meta.routes).filter(([id])=>{
   const [a,b]=id.split(':');return !patch.transitions[a]||patch.transitions[a].includes(b);
  }))};
  return save({...config,kind:'settings',settings:{...prefs(),...patch},pipeline_graph:meta||null});
 }
 function openGraph(){
  const open=options.openCanvas||window.openFlowtusCanvas;
  if(!open)return notify(t('Laad de pagina opnieuw om het proces te openen.','Reload to open the workflow canvas.'));
  const current=config?.revision;
  closeCanvas=open({...graph(),nl,fields:Object.fromEntries(slots.map(k=>[k,prefs()[k]])),currency:prefs().currency,
   history:async()=>demo?versions.filter(v=>v.board===board):options.adapter.flows('board_versions',{board}),
   save:g=>current===config?.revision&&savePaths({stageOrder:g.order,transitions:g.paths,...g.labels},g.meta)});
 }
 const path=(a,b)=>a&&a!==b?config?.pipeline_graph?.routes?.[a+':'+b]||{}:{};
 function requirements(p){
  return [p.admin&&t('beheerder','admin'),p.email&&t('e-mailadres','contact email'),p.phone&&t('telefoon','phone'),p.close&&t('sluitdatum','close date'),p.minimum&&money(p.minimum),...(p.checks||[]).map(c=>(prefs()[c.field]||c.field)+' '+c.op+' '+c.value)].filter(Boolean);
 }
 function passes(p,r,scheduled=false,updates={}){
  const c=byId(r.contact_id);
  const checks=(p.checks||[]).map(test=>{
   const value=String(updates[test.field]??c?.[test.field]??c?.extra?.[test.field]??'').trim().toLowerCase(),want=test.value.trim().toLowerCase();
   return test.op==='empty'?!value:test.op==='present'?!!value:test.op==='contains'?value.includes(want):value===want;
  });
  return (!checks.length||(p.any?checks.some(Boolean):checks.every(Boolean)))&&(!p.admin||admin&&!scheduled)&&(!p.email||c?.email?.trim())&&(!p.phone||c?.phone?.trim())&&(!p.close||r.close_on)&&r.cents>=(p.minimum||0);
 }
 function effects(p,r,added,updates,scheduled=false){
  for(const [k,v] of Object.entries(p.updates||{}))if(v.trim())updates[k]=v.trim();
  for(const k of ['owner','source'])if(p[k]?.trim())updates[k]=p[k].trim();
  for(const kind of ['task','note'])if(p[kind]?.trim())added.unshift({id:crypto.randomUUID(),kind,name:p[kind].trim(),contact_id:r.contact_id,deal_id:r.id,
   revision:1,generated:true,archived:false,updated_at:new Date().toISOString(),...(kind==='task'?{due:date(p.days||0),done:false,assignee_id:p.actor&&!scheduled?me:null}:{})});
 }
 function guidance(r,to){
  const n=config?.pipeline_graph?.nodes?.[to];
  return [n?.prompt,n?.progress!=null?n.progress+'%':'',describe(path(r?.stage,to))].filter(Boolean).join(' / ');
 }
 function describe(p){
  const needs=requirements(p);
  return [p.label,needs.length?t('Vereist · ','Required · ')+needs.join(', '):'',p.task&&title.task+' · '+p.task+' (+'+(p.days||0)+'d'+(p.actor?t(', uitvoerder',', actor'):'')+')',...Object.entries(p.updates||{}).filter(([,v])=>v.trim()).map(([k,v])=>(prefs()[k]||k)+' → '+v),p.note&&title.note+' · '+p.note,p.owner&&t('Beheerder · ','Owner · ')+p.owner,p.source&&t('Herkomst · ','Source · ')+p.source].filter(Boolean).join(' / ');
 }
 let designs=options.designs||[];
 async function writeDesign(kind,id,revision,body,rule=null,base=0){
  if(options.readOnly||(!admin&&kind==='draft'))throw Error('access');
  const next=demo?(body?{id:id||crypto.randomUUID(),kind,revision:(revision||0)+1,body:structuredClone(body),rule_id:rule,base_version:base}:null):
   kind==='view'&&options.saveView?await options.saveView(id,revision,body):
   await options.adapter.flows('write_workspace_design',{category:kind,item_id:id||null,expected:revision||0,payload:body,source_rule:rule,base});
  designs=designs.filter(x=>x.id!==id);
  if(next)designs.unshift(next);
  return next;
 }
 const registers=createRegisters({t,escape,button,field,pick,dialog,demo,admin:admin||options.manageRegisters,byId,date,live:r=>!!r&&live(r),
  books:options.books,changed:async(entry,old)=>{
   if(demo)flows.entry(entry,old);
   else try{await reload();if(admin)await refreshFlows()}catch{notify(t('Opgeslagen. Vernieuw voor de nieuwste acties.','Saved. Refresh to see the latest actions.'))}
   draw();
  },readOnly:options.readOnly,locked,contacts:()=>active('contact'),adapter:options.registers?{flows:options.registers}:options.adapter});
 async function registerAction(act,id){
  const pending=!['define','schema','edit','field'].includes(act);
  if(pending){busy=true;dialog.inert=true}
  try{await registers.action(act,id)}
  catch{
   const msg=t('Controleer de relatie, unieke veldnamen en waarden. Vernieuw bij een gelijktijdige wijziging.','Check the contact, unique field names and values. Refresh if another user changed the record.');
   const error=dialog.querySelector('[role=alert]');if(error)error.textContent=msg;else notify(msg);
  }finally{if(pending){busy=false;dialog.inert=false}}
 }
 function editableCell(r,k){
  if(!daily||locked(r.kind)||!live(r)||r.linked||r.automatic||r.request_state)return false;
  return {contact:['person','email','phone','source','owner'],task:['due','assigned'],deal:['close_on','amount']}[r.kind]?.includes(k);
 }
 function editCell(b,r){
  const td=b.closest('td'),key=td.dataset.field;
  if(!editableCell(r,key))return;
  const form=document.createElement('form');
  form.className='fd-cell-edit';form.dataset.id=r.id;
  const label=b.getAttribute('aria-label');
  const box=document.createElement(key==='assigned'?'select':'input');
  box.setAttribute('aria-label',label);
  box.name=key;
  if(key==='assigned'){
   box.add(new Option(assignee(null),''));
   for(const person of team)box.add(new Option(person.label,person.id));
   box.value=r.assignee_id||'';
  }else{
   box.type=({email:'email',amount:'number',due:'date',close_on:'date'})[key]||'text';
   box.maxLength=160;
   if(key==='amount'){box.min=0;box.max=999999999;box.step='0.01';box.required=true}
   box.value=key==='amount'?r.cents/100:r[key]||'';
  }
  const done=document.createElement('button'),cancel=document.createElement('button');
  done.type='submit';done.textContent='✓';done.setAttribute('aria-label',t('Cel opslaan','Save cell'));
  cancel.type='button';cancel.textContent='×';cancel.setAttribute('aria-label',t('Annuleren','Cancel'));
  const alert=document.createElement('small');alert.setAttribute('role','alert');
  const close=()=>{form.remove();b.hidden=false;b.focus()};
  cancel.onclick=close;
  form.onkeydown=e=>{
   if(busy||e.isComposing)return;
   if(e.key==='Escape'){e.preventDefault();close()}
   if(e.key==='Enter'&&e.target===box){e.preventDefault();form.requestSubmit()}
  };
  form.append(box,done,cancel,alert);td.append(form);b.hidden=true;box.focus();
  if(box.type==='text'||box.type==='email')box.select();
 }
 async function saveCell(f){
  const r=byId(f.dataset.id),key=f.closest('td').dataset.field;
  if(!editableCell(r,key))return;
  const value=f.elements.namedItem(key).value.trim();
  const field=({assigned:'assignee_id',amount:'cents'})[key]||key;
  const next=key==='amount'?Math.round(Number(value)*100):value||null;
  const grid=f.closest('.cr-grid-scroll'),left=grid.scrollLeft,top=grid.scrollTop;
  const rows=[...grid.querySelectorAll('tbody tr')],i=rows.indexOf(f.closest('tr'));
  const below=rows[i+1]?.querySelector('.fd-cell')?.dataset.id;
  if((r[field]??null)!==next&&!await save({...r,[field]:next})){
   f.querySelector('[role=alert]').textContent=t('Niet opgeslagen. Controleer de waarde en versie.','Not saved. Check the value and record version.');
   return;
  }
  const current=frame.querySelector('.cr-grid-scroll');
  if(!current)return;
  if(f.isConnected){f.parentElement.querySelector('.fd-cell').hidden=false;f.remove()}
  current.scrollLeft=left;current.scrollTop=top;
  const targets=Array.from(current.querySelectorAll('td[data-field="'+key+'"] .fd-cell'));
  (targets.find(x=>x.dataset.id===below)||targets.find(x=>x.dataset.id===r.id)||current).focus();
 }
 const tables=createTables({empty:conditions=>emptyRecords(!!search.trim()||filter!=='all',conditions),bindEditorFeedback,showFieldError,inline:daily?editableCell:null,t,escape,button,pick,field,dialog,byId,fold:v=>fold(v),money,badge,day,assignee,date,
  fields:visibleFields,prefs,view:()=>view,board:()=>board,designs:()=>designs,writable:()=>!options.readOnly&&(!options.private||!!options.saveView),download:options.downloadView,
  write:writeDesign,draw,notify,base:(q,f)=>{if(q!==undefined){search=q;filter=f}return {search,filter}}});
 async function tableAction(act,id){
  const writing=!demo&&['save','copy','delete'].includes(act);
  if(writing){busy=true;dialog.inert=true}
  try{await tables.action(act,id)}
  catch{
   const msg=act==='csv'?t('Export mislukt. Controleer je toegang.','Export failed. Check your access and try again.'):
    t('Controleer de invoer. Vernieuw bij een gelijktijdige wijziging.','Check your inputs. Refresh if the saved view changed elsewhere.');
   const error=dialog.querySelector('[role=alert]');if(error)error.textContent=msg;else notify(msg);
  }finally{if(writing){busy=false;dialog.inert=false}}
 }
 const flows=createFlows({quoteDeal,layouts:options.layouts,books:registers.books,designs:()=>designs,writeDesign,forget:id=>{designs=designs.filter(x=>x.id!==id)},pipeline:()=>board,path,passes,effects,describe,revision:()=>config?.revision,t,escape,button,field,pick,stages,prefs,team,me,date,demo,adapter:options.adapter,draw,notify,root,locale,
  initial:options.flowData,records:()=>records,active,proposal:simulateRule,reload,
  paths:savePaths});
 async function refreshFlows(){
  try{await flows.refresh()}
  finally{if(!disposed&&options.healthNotice)root.dispatchEvent(new Event('flowtus-check-health'))}
 }
 async function workflow(act,id=''){
  if(!admin||busy)return;
  if(act==='paths-save')return flows.action(act,id);
  const remote=!demo&&['refresh-sources','store','discard','versions','save','preview','run','retry','stop','approve','block','cancel-mail','refresh','archive','restore','ack'].includes(act);
  const explain=(error,fallback)=>notify(['expression','parentheses','number','division','overflow'].includes(error?.message)
   ?t('Controleer de formule, de getalvelden en de deler. Gebruik een punt als decimaalteken.','Check the formula, numeric fields and divisor. Use a decimal point and avoid division by zero.'):fallback);
  if(!remote){try{await flows.action(act,id)}catch(error){explain(error,t('Controleer de workflow en probeer opnieuw.','Check the workflow and try again.'))}return}
  busy=true;frame.inert=true;root.setAttribute('aria-busy','true');
  try{
   await flows.action(act,id);
   if(['ack','run','retry','stop','refresh'].includes(act))root.dispatchEvent(new Event('flowtus-check-health'));
  }
  catch(error){explain(error,t('Controleer de invoer, rechten en verbinding. Vernieuw bij een gelijktijdige wijziging en controleer de geschiedenis voordat je opnieuw uitvoert.',
   'Check the fields, permissions and connection. Refresh after conflicting edits and check history before running again.'))}
  finally{busy=false;frame.inert=false;root.removeAttribute('aria-busy')}
 }
 function matches(r){
  return [r.name,byId(r.deal_id)?.name,byId(r.company_id)?.name,r.lost_reason,r.person,r.email,r.phone,r.owner,r.source,r.assignee_id&&assignee(r.assignee_id),...visibleFields().map(k=>r.extra?.[k]),byId(r.contact_id)?.name,byId(r.contact_id)?.owner].join(' ').toLocaleLowerCase().includes(search.trim().toLocaleLowerCase());
 }
 const monogram=name=>escape((name||'').trim().split(/\s+/).slice(0,2).map(w=>Array.from(w)[0]||'').join('').toLocaleUpperCase(locale));
 function row(r){
  const parent=byId(r.contact_id),archived=r.archived;
  const subtitle=r.linked?r.source:r.kind==='contact'?[byId(r.company_id)?.name,r.person,r.email,r.owner].filter(Boolean).join(' · '):[parent?.name,prefs().deal&&byId(r.deal_id)?.name,r.automatic?t('Automatisch','Automatic'):'',r.kind==='deal'&&day(r.close_on),r.kind==='note'&&r.updated_at?new Date(r.updated_at).toLocaleDateString(locale):''].filter(Boolean).join(' · ');
  const meta=r.request_state?t('Document · ','Document · ')+badge(r)+(r.due?' · '+day(r.due):''):r.kind==='deal'?prefs()[r.stage]+' · '+money(r.cents):r.kind==='task'?[assignee(r.assignee_id),badge(r),day(r.due)].filter(Boolean).join(' · '):r.source;
  return `<div class="cr-row">${r.kind==='task'&&!r.request_state&&!archived?button('toggle',r.done?'✓':'○',r.id,'cr-check'):''}<button type="button" data-act="${r.kind==='contact'?'open':'edit'}" data-id="${escape(r.id)}" class="cr-record">${r.kind==='contact'?'<i class="cr-avatar" aria-hidden="true">'+monogram(r.name)+'</i>':''}<span><strong>${escape(r.name)}</strong><small>${escape(subtitle)}</small></span><span>${escape(meta)} ↗</span></button>${archived&&!r.automatic?button('restore',t('Herstel','Restore'),r.id):''}</div>`;
 }
 function metrics(){
  const deals=active('deal'),open=deals.filter(r=>!['won','lost'].includes(r.stage)),won=deals.filter(r=>r.stage==='won');
  const values=[[title.contact,active('contact').length]];
  if(prefs().deal)values.push([t('Open waarde','Open value'),money(sum(open))],[t('Gewonnen','Won value'),money(sum(won))]);
  if(prefs().task)values.push([t('Open taken','Open tasks'),active('task').filter(r=>!r.done).length]);
  return '<div class="cr-metrics">'+values.map(([k,v])=>`<div><small>${k}</small><strong>${v}</strong></div>`).join('')+'</div>';
 }
 function renderBoard(list){
  const cols=filter==='all'?stages.filter(s=>s!=='lost'||list.some(r=>r.stage===s)):[filter];
  const editable=!options.readOnly&&!locked('deal');
  const nextTask=new Map();
  if(prefs().task)for(const task of active('task')){
   if(!task.deal_id||task.done)continue;
   const previous=nextTask.get(task.deal_id);
   if(!previous||(task.due||'z')<(previous.due||'z'))nextTask.set(task.deal_id,task);
  }
  function ticket(r){
   const person=byId(r.contact_id),task=nextTask.get(r.id);
   const name=person?.name||'';

   const due=task?.due,late=due&&due<date(0);
   const canPlan=prefs().task&&!options.readOnly&&!locked('task')&&!['won','lost'].includes(r.stage);
   const follow=task?'<button type="button" data-act="edit" data-id="'+escape(task.id)+'" class="cr-next'+(late?' cr-late':'')+'">'+
     '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m8 5 5 5-5 5"/></svg>'+
     '<span>'+escape(task.name)+'</span>'+(due?'<time datetime="'+escape(due)+'">'+
     (late?t('Te laat · ','Overdue · '):'')+escape(day(due))+'</time>':'')+'</button>':
     canPlan?button('plan-task',t('+ Opvolging plannen','+ Plan follow-up'),r.id,'cr-next cr-plan'):'';
   const customer=window.flowReference&&person?window.flowReference.company(person,r.id,escape,monogram):'';
   return '<div class="cr-deal-card">'+customer+'<button type="button" class="cr-ticket" data-act="edit" draggable="'+editable+'" data-id="'+escape(r.id)+'">'+
    (customer?'':'<span class="cr-company"><i aria-hidden="true">'+monogram(name)+'</i>'+escape(name)+'</span>')+
    '<strong>'+escape(r.name)+'</strong><span class="cr-price"><b>'+money(r.cents)+'</b>'+escape(person?.owner||'')+'</span></button>'+follow+'</div>';
  }
  const grouped=cols.map(s=>({s,deals:list.filter(r=>r.stage===s)}));
  const jumps='<div class="cr-jumps" role="group" aria-label="'+t('Verkoopfasen','Pipeline stages')+'" hidden>'+grouped.map(({s,deals})=>
   `<button type="button" data-act="show-stage" data-id="${s}">${escape(prefs()[s])} <span>${deals.length}</span></button>`).join('')+'</div>';
  const summary=window.flowReference?.boardSummary(list,nextTask,{money,t,sum,button,
   canPlan:prefs().task&&!options.readOnly&&!locked('task')})||'';
  return summary+jumps+'<div class="cr-board" tabindex="0" role="region" aria-label="'+title.deal+'">'+grouped.map(({s,deals})=>{
   const add=editable&&active('contact').length?'<button type="button" class="cr-stage-add" data-act="stage-add" data-id="'+s+'" aria-label="'+escape(t('Kans toevoegen in ','Add deal in ')+prefs()[s])+'">+</button>':'';
   return '<section class="cr-column cr-'+s+'" data-stage="'+s+'" aria-label="'+escape(prefs()[s])+'"><div class="cr-stage-head"><h4>'+escape(prefs()[s])+
     ' <small>'+deals.length+'</small></h4>'+add+'</div><small>'+
     (workbench?'<span class="cr-total-label">'+t('Fasewaarde','Stage value')+'</span>':'')+money(sum(deals))+'</small>'+
     deals.map(ticket).join('')+(deals.length?'':empty(t('Geen kansen','No deals')))+'</section>';
  }).join('')+'</div>';
 }
 // Built only from this mounted workspace. Never persist search terms or record IDs.
 let recent=[],pins=options.pins||[],lookup=null;
 const fold=v=>String(v||'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim();
 const canFind=r=>r&&['contact','deal','task','note'].includes(r.kind)&&(r.kind==='contact'||prefs()[r.kind])&&live(r);
 const changed=r=>Date.parse(r.updated_at)||0;
 function context(r){
  const contact=byId(r.contact_id),deal=r.kind==='deal'?r:byId(r.deal_id);
  const company=byId((contact||r).company_id);
  const visibleDeal=canFind(deal)?deal:null;
  const stage=visibleDeal&&(boardConfig(boardOf(deal))?.settings?.[deal.stage]||defaults[deal.stage]||deal.stage);
  return [r.request_state?t('Documentverzoek','Document request'):singular[r.kind],company?.name,contact?.name,
   visibleDeal&&boardName(boardOf(deal)),visibleDeal&&deal!==r&&deal.name,stage,
   r.kind==='deal'&&money(r.cents),r.kind==='task'&&badge(r),r.due&&day(r.due),
   r.kind==='contact'&&r.email].filter(Boolean).join(' · ');
 }
 function directory(contact){
  returnFocus=document.activeElement;
  const heading=contact?t('Klantactiviteit','Customer activity')+' · '+contact.name:t('Doorzoek alles','Search workspace');
  const ids=contact&&new Set([contact.id,...active('contact').filter(x=>x.company_id===contact.id).map(x=>x.id)]);
  lookup={contact,limit:20,rows:records.filter(r=>canFind(r)&&(!ids||ids.has(r.contact_id))).map(r=>{
   const info=context(r);
   const name=fold(r.name);
   const text=fold([name,info,r.person,r.email,r.phone,r.source,r.owner,r.assignee_id&&assignee(r.assignee_id),
    ...visibleFields().map(k=>r.extra?.[k])].filter(Boolean).join(' '));
   return {r,info,name,text};
  })};
  dialog.innerHTML='<section class="cr-directory"><div class="cr-bar"><h3 id="cr-edit-title">'+escape(heading)+'</h3>'+
   button('cancel',t('Sluiten','Close'))+'</div><p>'+
   (contact?t('Alle processen en gekoppelde personen. Elk item toont de laatste wijziging.','All pipelines and linked people. Each record appears once, by latest update.'):
   t('Zoek in alle processen, open een onderdeel of typ ‘Toevoegen’ om een record te maken.','Find records across pipelines, open a section or type “Create” to add a record.'))+'</p>'+
   field('lookup',t('Naam, bedrijf, e-mail of trefwoord','Name, company, email or keyword'),'','search',false,'autocomplete="off"')+
   (!demo&&!options.private&&!contact?button('db-search',t('Zoek hele woorden in de database','Search database for whole words')):'')+
   '<small role="status"></small><div class="cr-results"></div></section>';
  results();dialog.showModal();dialog.querySelector('input').focus();
 }
 async function databaseSearch(append){
  const current=lookup,term=dialog.querySelector('[name=lookup]').value.trim(),status=dialog.querySelector('[role=status]');
  if(!term){status.textContent=t('Vul een zoekterm in.','Enter a search term.');return}
  const ticket=Symbol();current.ticket=ticket;
  status.textContent=t('Zoeken…','Searching…');
  try{
   const ids=await options.adapter.flows('search_workspace_words',{term,cursor_id:append?current.cursor:null,modules:['contact',...['deal','task','note'].filter(k=>prefs()[k])]});
   if(lookup!==current||ticket!==current.ticket||!dialog.open)return;
   current.cursor=ids[49]||null;
   const page=ids.slice(0,50),found=page.map(byId).filter(canFind);
   const list=dialog.querySelector('.cr-results');
   if(!append)list.replaceChildren();
   list.querySelector('[data-act=db-more]')?.remove();
   list.insertAdjacentHTML('beforeend',found.map(r=>button('jump',r.name+' · '+context(r),r.id)).join('')+
    (ids.length>50?button('db-more',t('Meer tonen','Show more')):''));
   status.textContent=t('Hele woorden in naam en contactgegevens','Whole words in names and contact details')+' · '+list.querySelectorAll('[data-act=jump]').length+
    (found.length<page.length?t(' · Vernieuw voor nieuwe gegevens.',' · Refresh to load new records.'):'');
  }catch{if(current.ticket===ticket)status.textContent=t('Zoeken mislukt. Probeer opnieuw.','Database search failed. Try again.')}
 }
 function modules(){if(options.private)return [...(daily?['today']:[]),'deal',...(options.development?['development']:[]),'contact','task','note','report'];return ['deal','contact','task','note','report','flows','settings'].filter(k=>k==='flows'?admin:['contact','settings'].includes(k)||prefs()[k]);}
 function commands(){
  const tabs=modules(),canLink=active('contact').length>0;
  const create=flows.unsaved()||frame.querySelector('.cr-settings [data-modified]')?[]:Object.keys(singular).filter(k=>tabs.includes(k)&&!options.readOnly&&!locked(k)&&(k==='contact'||canLink));
  return [...tabs.map(k=>({key:'go-'+k,kind:k,label:t('Ga naar ','Go to ')+title[k]})),
   ...(configs.some(c=>boardOf(c)!=='main')?boards().map(([id,name])=>({key:'pipeline-'+id,board:id,label:t('Verkoopproces · ','Pipeline · ')+name})):[]),
   ...create.map(k=>({key:'create-'+k,kind:k,label:t('Toevoegen · ','Create ')+singular[k]}))];
 }
 function results(){
  const q=fold(dialog.querySelector('[name=lookup]').value),words=q.split(/\s+/);
  const pinOrder=new Map(pins.map((id,i)=>[id,i-pins.length]));
  const rank=x=>q?(x.name===q?0:x.name.startsWith(q)?1:2):lookup.contact?0:pinOrder.has(x.r.id)?pinOrder.get(x.r.id):(recent.includes(x.r.id)?recent.indexOf(x.r.id):20);
  const rows=lookup.rows.filter(x=>words.every(w=>x.text.includes(w))).sort((a,b)=>rank(a)-rank(b)||changed(b.r)-changed(a.r)||a.name.localeCompare(b.name,locale));
  const actions=lookup.contact?[]:commands().filter(x=>words.every(w=>fold(x.label).includes(w)));
  dialog.querySelector('small').textContent=rows.length||actions.length?t('Resultaten','Results')+' · '+(rows.length+actions.length):t('Geen resultaten. Probeer een kortere zoekterm.','No matches. Try a shorter search.');
  dialog.querySelector('.cr-results').innerHTML=rows.slice(0,lookup.limit).map(({r,info})=>
   '<div class="cr-hit"><button type="button" data-act="jump" data-id="'+escape(r.id)+'"><strong>'+escape(r.name)+'</strong><small>'+
   escape(info+(lookup.contact&&changed(r)?' · '+new Date(r.updated_at).toLocaleString(locale):''))+'</small></button>'+
   (lookup.contact?'':pinControl(r))+'</div>').join('')+
   (rows.length>lookup.limit?button('more-results',t('Meer tonen','Show more')):'')+
   (actions.length?'<div class="cr-commands"><strong>'+t('Snel naar','Quick actions')+'</strong>'+
     actions.map(x=>button('command',x.label,x.key)).join('')+'</div>':'');
 }
 function pinControl(r){
  const on=pins.includes(r.id);
  if(options.readOnly||(!demo&&!options.adapter.pin))return on?'<small>'+t('Vastgezet','Pinned')+'</small>':'';
  const label=on?t('Losmaken','Unpin'):t('Vastzetten','Pin');
  return '<button type="button" data-act="pin" data-id="'+escape(r.id)+'" aria-label="'+escape(label+' '+r.name)+'">'+label+'</button>';
 }
 function shortcuts(e){
  if(e.target.closest?.('.ft-bd-sheet'))return;
  if(e.isComposing||busy||e.defaultPrevented)return;
  if(frame.querySelector('.fd-cell-edit')&&!dialog.open){
   if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')e.preventDefault();
   return;
  }
  const quick=frame.querySelector('.fd-schedule');
  if(quick&&!dialog.open){
   if(e.key==='Escape'){e.preventDefault();quick.querySelector('[data-act=day-cancel]').click()}
   if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')e.preventDefault();
   return;
  }
  if(!root.contains(e.target)&&(!root.isConnected||root.closest('[hidden]')||dialog.open||
    document.querySelector('dialog[open],[aria-modal=true]')||!root.closest('main')||
    !(e.target===document.body||e.target.closest?.('.ft-head'))))return;
  if(e.key==='Escape'&&!dialog.open&&frame.querySelector('.cr-sections-open')){
   const toggle=frame.querySelector('[data-act=sections]');
   e.preventDefault();toggle.click();toggle.focus();return;
  }
  if(e.key==='Escape'&&!dialog.open&&moreOpen&&e.target.closest?.('.cr-rail')){
   const toggle=frame.querySelector('[data-act=compact-info]');
   if(getComputedStyle(toggle).display!=='none'){
    e.preventDefault();toggle.click();toggle.focus();return;
   }
  }
  if(!dialog.open&&(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&!e.altKey&&!e.shiftKey){
   e.preventDefault();directory();return;
  }
  if(!dialog.open||!e.target.closest('.cr-directory'))return;
  const input=dialog.querySelector('input'),items=[input,...dialog.querySelectorAll('.cr-results button')],i=items.indexOf(e.target);
  if(i<0)return;
  if(e.key==='Enter'&&i===0){e.preventDefault();items[1]?.click()}
  if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();items[i+(e.key==='ArrowDown'?1:-1)]?.focus()}
 }
 // This panel belongs to one mounted profile. A late response cannot replace a different customer's feed.
 function customerActivity(contact,host){
  const archive=!!options.timeline;
  const heading=archive?t('Klanttijdlijn','Customer timeline'):t('Laatste wijzigingen','Latest updates');
  const people=new Set([contact.id,...active('contact').filter(r=>r.company_id===contact.id).map(r=>r.id)]);
  const recent=archive?[]:records.filter(r=>canFind(r)&&people.has(r.contact_id||r.id))
   .sort((a,b)=>changed(b)-changed(a)).map(r=>({...r,recorded_at:r.updated_at,latest:true,operation:r.revision===1?'INSERT':'UPDATE'}));
  const types={...singular,entry:t('Gekoppeld item','Linked entry')};
  if(archive)types.delivery=t('Project en berichten','Project & messages');
  const milestones={
   enquiry:t('Aanvraag gekoppeld','Enquiry linked'),qualified:t('Aanvraag beoordeeld','Enquiry qualified'),
   proposed:t('Voorstel uitgebracht','Proposal issued'),accepted:t('Voorstel akkoord','Proposal accepted'),
   deposit:t('Aanbetaling vastgelegd','Deposit recorded'),assets:t('Materiaal ontvangen','Assets received'),
   preview:t('Voorbeeld gedeeld','Preview shared'),revised:t('Aanpassing vastgelegd','Revision recorded'),
   approved:t('Ontwerp goedgekeurd','Work approved'),balance:t('Restbetaling vastgelegd','Balance recorded'),
   live:t('Livegang vastgelegd','Launch recorded'),cancelled:t('Project geannuleerd','Project cancelled'),
   subscription:t('Service gestart','Service started'),stopped:t('Service gestopt','Service stopped'),
   closed:t('Project afgerond','Project closed'),lost:t('Aanvraag afgesloten','Enquiry closed'),
   feedback:t('Klantreactie','Customer reply'),reply:t('Antwoord van het team','Team reply'),
   support:t('Supportverzoek','Support request'),changes:t('Wijzigingen gevraagd','Changes requested'),
   launch:t('Reactie op livegang','Launch decision')
  };
  const stamps=new Intl.DateTimeFormat(locale,{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
  host.innerHTML='<header><h4>'+heading+'</h4>'+button('history',t('Zoek in records','Search records'),contact.id)+'</header>'+
    '<ol></ol><small role="status"></small><button type="button" class="cr-older" hidden></button>';
  const list=host.querySelector('ol'),status=host.querySelector('small'),more=host.querySelector('.cr-older');
  const filter=document.createElement('select');
  filter.setAttribute('aria-label',t('Activiteit filteren','Filter activity'));
  filter.add(new Option(t('Alle activiteit','All activity'),''));
  for(const [key,name] of Object.entries(types))filter.add(new Option(name,key));
  const empty=document.createElement('p');
  empty.textContent=t('Geen resultaten in geladen activiteit.','No matches in loaded activity.');
  empty.hidden=true;
  const query=document.createElement('input');
  if(daily){
   const tools=document.createElement('div');
   tools.className='fd-history-tools';
   query.type='search';
   query.placeholder=t('Zoek in geladen activiteit','Search loaded activity');
   query.setAttribute('aria-label',query.placeholder);
   query.oninput=showEvents;
   tools.append(query,filter);list.before(tools);list.after(empty);
  }
  function showEvents(){
   let matches=0;
   for(const li of list.children){
    li.hidden=(!!filter.value&&!li.classList.contains('cr-event-'+filter.value))||
      (!!query.value.trim()&&!fold(li.textContent).includes(fold(query.value.trim())));
    if(!li.hidden)matches++;
   }
   empty.hidden=(!filter.value&&!query.value.trim())||matches>0;
  }
  let scope='all',generation=0;
  filter.onchange=()=>{
   const next=filter.value==='delivery'?'delivery':'all';
   if(next===scope)return showEvents();
   scope=next;generation++;count=0;cursor=null;buffer.length=0;
   list.replaceChildren();empty.hidden=true;more.hidden=true;
   load();
  };
  let cursor=null,count=0;
  const buffer=[];
  function projectDeal(link){
   if(!options.projectDeal||link.revision===undefined||host.querySelector('.cr-deal-link'))return;
   const deals=records.filter(r=>r.kind==='deal'&&r.contact_id===contact.id&&live(r)&&canFind(r));
   if(!deals.length&&!link.deal&&!link.unavailable)return;
   const box=document.createElement('details');
   box.className='cr-deal-link';
   const none=t('Geen deal','No deal');
   const name=()=>link.unavailable||link.deal&&!deals.some(d=>d.id===link.deal)?
    t('Deal niet beschikbaar','Deal unavailable'):deals.find(d=>d.id===link.deal)?.name||none;
   const draw=()=>{
    box.innerHTML='<summary></summary><p></p>';
    box.querySelector('summary').textContent=link.deal||link.unavailable?'Delivery · '+name():t('Deal koppelen aan Delivery','Link a deal to Delivery');
    const change=box.querySelector('p');
    change.textContent=link.closed?t('Project gesloten','Project closed'):t('Selecteer de deal voor dit project.','Choose the deal for this project.');
    if(link.closed)return;
    const select=document.createElement('select');
    select.setAttribute('aria-label',t('Deal voor dit project','Deal for this project'));
    if(link.unavailable||link.deal&&!deals.some(d=>d.id===link.deal)){
     select.add(new Option(name(),'-'));select.options[0].disabled=true;
    }
    select.add(new Option(none,''));
    for(const d of deals)select.add(new Option(d.name+' · '+(prefs()[d.stage]||d.stage),d.id));
    select.value=select.options[0].disabled?'-':link.deal||'';
    const initial=select.value;
    const save=document.createElement('button'),feedback=document.createElement('small');
    feedback.setAttribute('role','status');
    save.type='button';save.className='cr-primary';save.disabled=save.hidden=true;
    save.textContent=t('Koppeling opslaan','Save link');
    select.onchange=()=>{
     save.disabled=save.hidden=select.value===initial;
     change.textContent=save.hidden?t('Selecteer de deal voor dit project.','Choose the deal for this project.'):
      name()+' → '+select.selectedOptions[0].textContent;
     save.textContent=select.value?t('Koppeling opslaan','Save link'):t('Deal loskoppelen','Unlink deal');
     feedback.textContent='';
    };
    save.onclick=async()=>{
     save.disabled=select.disabled=true;
     try{
      const saved=await options.projectDeal({contact:contact.id,ref:link.ref,revision:link.revision,deal:select.value||null});
      Object.assign(link,saved,{unavailable:false});
      draw();
      box.querySelector('small').textContent=t('Opgeslagen','Saved');
      box.querySelector('summary').focus();
     }catch{
      select.disabled=save.disabled=false;
      feedback.textContent=t('Niet opgeslagen. Open dit contact opnieuw en controleer de deal.','Not saved. Reopen this contact to check the latest deal.');
     }
    };
    box.append(select,save,feedback);
   };
   draw();host.querySelector('header').after(box);
  }
  function item(x){
   if(x.kind==='delivery'){
    const url='/delivery#project-'+encodeURIComponent(x.ref);
    const path=['feedback','reply','support'].includes(x.operation)?'M4 5h16v14H4z M4 6l8 6 8-6':
     ['accepted','approved','live','balance','deposit'].includes(x.operation)?'M4 12l5 5L20 6':'M6 3h12v18H6z M9 9h6 M9 13h5';
    const text=milestones[x.operation]||types.delivery;
    return '<li class="cr-event-delivery"><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="'+path+'"/></svg></i>'+
     '<a class="cr-project-event" href="'+url+'" aria-label="'+escape(text+' · '+(x.related||contact.name)+' · '+t('Bekijk in Delivery','View in Delivery'))+'">'+
     '<div class="cr-event-head"><strong>'+escape(text)+'</strong><time datetime="'+escape(x.recorded_at)+'">'+stamps.format(new Date(x.recorded_at))+'</time></div>'+
     '<small>'+escape(x.related||'Delivery')+' ↗</small></a></li>';
   }
   const row=byId(x.id),fields=x.changed_fields||[],created=x.operation==='INSERT';
   let verb=created?t('toegevoegd','added'):t('bijgewerkt','updated');
   if(x.latest&&row&&fields.includes('archived'))verb=row.archived?t('gearchiveerd','archived'):t('hersteld','restored');
   else if(x.latest&&row&&fields.includes('done'))verb=row.done?t('voltooid','completed'):t('heropend','reopened');
   else if(fields.includes('due'))verb=t('opnieuw gepland','rescheduled');
   const stage=k=>prefs()[k]||k;
   const movement=x.stage_after?[x.stage_before,x.stage_after].filter(Boolean).map(stage).join(' → '):'';
   const label=types[x.kind]+' '+verb+(x.automatic?t(' · Automatisch',' · Automatic'):'');
   const deal=x.deal_id&&byId(x.deal_id);
   const detail=[x.related,deal&&deal.kind==='deal'&&canFind(deal)&&deal.name,movement,x.latest&&row?.due&&day(row.due),x.latest&&row?.assignee_id&&assignee(row.assignee_id)].filter(Boolean);
   const name=x.kind==='note'&&!x.latest?t('Eerdere versie','Earlier revision'):x.name;
   const icon=icons[x.kind]||icons.settings;
   const jump=daily&&row&&live(row)&&row.kind===x.kind&&['task','deal','note'].includes(x.kind)&&canFind(row)?
    button('edit',t('Huidige versie →','Open record →'),row.id,'fd-event-link'):'';
   return '<li class="cr-event-'+escape(x.kind)+'"><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="'+icon+'"/></svg></i><div><div class="cr-event-head"><strong>'+
    escape(label)+'</strong><time datetime="'+escape(x.recorded_at)+'">'+stamps.format(new Date(x.recorded_at))+'</time></div>'+
    '<span>'+escape(name)+'</span>'+(detail.length?'<small>'+escape(detail.join(' · '))+'</small>':'')+jump+'</div></li>';
  }
  async function load(){
   const request=generation;
   more.disabled=true;
   status.textContent=t('Laden…','Loading…');
   try{
    const page=buffer.length?buffer.shift():archive?await options.timeline(contact.id,cursor,scope):{events:recent.slice(count,count+8),more:recent.length>count+8};
    if(request!==generation)return;
    if(!count&&page.events.length>4){
     buffer.push({events:page.events.slice(4),more:page.more});
     page.events=page.events.slice(0,4);page.more=true;
    }
    if(!host.isConnected)return;
    if(!cursor&&page.delivery)projectDeal(page.delivery);
    if(!cursor&&page.delivery&&!options.relationship&&!host.querySelector('.cr-delivery-link')){
     const {ref,replyAt}=page.delivery;
     frame.querySelector('[data-act=start-project]')?.remove();
     const text=replyAt?t('Laatste klantreactie','Latest client reply')+' · '+stamps.format(new Date(replyAt*1000)):t('Gekoppeld project','Linked project');
     host.querySelector('header').insertAdjacentHTML('afterend',
      '<a class="cr-delivery-link" href="/delivery#project-'+escape(ref)+'"><span>'+escape(text)+'</span><strong>Delivery →</strong></a>');
    }
    const html=page.events.map(item).join('');
    list.insertAdjacentHTML('beforeend',html);
    showEvents();
    count+=page.events.length;
    cursor=page.events.at(-1)?.cursor;
    more.hidden=!page.more;
    more.textContent=t('Eerdere activiteit','Show earlier activity');
    status.textContent=count||scope==='delivery'?'':t('Nog geen activiteit.','No activity yet.');
   }catch{
    if(request!==generation)return;
    status.textContent=t('Activiteit niet beschikbaar.','Could not load activity.');
    more.hidden=false;more.textContent=t('Opnieuw proberen','Try again');
   }finally{if(request===generation)more.disabled=false}
  }
  if(options.relationship)options.relationship(contact,host,async task=>{
   if(!task||byId(task)||busy||dialog.open||!host.isConnected)return;
   const fresh=await options.adapter.readRecord(task);
   if(!fresh||fresh.contact_id!==contact.id||fresh.kind!=='task'||byId(task)||busy||dialog.open||!host.isConnected)return;
   records.unshift(fresh);
   draw();
  });
  more.onclick=load;
  load();
 }
 function draft(contact){
  returnFocus=document.activeElement;
  dialog.innerHTML='<form class="cr-mail"><h3 id="cr-edit-title">'+t('E-mail opstellen','Draft email')+'</h3>'+
   '<p>'+t('Aan','To')+' · '+escape(contact.email)+'</p>'+field('subject',t('Onderwerp','Subject'),'','text',true)+
   '<label>'+t('Bericht','Message')+'<textarea required name="message" rows="7" maxlength="8000"></textarea></label>'+
   '<small>'+t('Open het .eml-bestand in je mailprogramma. Er wordt niets verzonden of opgeslagen in CRM.',
    'Open the .eml file in a compatible mail app. Nothing is sent or saved in CRM.')+'</small>'+
   '<p role="alert"></p><div class="cr-buttons">'+button('cancel',t('Sluiten','Close'))+
   '<button class="cr-primary">'+t('Concept downloaden','Download draft')+'</button></div></form>';
  const form=dialog.querySelector('form');
  form.onsubmit=event=>{
   event.preventDefault();event.stopPropagation();
   const data=new FormData(form),subject=data.get('subject').trim(),body=data.get('message').trim();
   if(!subject||!body||!/^[a-z0-9._+%-]+@[a-z0-9.-]+$/i.test(contact.email)){
    form.querySelector('[role=alert]').textContent=t('Controleer adres, onderwerp en bericht.','Check the email address, subject and message.');return;
   }
   const encode=text=>btoa(String.fromCharCode(...new TextEncoder().encode(text)));
   // Fold at Unicode boundaries. Never interpolate a free-text value as a header.
   const chunks=subject.match(/.{1,10}/gu).map(s=>'=?UTF-8?B?'+encode(s)+'?=');
   const to=options.formatEmailAddress({address:contact.email,name:contact.person||contact.name});
   const lines=['X-Unsent: 1','To: '+to,'Subject: '+chunks.join('\r\n '),'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8','Content-Transfer-Encoding: base64','',
    ...encode(body.replace(/\r?\n/g,'\r\n')).match(/.{1,76}/g),''];
   downloadLocal(lines,'message/rfc822','flowtus-draft.eml');
   form.querySelectorAll('[data-modified]').forEach(el=>delete el.dataset.modified);
  };
  dialog.showModal();
 }
 function downloadLocal(lines,type,filename){
  const url=URL.createObjectURL(new Blob([lines.join('\r\n')],{type}));
  const a=document.createElement('a');a.href=url;a.download=filename;a.click();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
 }
 function reminders(tasks){
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Flowtus//Tasks//EN'];
  for(const task of tasks)lines.push('BEGIN:VEVENT','UID:'+task.id+'@flowtus',
   'DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z','SEQUENCE:'+(Number(task.revision)||0),
   'DTSTART;VALUE=DATE:'+task.due.replaceAll('-',''),'SUMMARY:Flowtus CRM · '+t('Taak opvolgen','Follow up'),
   'BEGIN:VALARM','TRIGGER:-PT15H','ACTION:DISPLAY','DESCRIPTION:Flowtus CRM','END:VALARM','END:VEVENT');
  downloadLocal([...lines,'END:VCALENDAR',''],'text/calendar','flowtus-'+tasks[0].id.slice(0,8)+'.ics');
 }
 function profile(r){
  const settings=prefs(),writable=k=>!options.readOnly&&!locked(k)&&live(r);
  const people=active('contact').filter(c=>c.company_id===r.id);
  const linked=k=>settings[k]?active(k).filter(x=>x.contact_id===r.id):[];
  const deals=linked('deal'),notes=linked('note');
  // Tasks are shared across pipelines. Only the deal total uses the selected pipeline.
  const tasks=linked('task').sort((a,b)=>Number(!!a.done)-Number(!!b.done)||(a.due||'z').localeCompare(b.due||'z'));
  const pending=tasks.filter(x=>!x.done),next=pending[0];
  const open=deals.filter(d=>!['won','lost'].includes(d.stage));
  const covered=new Set(pending.map(x=>x.deal_id));
  const uncovered=new Set(settings.task?open.filter(d=>!covered.has(d.id)):[]);
  const details=[[t('Bedrijf','Company'),byId(r.company_id)?.name],[t('Contactpersoon','Contact person'),r.person],['Email',r.email],[t('Telefoon','Phone'),r.phone],[t('Bron','Source'),r.source],[t('Verantwoordelijke','Owner'),r.owner],...visibleFields().map(k=>[settings[k],r.extra?.[k]])].filter(([,v])=>v);
  const info=details.length?'<dl class="cr-details">'+details.map(([label,value])=>'<div><dt>'+escape(label)+'</dt><dd>'+escape(value)+'</dd></div>').join('')+'</dl>':empty(t('Geen contactgegevens.','No contact details yet.'));
  const stat=(label,value)=>'<div><small>'+label+'</small><strong>'+value+'</strong></div>';
  const numbers=(settings.deal?stat(t('Open waarde','Open value'),money(sum(open))):'')+
   (settings.task?stat(t('Open taken','Open tasks'),pending.length):'');
  const focus=()=>{
   if(!next)return '';
   const deal=settings.deal&&byId(next.deal_id);
   const due=next.due,late=due&&due<date(0);
   const when=!due?t('Geen deadline','No due date'):late?t('Te laat','Overdue'):due===date(0)?t('Vandaag','Today'):due===date(1)?t('Morgen','Tomorrow'):t('Gepland','Scheduled');
   const context=[deal&&boardOf(deal)!==board&&boardName(boardOf(deal)),deal?.name,assignee(next.assignee_id),next.request_state&&badge(next)].filter(Boolean);
   const canComplete=writable('task')&&!next.request_state;
   const edit=button('edit',!writable('task')?t('Bekijken','View'):next.request_state?t('Verzoek bekijken','Review request'):t('Taak bewerken','Edit task'),next.id,canComplete?'cr-secondary':'cr-primary');
   const complete=canComplete?button('toggle',t('Voltooi','Complete'),next.id,'cr-check cr-primary'):'';
   return `<section class="cr-upcoming${late?' is-late':''}"><div>
    <h4>${t('Volgende stap','Next action')}<span>${when}${due?' · <time datetime="'+escape(due)+'">'+escape(day(due))+'</time>':''}</span></h4>
    <strong>${escape(next.name)}</strong><small>${escape(context.join(' · '))}</small></div>
    <div class="cr-buttons">${edit}${complete}</div></section>`
  };
  const group=(kind,items,blank)=>{
   if(!settings[kind])return '';
   const add=writable(kind)?button('add','+ '+singular[kind],kind,'cr-related-add'):'';
   return `<section class="cr-related"><div class="cr-bar"><h4>${title[kind]}</h4>${add}</div>${items.map(x=>{
    const gap=kind==='deal'&&uncovered.has(x);
    return gap?`<div class="cr-uncovered">${row(x)}${writable('task')?button('plan-task',t('+ Opvolging plannen','+ Plan follow-up'),x.id):'<small>'+t('Geen open taak','No open task')+'</small>'}</div>`:row(x)
   }).join('')||empty(blank)}</section>`
  };
  const dated=pending.filter(x=>x.due);
  const actions=(options.connected?(r.email&&!options.readOnly?button('draft',t('E-mail opstellen','Draft email'),r.id):'')+
   (dated.length?button('calendar-all',t('Agenda','Calendar')+' · '+dated.length+' (.ics)',r.id):''):
   button('history',t('Klantactiviteit','Customer activity'),r.id))+(options.private&&!options.registers?'':button('reg-open',t('Gekoppelde items','Linked entries'),r.id));
  const name=t('Contactgegevens','Contact details');
  return '<div class="cr-profile-nav">'+button('back','← '+(view==='report'?title.report:title.contact))+
   button('contact-info',t('Gegevens','Details')+' ↓')+'</div>'+
   `<div class="cr-profile"><div class="cr-identity"><i class="cr-avatar" aria-hidden="true">${monogram(r.name)}</i>
    <div><h3 tabindex="-1">${escape(r.name)}</h3>${daily&&r.person?'<small class="fd-person">'+escape(r.person)+'</small>':''}</div></div>${numbers?'<div class="cr-totals">'+numbers+'</div>':''}</div>
    <div class="cr-contact-layout${daily?' fd-profile':''}">
     <div class="cr-contact-work">${focus()}
      ${daily?'<div class="cr-buttons fd-quick">'+
       (writable('task')?button('add',t('Taak plannen','Schedule task'),'task',next?'':'cr-primary'):'')+
       (writable('note')?button('add',t('Notitie maken','Write note'),'note'):'')+
       (writable('deal')?button('add',t('Kans aanmaken','New deal'),'deal'):'')+'</div>':''}
      ${options.connected?'<section class="cr-timeline"></section>':''}
      ${group('deal',deals,t('Nog geen kansen in dit proces.','No deals in this pipeline yet.'))}
      ${group('task',tasks.slice(next?1:0),next?t('Geen andere taken.','No other tasks.'):t('Geen taken voor dit contact.','No tasks for this contact yet.'))}
      ${group('note',notes,t('Nog geen notities.','No notes yet.'))}
     </div>
     <div class="cr-contact-info"><div class="cr-bar"><h4 tabindex="-1">${name}</h4>
      ${button('edit',writable('contact')?t('Contact wijzigen','Edit contact'):t('Contact bekijken','View contact'),r.id)}</div>
      ${info}<div class="cr-buttons">${actions}</div>
      ${options.connected&&dated.length?'<small>'+t('Alleen open deadlines. Geen klantgegevens of synchronisatie.','Open due dates only. No customer data or live sync.')+'</small>':''}
      ${people.length?'<h4>'+t('Contactpersonen','People')+'</h4>'+people.map(row).join(''):''}
     </div>
    </div>`;
 }
 const packs=()=>[
  [t('Bouw en installatie','Construction and installation'),t('Opname','Site visit'),t('Offerte verstuurd','Estimate sent'),t('Projectlocatie','Project location'),3],
  [t('Schoonmaak','Cleaning'),t('Intake','Site assessment'),t('Prijsvoorstel','Service quote'),t('Frequentie','Service frequency'),2],
  [t('Garage','Automotive workshop'),t('Inspectie','Inspection'),t('Kostenraming','Repair estimate'),t('Voertuig','Vehicle'),1],
  [t('Bureau','Agency'),t('Briefing','Brief received'),t('Voorstel','Scope sent'),t('Dienst','Service'),4]
 ];
 function starter(){
  return '<details class="cr-start"><summary>'+t('Richt je werkruimte in','Set up your workspace')+'</summary><p>'+t('Kies een voorbeeld. Bekijk de fasen en opvolgtermijn hieronder en sla de instellingen op. Bestaande fasen krijgen ook de nieuwe namen. Importeer daarna contacten en test een workflow.','Choose a preset, review the stage names and follow-up interval below, then save settings. Existing deals also display the new stage names. Next, import contacts and test a workflow.')+'</p>'+
   '<div class="cr-buttons">'+packs().map(([name],i)=>button('preset',name,i)).join('')+'</div><p role="status"></p></details>';
 }
 function settings(){
  const p=prefs(),disabled=admin?'':'disabled';
  const custom='<h4 class="cr-sub">'+t('Eigen contactvelden','Custom contact fields')+'</h4><p>'+
   t('Geef een veld een naam, bijvoorbeeld Regio of Contractnummer. Een lege naam verbergt het veld. Bestaande waarden blijven behouden, ook als je de naam wijzigt.',
     'Name a field, for example Region or Contract number. A blank label hides it. Hiding or renaming keeps existing values, including in exports.')+
   '</p><div class="cr-fields">'+slots.map((k,i)=>field(k,t('Veld ','Field ')+(i+1),p[k])).join('')+'</div>';
  return `<form class="cr-settings"><h3 tabindex="-1">${title.settings}</h3>${admin&&!options.readOnly?starter():''}<fieldset ${disabled}><legend>${t('Onderdelen tonen','Visible modules')}</legend><p>${t('Verbergen bewaart alle gegevens en verandert geen toegangsrechten.','Hiding a module keeps its records and does not change permissions.')}</p><div class="cr-switches">`+['deal','task','note','report'].map(k=>`<label><input type="checkbox" name="${k}" ${p[k]?'checked':''}>${title[k]}</label>`).join('')+'</div><h4 class="cr-sub">'+t('Fasen en valuta','Stage names and currency')+'</h4><div class="cr-fields">'+stages.map(s=>field(s,defaults[s]||t('Eigen fase','Custom stage')+' '+s.slice(4),p[s],'text',true,'pattern=".*\\S.*"')).join('')+pick('currency',t('Valuta','Currency'),p.currency,['EUR','USD','GBP','HUF'].map(c=>[c,c]))+'</div><p>'+t('De laatste twee fasen tellen als gewonnen en verloren. Kies de valuta voordat je bedragen invoert.','The last two stages count as won and lost. Choose currency before recording deal values.')+'</p><h4 class="cr-sub">'+t('Offertes opvolgen','Proposal follow-ups')+'</h4><p>'+
   t('Stel voor nieuwe offertes een opvolgdatum voor. Je kunt die vóór het opslaan aanpassen of wissen. Laat dit veld leeg om zelf een datum te kiezen.',
     'Suggest a follow-up date when a deal enters the proposal stage in this editor. Change or clear it before saving. Leave this setting blank for manual scheduling.')+'</p>'+
   field('delay',t('Aantal kalenderdagen','Calendar days'),p.delay??'','number',false,'min="0" max="90" step="1"')+custom+'<h4 class="cr-sub">'+t('Alleen lezen voor teamleden','Read-only for team members')+'</h4><p>'+t('Aangevinkte onderdelen blijven leesbaar en exporteerbaar. Alleen beheerders en ingestelde automatiseringen kunnen gegevens wijzigen.','Checked modules remain readable and exportable. Admins and configured automations can still change records.')+'</p><div class="cr-switches">'+['contact','deal','task','note'].map(k=>'<label><input type="checkbox" name="lock-'+k+'" '+(p.memberLocks?.includes(k)?'checked':'')+'>'+t('Vergrendel ','Restrict edits to ')+title[k]+'</label>').join('')+'</div>'+(admin?'<button class="cr-primary">'+t('Opslaan','Save settings')+'</button>':empty(t('Alleen beheerders kunnen dit wijzigen.','Only admins can change settings.')))+'</fieldset></form>'+accessPanel()+button('export',t('Gegevens downloaden (JSON)','Export records (JSON)'));
 }
 function viewControls(){
  if(archive)return '';
  const choices=savedViews().map((v,i)=>v.view===view?
   '<span>'+button('apply-view',v.label,String(i))+(admin?button('remove-view',t('Verwijder ','Remove ')+v.label,String(i)):'')+'</span>':'').join('');
  return '<div class="cr-saved">'+choices+(admin&&!tables.isActive()&&savedViews().length<12?
   button('save-view',t('Weergave delen','Save shared view')):'')+'</div>';
 }
 function emptyRecords(filtered,conditions=false){
  const archiveIcon='M3 4h18v5H3zM5 9v11h14V9M10 13h4';
  const searchIcon='M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6';
  const path=filtered?searchIcon:archive?archiveIcon:icons[view];
  const info={
   task:[t('Nog geen taken','No tasks yet'),t('Plan de volgende stap voor een contact en wijs deze toe aan een collega.','Plan a follow-up for a contact and decide who will handle it.')],
   note:[t('Nog geen notities','No notes yet'),t('Bewaar een afspraak of een vraag bij het juiste contact.','Keep a decision or a question with the contact it belongs to.')],
   contact:[t('Nog geen contacten','No contacts yet'),t('Begin met één persoon of bedrijf, of importeer je contacten.','Start with a person or company, or import your contacts.')]
  };
  let [heading,detail]=info[view]||[t('Geen items','No records yet'),''];
  let action='';
  if(filtered){
   const term=Array.from(search.trim());
   heading=term.length?t('Geen resultaten voor','No matches for')+' “'+term.slice(0,32).join('')+(term.length>32?'…':'')+'”':
    t('Geen resultaten','No matching records');
   detail=term.length?t('Controleer de spelling of zoek op een deel van de naam.','Check the spelling or try part of a name.'):
    t('Kies een ander filter of bekijk alle items.','Try another filter or view all records.');
   action=button('clear-results',t('Zoeken en filters wissen','Clear search and filters'));
  }else if(conditions){
   heading=t('Geen resultaten voor deze voorwaarden','No records meet these conditions');
   detail=t('Wijzig of verwijder een voorwaarde om meer items te zien.','Change or remove a condition to see more records.');
   action=button('table-open',t('Voorwaarden aanpassen','Adjust conditions'));
  }else if(archive){
   heading=t('Het archief is leeg','Archive is empty');
   detail=t('Gearchiveerde items verschijnen hier. Je kunt ze later herstellen.','Archived records will appear here. You can restore them later.');
  }else if(options.readOnly||locked(view)){
   detail=t('Nieuwe items verschijnen hier zodra je team ze toevoegt.','Records will appear here when your team adds them.');
  }
  if(conditions&&filtered)detail+=' '+t('Je tabelvoorwaarden blijven van toepassing.','Your table conditions will still apply.');
  return `<div class="cr-no-match"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>
   <div role="status"><strong>${escape(heading)}</strong><p>${escape(detail)}</p></div>${action}</div>`;
 }
 function listBody(){
  let list=records.filter(r=>r.kind===view&&belongs(r)&&(archive?r.archived:live(r))&&matches(r));
  if(view==='task')list=list.filter(r=>filter==='all'||(filter==='documents'?!!r.request_state:filter==='done'?r.done:!r.done&&(
   filter==='open'||(filter==='mine'&&me&&r.assignee_id===me)||(filter==='free'&&!r.assignee_id)||
   (filter==='due'&&r.due&&r.due<=date(0))||(filter==='late'&&r.due&&r.due<date(0))))).sort((a,b)=>(a.due||'z').localeCompare(b.due||'z'));
  if(!archive&&['deal','contact','task','note'].includes(view)){
   const table=tables.render(view==='deal'&&filter!=='all'?list.filter(r=>r.stage===filter):list);
   if(table!==null)return table;
  }
  if((search.trim()||filter!=='all')&&(!list.length||(!archive&&view==='deal'&&filter!=='all'&&!list.some(r=>r.stage===filter)))){
   return emptyRecords(true);
  }
  if(view==='deal'&&!archive)return renderBoard(list);
  if(window.flowReference&&view==='contact'&&!archive&&list.length&&prefs().task){
   return window.flowReference.directory(list,active('task'),{t,byId,escape,monogram,date,day});
  }
  return list.map(row).join('')||emptyRecords(false);
 }
 function outcomes(){
  const deals=active('deal'),won=deals.filter(d=>d.stage==='won'),lost=deals.filter(d=>d.stage==='lost');
  const closed=won.length+lost.length;
  const reasons=new Map();
  for(const d of lost){
   const reason=d.lost_reason||t('Geen reden ingevuld','No reason recorded');
   reasons.set(reason,(reasons.get(reason)||0)+1);
  }
  const stat=(label,value)=>'<div class="cr-stat"><span>'+escape(label)+'</span><b>'+escape(value)+'</b></div>';
  const late=deals.filter(d=>!['won','lost'].includes(d.stage)&&d.close_on&&d.close_on<date(0));
  return '<h4>'+t('Afgesloten kansen','Closed deals')+'</h4>'+
   stat(t('Gewonnen van alle afgesloten kansen','Win rate across closed deals'),closed?new Intl.NumberFormat(locale,{style:'percent',maximumFractionDigits:1}).format(won.length/closed):'—')+
   stat(t('Gemiddelde gewonnen waarde','Average won deal'),won.length?money(Math.round(sum(won)/won.length)):'—')+
   (lost.length?'<h4>'+t('Redenen voor verlies','Loss reasons')+'</h4>'+Array.from(reasons,([reason,n])=>stat(reason,n)).join(''):'')+
   (late.length?'<h4>'+t('Verwachte sluitdatum verstreken','Past expected close date')+'</h4>'+late.map(row).join(''):'');
 }
 // Keep drill-down membership identical to the visible totals. Create record
 // controls only when their group is expanded, in pages of 20.
 let breakdowns=[];
 function breakdown(label,amount,level,max,rows,topic=''){
  const index=breakdowns.push(rows)-1;
  const value='<span class="cr-measure"><span>'+escape(label)+'</span><b>'+escape(amount)+'</b>'+
   '<meter aria-hidden="true" min="0" max="'+Math.max(1,max)+'" value="'+Math.max(0,level)+'"></meter></span>';
  return rows.length?'<details class="cr-breakdown" data-topic="'+topic+'" data-group="'+index+'"><summary>'+value+'</summary><div></div></details>':
   '<div class="cr-breakdown">'+value+'</div>';
 }
 function showGroup(group,offset=0){
  const items=breakdowns[Number(group.dataset.group)],out=group.querySelector('div');
  if(!items||!out)return;
  out.querySelector('[data-act=report-more]')?.remove();
  const next=offset+20;
  const plan=group.dataset.topic==='uncovered'&&prefs().task&&!options.readOnly&&!locked('task');
  out.insertAdjacentHTML('beforeend',items.slice(offset,next).map(item=>row(item)+
   (plan?button('plan-task',t('+ Opvolging plannen','+ Plan follow-up'),item.id,'cr-report-plan'):'')).join('')+
   (next<items.length?button('report-more',t('Meer tonen','Show more'),next):''));
  labelChecks();
  if(offset)out.querySelectorAll('.cr-record')[offset]?.focus();
 }
 let mapWidth=0;
 function expandGroup(ev){
  const group=ev.target;
  if(group.matches('.wf-outline[open]')){
   const viewport=group.querySelector('.wm-scroll'),node=group.querySelector('[aria-current=step]')||group.querySelector('.wm-start');
   if(viewport&&node){
    mapWidth=viewport.clientWidth;
    const box=node.getBoundingClientRect(),outer=viewport.getBoundingClientRect();
    viewport.scrollLeft+=box.left+box.width/2-outer.left-outer.width/2;
   }
  }
  if(group.matches('.cr-breakdown[open]')&&!group.querySelector('.cr-record'))showGroup(group);
 }
 function resizeMap(){
  const target=frame.querySelector('.wf-outline[open]'),view=target?.querySelector('.wm-scroll');
  if(view&&Math.abs(view.clientWidth-mapWidth)>48)expandGroup({target});
 }
 window.addEventListener('resize',resizeMap);
 frame.addEventListener('toggle',expandGroup,true);
 function report(){
  breakdowns=[];
  const deals=active('deal'),tasks=active('task'),contacts=active('contact');
  const sources=new Map();
  for(const r of contacts){
   const source=r.source||'';
   if(!sources.has(source))sources.set(source,[]);
   sources.get(source).push(r);
  }
  const groups=stages.map(s=>({s,list:deals.filter(r=>r.stage===s)}));
  const peak=Math.max(1,...groups.map(g=>sum(g.list)));
  const assigned=new Set(tasks.filter(r=>!r.done&&r.deal_id).map(r=>r.deal_id));
  const open=deals.filter(d=>!['won','lost'].includes(d.stage));
  const missing=open.filter(d=>!assigned.has(d.id)).sort((a,b)=>b.cents-a.cents);
  const overdue=tasks.filter(r=>!r.done&&r.due&&r.due<date(0)).sort((a,b)=>a.due.localeCompare(b.due));
  const summary=prefs().deal&&prefs().task?`<section class="cr-coverage">
   <div><small>${escape(boardName(board))} · ${t('Open kansen','Open deals')}</small>
   <h4>${open.length?money(sum(open)):t('Nog geen open kansen','No open deals yet')}</h4>
   <p>${open.length?t('Met een open taak','With an open task')+' · '+(open.length-missing.length)+' / '+open.length:t('Nieuwe kansen verschijnen hier.','New deals will appear here.')}</p>
   ${open.length?`<meter aria-hidden="true" min="0" max="${open.length}" value="${open.length-missing.length}"></meter>`:''}</div>
   <div><small>${t('Zonder open taak','Without an open task')}</small>
   <strong>${money(sum(missing))}</strong>
   ${missing.length?button('report-focus',t('Kansen bekijken','Review deals')+' · '+missing.length,'uncovered'):'<p>'+t('Geen open kansen zonder taak.','No open deals without a task.')+'</p>'}</div>
   <div><small>${t('Te laat · alle processen','Overdue across pipelines')}</small><strong>${overdue.length}</strong>
   ${overdue.length?button('report-focus',t('Taken bekijken','Review tasks'),'overdue'):'<p>'+t('Geen achterstallige taken.','No overdue tasks.')+'</p>'}</div>
   </section>`:'';
  return '<section class="cr-report"><h3 tabindex="-1">'+title.report+'</h3><p>'+
   t('Open een rij om de bijbehorende records te bekijken. Gearchiveerde records tellen niet mee.',
     'Expand a row to see the records behind it. Archived records are excluded.')+'</p>'+summary+'<div class="cr-report-grid">'+
   (prefs().deal?'<section><small>'+escape(boardName(board))+'</small><h4>'+t('Waarde per fase','Value by stage')+'</h4>'+
    groups.map(({s,list})=>breakdown(prefs()[s]+' · '+list.length,money(sum(list)),sum(list),peak,list)).join('')+
    outcomes()+'</section>':'')+
   '<section><small>'+t('Alle verkoopprocessen','Across pipelines')+'</small>'+
   (prefs().task?'<h4>'+t('Opvolging','Follow-up')+'</h4>'+
    breakdown(t('Achterstallige taken','Overdue tasks'),overdue.length,overdue.length,tasks.filter(r=>!r.done).length,overdue,'overdue')+
    (prefs().deal?breakdown(t('Zonder open taak','No open task')+' · '+boardName(board),missing.length,missing.length,
     open.length,missing,'uncovered'):''):'')+
   '<h4>'+t('Relaties per bron','Contacts by source')+'</h4>'+
   (Array.from(sources).sort((a,b)=>b[1].length-a[1].length).map(([name,items])=>breakdown(name||t('Onbekende bron','Unspecified source'),items.length,items.length,contacts.length,items)).join('')||
     empty(t('Nog geen relaties','No contacts yet')))+'</section></div></section>';
 }
 function draw(){
  options.onSection?.(view==='flows');
  breakdowns=[];
  if(disposed)return;
  const order=prefs().stageOrder;
  const valid=Array.isArray(order)&&order.length<=13&&order.every(k=>typeof k==='string'&&/^(new|active|proposal|won|lost|step[1-8])$/.test(k));
  stages.splice(0,stages.length,...(valid?order:['new','active','proposal','won','lost']));
  index=new Map(records.map(r=>[r.id,r]));
  const tabs=modules();
  if(!tabs.includes(view))view='contact';
  if(selected&&!byId(selected))selected='';
  const optionsList=view==='deal'?stages.map(s=>[s,prefs()[s]]):[['documents',t('Documentverzoeken','Document requests')],['open',t('Open','Open')],['mine',t('Mijn open taken','My open tasks')],['due',t('Vandaag of te laat','Due now')],['late',t('Te laat','Overdue')],['free',assignee(null)],['done',t('Klaar','Done')]];
  const filters=(!archive&&['deal','task'].includes(view))?pick('filter',t('Filter','Filter'),filter,[['all',t('Alles','All')],...optionsList]):'';
  const manage=daily&&options.manageRegisters&&view==='contact'&&!archive&&active('contact').length>1;
  const list=['today','development'].includes(view)?'':`<div class="cr-bar"><h3 tabindex="-1">${title[view]}</h3><div class="cr-buttons">${view==='task'&&!options.private&&!locked('task')&&!options.readOnly?button('request',t('+ Document opvragen','+ Document request')):''}${manage?button('manage-contacts',t('Contacten beheren','Manage contacts')):''}${view==='contact'?button('import',daily?t('CSV of Excel importeren','Import CSV or Excel'):t('CSV importeren','Import CSV')):''}${button('add','+ '+singular[view],view,'cr-primary')}</div></div><div class="cr-toolbar"><div class="cr-tools">${field('find',t('Zoeken','Search'),search,'search')}${filters}${button('archive-view',archive?t('Actieve items','Active records'):t('Archief','Archive'))}</div>${viewControls()}${!archive&&["deal","contact","task","note"].includes(view)?tables.controls():""}</div><div class="cr-list">${listBody()}</div>`;
  const welcome=!active('contact').length&&!archive&&view!=='settings'&&view!=='contact'?'<div class="cr-welcome"><h3>'+t('Begin met je eerste contact','Start with your first contact')+'</h3><p>'+t('Voeg een bedrijf of persoon toe. Daarna kun je taken, notities en verkoopkansen koppelen.','Add a business or person, then link deals, notes and follow-ups to their record.')+'</p><div class="cr-buttons">'+button('add','+ '+singular.contact,'contact','cr-primary')+button('import',daily?t('CSV of Excel importeren','Import CSV or Excel'):t('CSV importeren','Import CSV'))+'</div></div>':'';
  const due=active('task').filter(r=>!r.done&&r.due&&r.due<=date(0));
  const reminder=prefs().task&&due.length&&['deal','task'].includes(view)&&!archive?
   '<div class="cr-due" role="note"><div><strong>'+t('Vandaag of te laat','Due today or overdue')+' · '+due.length+'</strong><small>'+
   t('Van jou','Assigned to you')+' · '+due.filter(r=>me&&r.assignee_id===me).length+'　'+assignee(null)+' · '+due.filter(r=>!r.assignee_id).length+
   '</small></div>'+button('due',t('Bekijk taken','Review tasks'))+'</div>':'';
  const first=options.private&&!options.readOnly&&!locked('contact')&&!selected&&!archive&&
   ['deal','contact'].includes(view)&&!records.some(r=>r.kind==='contact'||r.kind==='deal');
  const content=view==='development'?'<section class="ft-bd"></section>':view==='today'?daily.today({records,me,t,button,day,date,money,assignee,scope,selectedDate}):first?firstContacts():view==='flows'?flows.render():selected?profile(byId(selected)):view==='settings'?settings():imported()+welcome+reminder+(view==='report'?report():list);
  if(!demo)options.rememberPipeline?.(board);
  const previewBoard=window.flowReference&&view==='deal'&&!first&&!selected;
  const showSummary=view==='deal'&&!selected&&!first&&!previewBoard;
  frame.innerHTML=`<div class="cr-rail"><div class="cr-top"><h2>${escape(options.name||'Studio Noord')}</h2><span>${demo?options.standalone?t('Demo · Alleen gekoppelde taken blijven','Demo · Only linked tasks persist'):t('Fictieve demo','Fictional demo'):t('Werkruimte','Workspace')}</span>${demo&&typeof window.openFlowtusRecords==='function'?button('record-review',t('Records en rapporten','Records and reports')):''}${options.private?'':button('reg-open',t('Registers','Registers'))}${button('lookup',t('Doorzoek alles','Search workspace'))}${options.inbox?button('inbox',t('Postvak','Inbox')):''}${demo?button('reset',t('Herstel demo','Reset demo')):button('refresh',t('Vernieuwen','Refresh'))}</div><div class="cr-nav" role="group" aria-label="CRM">`+tabs.map(k=>`<button type="button" data-act="view" data-id="${k}" aria-pressed="${view===k}"><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="${icons[k]}"/></svg>${title[k]}</button>`).join('')+`</div>${showSummary?'':`<div class="cr-summary">${metrics()}</div>`}</div><div class="cr-body">${admin&&!options.healthNotice&&flows.failed()?'<aside class="cr-due" role="alert">'+t('Mislukte workflows','Failed workflows')+' · '+flows.failed()+' · '+t('Bekijk Workflows voor details.','Review Workflows for details.')+'</aside>':''}${content}</div>`;
  if(view==='development')options.development(frame.querySelector('.ft-bd'),fresh=>{
   // Reconcile CRM writes immediately so Tasks, Contacts and Pipeline share this snapshot.
   records=[...records.filter(r=>r.linked),...fresh];
   index=new Map(records.map(r=>[r.id,r]));
   frame.querySelector('.cr-summary').innerHTML=metrics();
  });
  const pipelineLabel=t('Verkoopproces','Deal pipeline');
  const pipelines=boards();
  const pipelineChoice=root.id==='crm-preview'&&pipelines.length===1
   ? '<div class="cr-current-board">'+pipelineLabel+'<strong>'+escape(pipelines[0][1])+'</strong></div>'
   : pick('pipeline',pipelineLabel,board,pipelines);
  const bar='<div class="cr-board-picker">'+pipelineChoice+
   (admin&&!options.readOnly?button('new-board',t('+ Verkoopproces','+ Pipeline')):'')+
   '<small>'+t('Relaties en taken zijn gedeeld.','Contacts and tasks are shared across pipelines.')+'</small></div>';
  if(view==='today'){
   daily.inbox(frame.querySelector('[data-pending]'),scope,t);
   for(const el of frame.querySelectorAll('.fd-row [data-act]')){
    const task=byId(el.dataset.id);
    if(el.dataset.act==='day-edit'){
     el.setAttribute('aria-expanded','false');
     el.setAttribute('aria-label',t('Inplannen · ','Schedule · ')+task.name+' · '+el.textContent);
    }
    if(el.dataset.act==='toggle')el.setAttribute('aria-label',el.textContent+' · '+task.name);
   }
  }
  const reference=window.flowReference;
  const sharedList=reference&&['contact','note','task'].includes(view)&&!first;
  if(reference){
   frame.classList.toggle('ref-records',!!(sharedList||previewBoard));
   frame.classList.toggle('ref-sales',!!previewBoard);
   if(agendaOrigin?.contact!==selected)agendaOrigin=null;
   if(agendaOrigin)frame.querySelector('.cr-profile-nav [data-act=back]').textContent='← '+(agendaOrigin.deal?title.deal:title.today);
   if(sharedList&&selected)reference.profile(frame,byId(selected));
  }
  if(!first&&!['today','development'].includes(view)&&(!(sharedList||previewBoard)||boards().length>1||admin&&!options.private&&!options.readOnly))frame.querySelector('.cr-body').insertAdjacentHTML('afterbegin',showSummary?'<div class="ft-brief">'+bar+metrics()+'</div>':bar);
  if(options.decisions&&!selected&&['deal','task'].includes(view)){
   const section=options.decisions();
   if(section){
    const body=frame.querySelector('.cr-body');
    const due=body.querySelector(':scope>.cr-due[role=note]');
    if(showSummary&&due){
     const queue=document.createElement('div');
     queue.className='cr-pipeline-queue';
     due.before(queue);
     queue.append(section,due);
    }else body.firstElementChild.after(section);
   }
  }
  if(previewBoard){
   const body=frame.querySelector('.cr-body');
   for(const secondary of body.querySelectorAll(':scope>.suite-decisions,:scope>.cr-due[role=note]'))body.append(secondary);
  }
  const addBoard=frame.querySelector('[data-act=new-board]');
  if(addBoard){
   addBoard.title=t('Verkoopproces toevoegen','Add a pipeline');
   addBoard.setAttribute('aria-label',addBoard.textContent);
  }
  const compact=(act,text,expanded=false)=>'<button class="cr-compact" type="button" aria-expanded="'+expanded+'" data-act="'+act+'">'+escape(text)+'</button>';
  const top=frame.querySelector('.cr-top');
  const searchButton=top.querySelector('[data-act=lookup]');
  // Keep the mobile disclosure before the controls it reveals in keyboard order.
  top.querySelector('span').after(searchButton);
  searchButton.insertAdjacentHTML('afterend',compact('compact-info',t('Meer','More'),moreOpen));
  frame.querySelector('.cr-rail').classList.toggle('cr-expanded',moreOpen);
  top.insertAdjacentHTML('afterbegin','<button type="button" class="cr-skip" data-act="skip">'+t('Ga naar de inhoud','Skip to current view')+'</button>');
  const tools=frame.querySelector('.cr-toolbar');
  if(tools){
   const filtered=!!search||filter!=='all'||archive;
   if(filtered)frame.querySelector('.cr-body').classList.add('cr-expanded');
   tools.insertAdjacentHTML('beforebegin',compact('compact-tools',archive?t('Archief doorzoeken','Search archive'):filtered?t('Actieve filters en weergaven','Active filters and views'):t('Zoeken, filters en weergaven','Search, filters and views'),filtered));
  }
  searchButton.setAttribute('aria-label',t('Zoeken in de werkruimte','Search workspace'));
  searchButton.textContent=t('Zoeken','Search');
  searchButton.setAttribute('aria-keyshortcuts','Control+k Meta+k');
  searchButton.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10" cy="10" r="6.8"/><path d="m15 15 6 6"/></svg>');
  searchButton.insertAdjacentHTML('beforeend','<kbd aria-hidden="true" data-shortcut="'+(/Mac|iPhone|iPad/.test(navigator.platform)?'⌘ K':'Ctrl K')+'"></kbd>');
  if(reference){
   const label=t('Zoek in CRM','Find in CRM');
   searchButton.setAttribute('aria-label',label);
   searchButton.removeAttribute('aria-keyshortcuts');
   searchButton.replaceChildren(searchButton.querySelector('svg'),label);
  }
  const actionIcons={
   add:'M12 5v14M5 12h14',
   'table-quick':'M3 4h18v16H3z M3 9h18 M3 14h18 M10 9v11',
   inbox:'M4 5h16l2 9v5H2v-5L4 5 M2 14h6l2 2h4l2-2h6',
   'record-review':'M4 20V4m0 16h16M9 15v-4m5 4V5m5 10V8',
   'reg-open':'M4 4h16v16H4zM4 10h16M10 10v10',
   reset:'M4 4v6h6M4 10a8 8 0 1 1 1 7',
   refresh:'M4 4v6h6M4 10a8 8 0 0 1 15-2m1 12v-6h-6m6 0a8 8 0 0 1-15 2',
   'archive-view':'M3 4h18v5H3zM5 9v11h14V9M10 13h4',
   'save-view':'M6 4h12v17l-6-4-6 4z',
   'table-open':'M3 7h5m5 0h8M3 17h10m5 0h3M8 4h5v6H8zM13 14h5v6h-5z'
  };
  for(const el of frame.querySelectorAll('.cr-top button,.cr-toolbar button,.fd-toolbar button,.cr-bar button[data-act=add]')){
   if(el.dataset.act==='add'){
    if(!daily||!el.textContent.startsWith('+ '))continue;
    el.textContent=el.textContent.slice(2);
   }
   const path=actionIcons[el.dataset.act];
   if(path)el.insertAdjacentHTML('afterbegin',`<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`);
  }
  const finder=frame.querySelector('input[name=find]');
  if(finder){
   finder.placeholder=t('Zoeken in ','Search ')+title[view].toLocaleLowerCase(locale);
   finder.before(searchButton.querySelector('svg').cloneNode(true));
  }
  const selectedTab=frame.querySelector('.cr-nav [aria-pressed=true]');
  if(workbench&&selectedTab){
   const sections=document.createElement('button');
   sections.type='button';
   sections.dataset.act='sections';
   sections.setAttribute('aria-expanded','false');
   sections.setAttribute('aria-label',title[view]+t(', CRM-menu',', CRM menu'));
   sections.append(selectedTab.querySelector('svg').cloneNode(true),title[view]);
   searchButton.before(sections);
   const more=top.querySelector('[data-act=compact-info]');
   more.setAttribute('aria-label',t('Meer opties','More options'));
   more.title=more.getAttribute('aria-label');
   if(tools&&showSummary){
    const toggle=tools.previousElementSibling;
    toggle.setAttribute('aria-label',toggle.textContent);
    toggle.title=toggle.textContent;
    toggle.innerHTML='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="'+actionIcons['table-open']+'"/></svg>';
    toggle.append('Filters');
    frame.querySelector('.cr-bar .cr-buttons').prepend(toggle);
   }
  }
  if(selectedTab&&selectedTab.parentElement.scrollWidth>selectedTab.parentElement.clientWidth){
   const nav=selectedTab.parentElement;
   if(reference){
    const edge=selectedTab.getBoundingClientRect().right-nav.getBoundingClientRect().right;
    if(edge>0)nav.scrollLeft+=edge+8;
   }
   else nav.scrollLeft=Math.max(0,selectedTab.offsetLeft-nav.offsetLeft-16);
  }
  const settingsForm=frame.querySelector('.cr-settings');
  if(settingsForm){
   settingsForm.querySelector('fieldset').insertAdjacentHTML('afterbegin',field('pipelineName',t('Procesnaam','Pipeline name'),boardName(board),'text',true));
   if(board!=='main'){
    settingsForm.querySelectorAll('[name^=lock-],[name^=field],[name=currency]').forEach(x=>x.disabled=true);
    settingsForm.querySelector('fieldset').insertAdjacentHTML('afterbegin','<p>'+t('Beheer valuta, contactvelden en rechten in het hoofdproces.','Manage currency, contact fields and member permissions in the main pipeline.')+'</p>');
   }
  }
  if(options.private){
   const feed=frame.querySelector('.cr-timeline');
   if(feed)customerActivity(byId(selected),feed);
   for(const el of frame.querySelectorAll('[data-act="save-view"],[data-act="request"]'))el.remove();
   if(options.startProject&&selected&&view==='contact'&&byId(selected)?.email){
    const group=frame.querySelector('.cr-contact-info');
    group?.insertAdjacentHTML('beforeend',button('start-project',t('Naar Delivery','Open in Delivery'),selected,reference?'':'cr-primary'));
   }
  }
  labelChecks();
  const currency=frame.querySelector('[name=currency]');if(currency&&(boards().length>1||records.some(r=>r.kind==='deal')))currency.disabled=true;
 }
 function lockEdits(){
  for(const el of root.querySelectorAll('[data-act]')){
   const {act,id}=el.dataset;
   const kind=act==='import'?'contact':act==='add'?id:['archive','restore','toggle'].includes(act)?byId(id)?.kind:null;
   if(kind&&locked(kind)){el.disabled=true;el.title=t('Alleen beheerders kunnen dit wijzigen','Only admins can edit this module')}
  }
  const edit=dialog.querySelector('.cr-edit');
  if(edit&&locked(edit.dataset.kindName)){
   edit.querySelectorAll('input,textarea,select,button.cr-primary').forEach(el=>el.disabled=true);
   edit.querySelector('[role=alert]').textContent=t('Alleen lezen voor teamleden','Read-only for team members');
  }
  if(!options.readOnly)return;
  root.querySelectorAll('[data-act=add],[data-act=import],[data-act=toggle],[data-act=archive],[data-act=restore],.cr-edit :is(input,textarea,select,button.cr-primary)').forEach(el=>el.disabled=true);
 }
 // Restore the visible column after a redraw. On a new board, show the
 // first populated stage so a narrow screen never opens on a false empty state.
 let boardObserver,boardPosition=null,selectStage=null;
 function placeBoard(){
  boardObserver?.disconnect();
  selectStage=null;
  const strip=frame.querySelector('.cr-board'),jumps=frame.querySelector('.cr-jumps');
  if(!strip||!jumps)return;
  const key=JSON.stringify([board,filter,search]);
  function indicate(stage){
   const current=jumps.querySelector('[aria-current]');
   if(current?.dataset.id!==stage)current?.removeAttribute('aria-current');
   const tab=Array.from(jumps.children).find(button=>button.dataset.id===stage);
   if(!tab)return;
   tab.setAttribute('aria-current','location');
   const bounds=jumps.getBoundingClientRect(),box=tab.getBoundingClientRect();
   if(box.left<bounds.left||box.right>bounds.right)jumps.scrollLeft+=box.left-bounds.left-8;
  }
  // Several end columns can share a scroll offset on tablet. Preserve the
  // stage the user chose even when it cannot align with the leading edge.
  let aligned;
  selectStage=column=>{
   const stage=column.dataset.stage;
   boardPosition={key,stage};
   strip.scrollLeft=column.offsetLeft-strip.firstElementChild.offsetLeft;
   aligned=strip.scrollLeft;
   indicate(stage);
  };
  function fit(){
   jumps.hidden=strip.scrollWidth<=strip.clientWidth+1;
   if(jumps.hidden)return;
   const cols=Array.from(strip.children);
   const target=cols.find(c=>boardPosition?.key===key&&c.dataset.stage===boardPosition.stage)||
    cols.find(c=>c.querySelector('.cr-ticket'));
   selectStage(target||cols[0]);
  }
  strip.addEventListener('scroll',()=>{
   if(!strip.isConnected||jumps.hidden||strip.scrollLeft===aligned)return;
   aligned=undefined;
   const cols=Array.from(strip.children),left=strip.getBoundingClientRect().left;
   const closest=cols.reduce((a,b)=>Math.abs(a.getBoundingClientRect().left-left)<Math.abs(b.getBoundingClientRect().left-left)?a:b);
   const atEnd=strip.scrollLeft+strip.clientWidth>=strip.scrollWidth-1;
   boardPosition={key,stage:(atEnd?cols.at(-1):closest).dataset.stage};
   indicate(boardPosition.stage);
  },{passive:true});
  fit();
  if(typeof ResizeObserver!=='undefined'){
   // Showing the stage selector can resize the board. Apply layout changes
   // outside the observer cycle and ignore boards replaced by a redraw.
   boardObserver=new ResizeObserver(()=>requestAnimationFrame(()=>{
    if(strip.isConnected)fit();
   }));
   boardObserver.observe(strip);
  }
 }
 function labelChecks(){
  placeBoard();
  lockEdits();
  frame.querySelectorAll('.cr-check').forEach(b=>{const r=byId(b.dataset.id);b.setAttribute('aria-label',(r.done?t('Heropen ','Reopen '):t('Voltooi ','Complete '))+r.name);b.setAttribute('aria-pressed',String(r.done))});
 }
 function dealChoices(contact,current){
  return pick('deal_id',t('Bijbehorende kans','Related deal'),current||'',
   [['',t('Alleen contact','Contact only')],...records.filter(d=>d.kind==='deal'&&d.contact_id===contact&&(!d.archived||d.id===current)).map(d=>[d.id,(configs.some(c=>boardOf(c)!=='main')?boardName(boardOf(d))+' · ':'')+d.name])]);
 }
 function downloadFile(name,blob){
  const url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
 }
 async function manageLink(id,operation){
  const area=dialog.querySelector('.cr-link-tools');
  if(!area||!options.adapter?.files?.link)return;
  const output=area.querySelector('[role=status]'),box=area.querySelector('input');
  const copy=area.querySelector('[data-act=copy-link]');
  area.inert=true;box.value='';box.hidden=true;copy.hidden=true;
  try{
   const result=await options.adapter.files.link(id,operation,nl?'nl':'en',byId(id).revision);
   output.textContent=result.expires?t('Geldig tot ','Expires ')+new Date(result.expires).toLocaleString(locale):t('Geen actieve link.','No active link.');
   if(result.url){
    box.value=result.url;box.hidden=false;copy.hidden=false;
    output.textContent+=' '+t('Kopieer nu. Na het sluiten is de link niet meer zichtbaar.','Copy now. The link cannot be displayed again after closing.');
   }
  }catch{output.textContent=t('Linkstatus onbekend. Controleer je verbinding en probeer opnieuw.','Link status unknown. Check your connection and try again.')}
  finally{area.inert=false;if(box.value){box.focus();box.select()}}
 }
 async function files(id){
  const panel=dialog.querySelector('.cr-attachments');
  if(!panel||!options.adapter?.files)return;
  try{
   const items=await options.adapter.files.list(id);
   panel.replaceChildren();
   for(const item of items){
    const row=document.createElement('div');row.className='cr-buttons';row.dataset.file=item.key;
    row.innerHTML=button('get-file',t('Downloaden','Download')+' · '+item.key.split('.').pop()+' · '+(item.date?new Date(item.date).toLocaleString(locale):item.key.slice(0,8)),id)+
     (admin?button('remove-file',t('Verwijderen','Delete'),id):'');
    panel.append(row);
   }
   if(!items.length)panel.textContent=t('Geen bestanden','No attachments');
  }catch{panel.textContent=t('Bestanden niet beschikbaar. Controleer je toegang.','Attachments unavailable. Check your access.')}
 }
 // Preserve native constraints, but keep the message next to the field after focus moves.
 function showFieldError(input,message){
  const label=input?.closest('label');
  if(!label||input.disabled||input.readOnly||!input.getClientRects().length)return false;
  let error=label.querySelector('.cr-field-error');
  if(!error){
   error=document.createElement('span');
   error.className='cr-field-error';
   error.id='cr-error-'+input.name;
   error.setAttribute('aria-live','polite');
   label.append(error);
   const previous=input.getAttribute('aria-describedby');
   input.setAttribute('aria-describedby',[previous,error.id].filter(Boolean).join(' '));
   const clear=()=>{
    input.removeAttribute('aria-invalid');
    if(previous)input.setAttribute('aria-describedby',previous);
    else input.removeAttribute('aria-describedby');
    error.remove();
    input.removeEventListener('change',clear);
    input.removeEventListener('input',clear);
   };
   input.addEventListener('input',clear);
   input.addEventListener('change',clear);
  }
  error.textContent=message;
  input.setAttribute('aria-invalid','true');
  input.focus({preventScroll:true});
  label.scrollIntoView({block:'center',behavior:'instant'});
  return true;
 }
 function bindEditorFeedback(form,kind,request){
  form.addEventListener('invalid',ev=>{
   const el=ev.target;
   if(!el.closest('label')||!el.getClientRects().length)return;
   ev.preventDefault();
   if(el!==form.querySelector(':invalid'))return;
   const name=request?t('Welk document heb je nodig?','Which document do you need?'):{
    contact:t('Vul een bedrijfsnaam of naam in.','Enter a company or person’s name.'),
    deal:t('Geef de kans een naam.','Give this deal a name.'),
    task:t('Vul in wat er moet gebeuren.','Describe what needs to be done.'),
    note:t('Schrijf eerst een notitie.','Write a note before saving.')
   }[kind];
   const message={
    name,email:t('Controleer het adres, bijvoorbeeld naam@bedrijf.nl.','Use an email address like name@company.com.'),
    amount:t('Vul een bedrag in van 0 tot 999.999.999 met maximaal twee decimalen.','Enter a value from 0 to 999,999,999 with up to two decimal places.')
   }[el.name];
   showFieldError(el,message||el.validationMessage);
  },true);
 }
 function editor(kind,r,request=false,related=null,recommend=false){
  request=request||!!r?.request_state;
  const contacts=records.filter(c=>c.kind==='contact'&&(live(c)||c.id===r?.contact_id||c.id===r?.company_id));
  if(kind!=='contact'&&!r?.linked&&!contacts.length){notify(t('Voeg eerst een contact toe.','Add a contact first.'));return}
  returnFocus=document.activeElement;
  const label=kind==='deal'?t('Naam van de kans','Deal name'):t('Naam','Name'),id=r?.id||'';
  let fields=kind==='contact'?'':pick('contact_id',singular.contact,r?.contact_id||related?.contact_id||selected,contacts.map(c=>[c.id,c.name]));
  fields+=kind==='note'?`<label>${singular.note}<textarea name="name" required maxlength="2000">${escape(r?.name)}</textarea></label>`:field('name',kind==='contact'?t('Bedrijf of naam','Company or name'):label,r?.name,'text',true);
  if(kind==='contact')fields+=field('person',t('Contactpersoon','Contact person'),r?.person)+field('email','Email',r?.email,'email')+field('phone',t('Telefoon','Phone'),r?.phone,'tel')+field('source',t('Bron','Source'),r?.source)+field('owner',t('Verantwoordelijke','Owner label'),r?.owner);
  if(kind==='contact')fields+=visibleFields().map(k=>field(k,escape(prefs()[k]),r?.extra?.[k])).join('');
  if(kind==='deal')fields+=field('amount',t('Waarde','Value')+' · '+prefs().currency,(r?.cents||0)/100,'number',true,'min="0" max="999999999" step=".01"')+pick('stage',t('Fase','Stage'),r?.stage||'new',stages.filter(s=>!r||flows.allowed(r.stage,s)).map(s=>[s,prefs()[s]]));
  if(!r?.linked&&['task','note'].includes(kind)&&(prefs().deal||r?.deal_id)){
   fields+='<div class="cr-link">'+dealChoices(r?.contact_id||related?.contact_id||selected||contacts[0].id,r?.deal_id||related?.id)+'</div>';
  }
  if(r?.linked){
   fields='<div class="suite-origin"><small>'+escape(r.source)+'</small><strong>'+escape(r.name)+'</strong></div>';
  }
  if(kind==='task'){
   fields+=pick('assignee_id',t('Toegewezen aan','Assigned to'),r?r.assignee_id||'':me||'',[['',assignee(null)],...team.map(m=>[m.id,m.label])])+(request?pick('request_state','Status',r?.request_state||'needed',Object.entries(requestStates)):pick('done',t('Status','Status'),r?.done?'yes':'no',[['no',t('Open','Open')],['yes',t('Klaar','Done')]]));
   fields+=field('due',t('Deadline','Due date'),r?.due,'date');
   if(daily&&!request&&!r?.linked&&!r?.automatic&&!r?.done&&!r?.archived)fields+=daily.cadence(r,pick,t);
  }
  if(kind==='contact'&&!records.some(x=>x.company_id===id&&id)){
   fields+=pick('company_id',t('Hoort bij bedrijf','Parent company'),r?.company_id||'',
    [['',t('Zelfstandig contact','Independent contact')],...contacts.filter(c=>c.id!==id&&!c.company_id).map(c=>[c.id,c.name])]);
  }
  if(kind==='deal'){
   if(r)fields+='<div class="cr-buttons">'+stages.filter(k=>flows.allowed(r.stage,k)&&path(r.stage,k).label).map(k=>button('choose-path',path(r.stage,k).label+' → '+prefs()[k],k)).join('')+'</div>';
   fields+='<p class="cr-guidance" aria-live="polite">'+escape(guidance(r,r?.stage||'new'))+'</p>';
   fields+=field('close_on',t('Verwachte of werkelijke sluitdatum','Expected or actual close date'),r?.close_on||'','date')+
    '<div class="cr-loss">'+field('lost_reason',t('Reden voor verlies','Loss reason'),r?.lost_reason||'')+'</div>';
   if((!options.private||options.connected)&&(prefs().task||r?.follow_on))fields+='<section class="cr-rule"><strong>'+t('Offerte opvolgen','Proposal follow-up')+'</strong>'+
    '<p aria-live="polite"></p>'+
    field('follow_on',t('Opvolgdatum','Follow-up date'),r?.follow_on||'','date')+'</section>';
   const linked=records.filter(x=>id&&x.deal_id===id&&!x.archived&&prefs()[x.kind]);
   if(linked.length)fields+='<section class="cr-related"><h4>'+t('Bij deze kans','On this deal')+'</h4>'+linked.map(x=>
    '<div><span>'+escape(x.name)+'</span><small>'+escape(x.kind==='task'?badge(x):singular.note)+'</small></div>').join('')+'</section>';
  }
  if(r?.automatic)fields+='<p>'+t('Deze taak volgt de offerte. Wijzig de datum bij de verkoopkans.','This task follows the proposal. Edit its date on the deal.')+'</p>';
  if(kind==='task'&&r?.due&&!r.done)fields+='<div class="cr-calendar">'+button('calendar',t('Agenda downloaden (.ics)','Download reminder (.ics)'),id)+'<small>'+t('Opgeslagen datum','Saved date')+' · '+day(r.due)+'. '+t('Importeer zelf in je agenda. Zonder klantgegevens. Wijzigingen worden niet gesynchroniseerd.','Import into your calendar. No customer details. Changes do not sync.')+'</small></div>';
  if(request)fields+='<section class="cr-files"><strong>'+t('Documentverzoek','Document request')+'</strong><p>'+
   t('Gebruik de naam voor het gewenste document. Sla op voordat je het verzoek downloadt. Deel het zelf via een afgesproken beveiligd kanaal en werk de status bij. Er wordt niets verstuurd.',
   'Name the document you need. Save before downloading the request. Share it through an agreed secure channel and update the status yourself. Nothing is sent.')+'</p>'+
   (id?button('request-copy',t('Verzoek downloaden','Download request'),id):'')+
   (demo?'<small>'+t('Bestanden zijn uitgeschakeld in de openbare demo.','File storage is disabled in this public demo.')+'</small>':id?
    '<p>'+t('Alle teamleden kunnen bestanden downloaden. Controleer bestanden voor het openen. Wijzigingen in bestanden worden direct uitgevoerd.','All workspace members can download files. Check files before opening them. File changes take effect immediately.')+'</p><div class="cr-attachments" aria-live="polite"></div>'+
    (!locked('task')&&!options.readOnly&&!r.done&&!r.archived?'<label>'+t('Bijlage','Attachment')+' · PDF, JPEG, PNG · 5 MiB<input name="attachment" type="file" accept="image/png,image/jpeg,application/pdf"></label>'+button('upload-file',t('Uploaden','Upload attachment'),id):''):'')+'</section>';
  if(request&&demo&&!window.FLOW_OFFLINE&&location.protocol!=='file:')fields+='<p><a target="_blank" rel="noopener noreferrer" href="'+(root.id==='crm-preview'?'/'+(nl?'nl':'en')+'/upload':'/upload.html')+'?lang='+(nl?'nl':'en')+'#demo">'+t('Bekijk de uploadpagina voor klanten','Preview the customer upload page')+' ↗</a></p>';
  if(request&&id&&options.admin&&options.adapter?.files?.link){
   const issue=options.adapter.files.linksEnabled&&!options.readOnly&&!r.archived&&!r.done&&r.request_state!=='received';
   fields+='<section class="cr-files cr-link-tools"><strong>'+t('Eenmalige uploadlink','Single-use upload link')+'</strong>'+
    (issue?'<p>'+t('Sla wijzigingen eerst op. Iedereen met de link ziet je bedrijfsnaam, de documentnaam en de deadline en kan één bestand insturen. De link vervalt na 48 uur of bij wijzigingen. Alleen de status op Opgevraagd zetten kan wel. Deel hem zelf met de juiste persoon.',
    'Save edits first. Anyone with the link can see your team name, document title and deadline and submit one file. It expires after 48 hours or when you edit this request. You can still mark it Requested without other edits. Share it privately yourself.')+'</p>'+button('issue-link',t('Nieuwe link maken','Create new link'),id):'')+
    button('revoke-link',t('Link intrekken','Revoke link'),id)+'<p role="status"></p><input hidden readonly autocomplete="off" aria-label="'+t('Privélink','Private link')+'"><button type="button" data-act="copy-link" hidden>'+t('Link kopiëren','Copy link')+'</button></section>';
  }
  if(kind==='deal'&&r&&admin&&boards().length>1&&!r.archived&&!['won','lost'].includes(r.stage)){
   fields+='<details class="cr-files"><summary>'+t('Naar ander verkoopproces','Transfer to another pipeline')+'</summary><p>'+
    t('Sla wijzigingen eerst op. De kans begint in de eerste fase. Lopende verkoopregels, openstaande e-mails en de offerteherinnering stoppen. Taken, documenten en notities blijven gekoppeld.',
    'Save edits first. The deal starts in the first stage. Pending deal journeys, queued emails and the proposal reminder stop. Linked tasks, requests and notes stay attached.')+'</p>'+
    pick('transfer_destination',t('Bestemming','Destination pipeline'),'',boards().filter(([key])=>key!==board))+
    button('transfer',t('Kans verplaatsen','Transfer deal'),id)+'</details>';
  }
  if(demo&&kind==='contact')fields+=field('demoBudget',t('Verlengingsbudget','Renewal budget'),r?.demoBudget||'','number',false,'step="any"');
  if(demo&&kind==='contact')fields+=field('demoDeposit',t('Aanbetaling','Deposit'),r?.demoDeposit||'','number',false,'step="any"');
  if(id&&!r.archived&&options.openProfile)fields+=button('profile',t('Recordindeling en extra velden','Record layout and custom fields'),id);
  const createLabel={task:request?t('Verzoek maken','Create request'):t('Taak maken','Create task'),deal:t('Kans maken','Create deal'),note:t('Notitie toevoegen','Add note'),contact:t('Contact maken','Create contact')};
  const saveLabel=r?t('Wijzigingen opslaan','Save changes'):createLabel[kind]||t('Opslaan','Save');
  dialog.innerHTML=`<form class="cr-edit"  data-kind-name="${kind}" data-id="${escape(id)}"><h3 id="cr-edit-title">${request?t('Document opvragen','Request document'):singular[kind]}</h3>${demo?'<p class="cr-demo-hint">'+t('Gebruik alleen fictieve gegevens.','Use fictional details only.')+'</p>':''}${fields}<p role="alert"></p><div class="cr-buttons">${r&&!r.automatic&&!r.linked?button('archive',r.archived?t('Herstel','Restore'):t('Archiveer','Archive'),id):''}${button('cancel',t('Annuleren','Cancel'))}<button class="cr-primary">${saveLabel}</button></div></form>`;
  const editForm=dialog.querySelector('.cr-edit');
  if(kind==='deal'&&editForm.elements.follow_on){
   const rule=editForm.querySelector('.cr-rule p');
   const reflect=()=>{
    const active=editForm.elements.stage.value==='proposal',due=editForm.elements.follow_on.value;
    const proposal=prefs().proposal;
    rule.textContent=active&&due?t('Eén opvolgtaak op ','One follow-up task due ')+day(due)+t('. Geen e-mail.','. No email will be sent.'):
     r?.stage==='proposal'&&r.follow_on?t('Bij opslaan wordt de automatische taak gearchiveerd.','Saving will archive the automatic task.'):
     active?t('Kies een datum voor één opvolgtaak. Er wordt geen e-mail verstuurd.','Choose a date to schedule one task. No email will be sent.'):
     t('Plan nu een datum. De taak wordt actief in de fase ','Set a date now. The task becomes active in ')+proposal+'.';
   };
   reflect();
   editForm.elements.follow_on.addEventListener('input',reflect);
   editForm.elements.stage.addEventListener('change',()=>queueMicrotask(reflect));
  }
  if(r?.linked){
   editForm.elements.due.required=true;
   editForm.elements.due.min=r.due<date(0)?r.due:date(0);
   editForm.elements.due.max=date(90);
   editForm.elements.assignee_id.querySelector('option[value=""]').remove();
   editForm.querySelector('p').textContent=t('Wijzigingen worden ook in Intelligence opgeslagen.','Changes also update Intelligence.');
  }
  const heading=editForm.querySelector('h3');
  if(r?.linked){
   editForm.querySelector('.suite-origin').after(editForm.elements.due.closest('label'));
  }else if(kind==='task'){
   const name=editForm.elements.namedItem('name');
   name.placeholder=request?t('Bijv. getekende offerte','e.g. Signed proposal'):t('Bijv. offerte bespreken','e.g. Discuss the proposal');
   editForm.querySelector('label').before(name.closest('label'));
   // Keep the deadline shortcuts close to the task name on small screens.
   name.closest('label').after(editForm.elements.namedItem('due').closest('label'));
  }
  const intent=dialog.ownerDocument.createElement('span');
  intent.className='cr-intent';
  intent.textContent='Flowtus CRM';
  if(!request)heading.textContent=r?(nl?singular[kind]+' bewerken':'Edit '+singular[kind].toLowerCase()):createLabel[kind]||singular[kind];
  heading.prepend(intent);
  if(related)editForm.dataset.returnBoard=related.id;
  if(recommend&&daily&&related&&!r&&kind==='task'){
   const suggested=related.follow_on||related.close_on;
   editForm.elements.name.value=(t('Opvolgen · ','Follow up · ')+related.name).slice(0,160);
   editForm.elements.due.value=suggested&&suggested>date(0)?suggested:date(0);
   const reason=document.createElement('p');
   reason.className='fd-suggestion';
   reason.textContent=t('Voorstel voor een kans zonder open taak. Pas aan en sla op. Er wordt niets verstuurd.',
    'This deal has no open task. Review the suggested date and owner before saving. No message will be sent.');
   editForm.elements.name.closest('label').before(reason);
  }
  const dueField=editForm.querySelector('input[name=due]');
  if(dueField&&!r?.automatic&&!r?.archived&&!options.readOnly&&!locked('task')){
   const choices=[[0,t('Vandaag','Today')],[1,t('Morgen','Tomorrow')],[7,t('Over een week','In a week')]];
   const buttons=choices.map(([days,label])=>button('due-preset',label,String(days))).join('');
   dueField.closest('label').insertAdjacentHTML('afterend','<div class="cr-presets" role="group" aria-label="'+t('Deadline kiezen','Choose due date')+'">'+buttons+'</div>');
   const reflect=()=>editForm.querySelectorAll('[data-act=due-preset]').forEach(b=>b.setAttribute('aria-pressed',String(dueField.value===date(Number(b.dataset.id)))));
   dueField.addEventListener('input',reflect);reflect();
  }
  editForm.lastElementChild.classList.add('cr-edit-actions');
  const close=button('cancel',t('Sluiten','Close'),'','cr-edit-close');
  editForm.querySelector('h3').insertAdjacentHTML('afterend',close);
  const closeButton=editForm.querySelector('.cr-edit-close');
  closeButton.setAttribute('aria-label',t('Editor sluiten','Close editor'));
  closeButton.textContent='×';
  const profileButton=dialog.querySelector('[data-act=profile]');
  if(profileButton)dialog.querySelector('form').addEventListener('input',()=>{
   profileButton.disabled=true;profileButton.textContent=t('Sla eerst je wijzigingen op','Save changes before opening custom fields');
  });
  if(request&&id){
   const issue=dialog.querySelector('[data-act=issue-link]');
   if(issue)dialog.querySelector('form').addEventListener('input',ev=>{
    if(ev.target.name!=='attachment'){
     issue.disabled=true;
     dialog.querySelector('.cr-link-tools [role=status]').textContent=t('Sla de wijzigingen eerst op en open het verzoek opnieuw.','Save changes and reopen this request first.');
    }
   });
   dialog.querySelectorAll('[name=contact_id],[name=deal_id]').forEach(el=>el.disabled=true);
   void files(id);void manageLink(id,"status");
  }
  if(kind==='note'&&r?.name.startsWith('[draft] ')){
   const box=dialog.querySelector('textarea');
   box.closest('label').insertAdjacentHTML('afterend','<p>'+t('Controleer ontvanger, tekst en toestemming. Vul de namen in en sla de notitie op om je concept te bewaren. Downloaden maakt alleen een tekstbestand.','Check the recipient, wording and permission. Fill in names and save the note to keep edits. Download creates a local text file only.')+'</p><div class="cr-buttons">'+
    button('merge',t('Namen invullen','Fill in names'))+button('draft-file',t('Download concept','Download draft'))+'</div>');
   if(options.readOnly||locked('note'))dialog.querySelector('[data-act=merge]').disabled=true;
  }
  if(kind==='deal')dialog.querySelector('.cr-loss').hidden=r?.stage!=='lost';
  if(r?.automatic)dialog.querySelectorAll('[name=contact_id],[name=deal_id],[name=due]').forEach(el=>el.disabled=true);
  if(kind==='deal'&&records.some(x=>x.deal_id===id&&id))dialog.querySelector('[name=contact_id]').disabled=true;
  if(kind==='contact'&&!admin)for(const key of limits.find(x=>x.id===me)?.fields||[]){
   const input=dialog.querySelector('input[name="'+key+'"]');
   if(input){input.readOnly=true;input.parentElement.append(document.createTextNode(t('Alleen lezen','Read only')))}
  }
  if(window.flowReference&&!request&&!r?.linked&&!r?.automatic){
   window.flowReference.editor(editForm,t,kind,!r&&!related&&!selected);
  }
  if(!editForm.classList.contains('ref-editor')){
   const head=document.createElement('div');
   head.className='cr-edit-head';
   heading.before(head);
   head.append(heading,closeButton);
   if(demo&&!r?.linked){
    intent.append(document.createTextNode(t(' · Alleen testdata',' · Test data only')));
    editForm.querySelector('.cr-demo-hint').remove();
   }
   const archiveButton=editForm.querySelector('.cr-edit-actions [data-act=archive]');
   if(archiveButton){
    const footer=archiveButton.parentElement;
    archiveButton.classList.add('cr-archive-record');
    const icon=r.archived?'M4 10V4m0 6h6M4 10a8 8 0 1 1 2 8':'M3 4h18v5H3zM5 9v11h14V9M10 13h4';
    archiveButton.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icon+'"/></svg>');
    footer.before(archiveButton);
   }
   if(kind==='deal'){
    const name=editForm.elements.namedItem('name');
    name.placeholder=t('Bijv. nieuwe webshop','e.g. Online shop redesign');
    editForm.querySelector('label').before(name.closest('label'));
   }
  }
  if(daily&&!request&&!r?.linked&&!r?.automatic){
   const keep=['name','person','email','phone','source','owner','amount','due','close_on','follow_on','stage','assignee_id','contact_id','deal_id'];
   window.flowDraft?.(editForm,['crm',board,kind,id,r?.revision,selected,related?.id],keep.map(n=>editForm.elements.namedItem(n)));
  }
  bindEditorFeedback(editForm,kind,request);
  lockEdits();if(!dialog.open)dialog.showModal();
  dialog.querySelector('.cr-edit :is(input,textarea,select):not(:disabled)')?.focus({preventScroll:true});
  dialog.scrollTop=0;
 }
 function resetView(){agendaOrigin=null;tables.reset();selected='';search='';filter='all';archive=false}
 function simulateRule(deal){
  const task=records.find(x=>x.automatic&&x.deal_id===deal.id);
  if(deal.archived||deal.stage!=='proposal'||!deal.follow_on){if(task)task.archived=true;return}
  if(task){task.archived=false;task.due=deal.follow_on;return}
  records.unshift({id:crypto.randomUUID(),kind:'task',name:t('Offerte opvolgen','Proposal follow-up'),automatic:true,
   deal_id:deal.id,contact_id:deal.contact_id,assignee_id:me,due:deal.follow_on,done:false,archived:false,revision:1});
 }
 // A failed save can mean a network error or a competing revision. A separate
 // read must never update the draft's base revision or resubmit it.
 async function compareSaved(form){
  const before=byId(form.dataset.id),panel=form.querySelector('.cr-compare');
  if(!before||!panel||!options.adapter?.readRecord)return;
  busy=true;panel.setAttribute('aria-busy','true');
  panel.querySelector('button').disabled=true;
  const output=panel.querySelector('[role=status]');
  output.textContent=t('Controleren…','Checking…');
  try{
   const fresh=await options.adapter.readRecord(before.id);
   if(disposed||!form.isConnected||!dialog.open)return;
   if(fresh.id!==before.id||fresh.kind!==before.kind||fresh.archived||boardOf(fresh)!==boardOf(before))throw Error();
   if(fresh.revision===before.revision){
    output.textContent=t('De opgeslagen versie is ongewijzigd. Controleer je invoer en probeer opnieuw.','The saved version is unchanged. Check your entries and try again.');return
   }
   const rows=[];
   for(const input of form.querySelectorAll('label :is(input,textarea,select)[name]')){
    const name=input.name;
    if(input.disabled||input.readOnly||input.type==='file'||input.closest('[hidden]'))continue;
    const value=r=>name==='amount'?r.cents/100:name==='done'?(r.done?'yes':'no'):
     slots.includes(name)?r.extra?.[name]??'':r[name]??'';
    const current=value(fresh);
    if(current===value(before)||typeof current==='object')continue;
    const show=v=>input.options?Array.from(input.options).find(o=>o.value===String(v))?.textContent||'—':String(v)||'—';
    const label=input.closest('label').firstChild.textContent.trim();
    rows.push({input,show,markup:`<div><strong>${escape(label)}</strong>
     <span><small>${t('Nu opgeslagen','Currently saved')}</small>${escape(show(current))}</span>
     <span><small>${t('Jouw concept','Your draft')}</small><span class="cr-draft-value"></span></span></div>`});
   }
   form.dataset.stale='true';
   form.querySelector('[role=alert]').textContent='';
   form.querySelectorAll('.cr-primary,[data-act=archive]').forEach(x=>x.disabled=true);
   output.innerHTML=`<strong>${t('Er is een nieuwere versie.','A newer version is saved.')}</strong>
    <p>${t('Je concept staat hierboven. Kopieer wat je wilt behouden voordat je vernieuwt.','Your draft is above. Copy anything you want to keep before refreshing.')}</p>`+
    rows.map(row=>row.markup).join('');
   output.querySelectorAll('.cr-draft-value').forEach((value,i)=>{
    const {input,show}=rows[i];
    const reflect=()=>{value.textContent=show(input.value)};
    reflect();input.addEventListener('input',reflect);
   });
   panel.querySelector('button').remove();
   panel.insertAdjacentHTML('beforeend',button('refresh-draft',t('Concept wissen en vernieuwen','Discard draft and refresh')));
   panel.querySelector('button').focus();
   panel.scrollIntoView({block:'nearest'});
  }catch{
   output.textContent=t('Controle niet gelukt. Je concept staat er nog.','Could not check the saved version. Your draft is still here.');
  }finally{
   busy=false;panel.removeAttribute('aria-busy');panel.querySelector('button').disabled=false
  }
 }
 async function save(change){
  if(busy||options.readOnly||locked(change.kind))return;
  busy=true;root.setAttribute('aria-busy','true');
  const form=dialog.open?dialog.querySelector('form'):frame.querySelector('.fd-cell-edit')||frame.querySelector('form');
  const controls=[...(form?.querySelectorAll('input:enabled,select:enabled,textarea:enabled,button:enabled')||[])];
  controls.forEach(el=>el.disabled=true);
  try{
   const next=change.linked?await options.saveLinked(change):demo?{...change,updated_at:new Date().toISOString(),id:change.id||crypto.randomUUID(),revision:(change.revision||0)+1}:await options.adapter.save(change);
   if(disposed)return;
   form?.forgetDraft?.();
   const previous=records.find(x=>x.id===next.id);
   if(next.kind==='settings'){
    if(demo&&boardOf(next)===board){versions.unshift({board,revision:config?.revision||0,graph:structuredClone(graph())});versions=versions.filter((v,i,arr)=>arr.slice(0,i).filter(x=>x.board===v.board).length<20)}
    configs=[...configs.filter(c=>boardOf(c)!==boardOf(next)),next];
    if(board!==boardOf(next)){board=boardOf(next);flows.switchBoard();resetView();view='deal'}
    config=next;
   }
   else{
    const index=records.findIndex(x=>x.id===next.id);
    if(index<0)records.unshift(next);else records[index]=next;
    if(next.archived&&next.id===selected)selected='';
    if(!change.id&&!selected&&view!=='today'&&!form?.dataset.returnBoard){search='';filter='all';archive=false;view=change.kind}
   }
   const label=singular[next.kind];
   const outcome=next.archived?t('gearchiveerd','archived'):previous?.archived?t('hersteld','restored'):
    !previous?t('aangemaakt','created'):t('opgeslagen','saved');
   let message=next.next_due?t('Volgende taak gepland op ','Next task scheduled for ')+day(next.next_due):
    label?label+' '+outcome+'.':t('Opgeslagen.','Saved.');
   if(next.kind!=='settings'){
    if(next.linked)message=t('Opgeslagen in CRM en Intelligence.','Saved in CRM and Intelligence.');
    else if(demo){
     if(next.kind==='deal'){
      const updates={};effects(path(previous?.stage,next.stage),next,records,updates);
      const contact=byId(next.contact_id);
      for(const [k,v] of Object.entries(updates)){
       if(slots.includes(k))contact.extra={...contact.extra,[k]:v};else contact[k]=v;
      }
      simulateRule(next);
     }
     flows.event(next,previous);
    }
    else try{await reload();if(admin&&options.adapter.flows)await refreshFlows()}
    catch{message=t('Opgeslagen. Vernieuw om de workflows te controleren.','Saved. Refresh to verify workflow results.')}
   }
   if(disposed)return;
   if(dialog.open){dialog.close();dialog.replaceChildren()}
   draw();
   const changed=Array.from(frame.querySelectorAll('[data-act=edit]')).find(el=>el.dataset.id===next.id&&el.getClientRects().length);
   const ticket=changed?.closest('.cr-deal-card');
   if(ticket){
    const receipt=document.createElement('span');
    receipt.className='ft-receipt';
    receipt.setAttribute('role','status');
    ticket.append(receipt);
    receipt.textContent=message;
   }else notify(message);
   const card=form?.dataset.returnBoard&&Array.from(frame.querySelectorAll('.cr-ticket')).find(c=>c.dataset.id===form.dataset.returnBoard);
   const saved=selected&&Array.from(frame.querySelectorAll('.cr-contact-layout [data-act=edit]')).find(el=>el.dataset.id===next.id);
   const completed=selected&&next.kind==='task'&&next.done&&!previous?.done;
   const follow=completed&&(frame.querySelector('.cr-upcoming [data-act=edit]')||
    Array.from(frame.querySelectorAll('.cr-uncovered [data-act=plan-task]')).find(el=>el.dataset.id===next.deal_id));
   (follow||saved||card||changed||frame.querySelector('h3'))?.focus({preventScroll:!saved&&!follow});
   if(ticket)ticket.scrollIntoView({block:'nearest',inline:'nearest'});
   return true;
  }catch{
   const message=t('Opslaan mislukt. Controleer je verbinding en toegang. Bij een gelijktijdige wijziging moet je eerst vernieuwen.','Save failed. Check access and connection. If another person changed this record, refresh before editing again.');
   if(dialog.open){
    dialog.querySelector('[role=alert]').textContent=message;
    if(form?.matches('.cr-edit')&&change.id&&options.adapter?.readRecord&&!form.querySelector('.cr-compare')){
     form.querySelector('.cr-edit-actions').insertAdjacentHTML('beforebegin',
      '<div class="cr-compare"><div role="status"></div>'+button('check-saved',t('Opgeslagen versie controleren','Check saved version'))+'</div>');
     form.querySelector('.cr-compare button').focus();
    }
   }else notify(message);
  }finally{controls.forEach(el=>el.disabled=false);busy=false;root.removeAttribute('aria-busy')}
 }
 let pending=[],importReceipt=null;
 function importer(){
  if(locked('contact')||options.readOnly)return;
  returnFocus=document.activeElement;pending=[];
  dialog.innerHTML=`<form class="cr-import">
   <div class="cr-import-top"><h3 id="cr-edit-title" tabindex="-1">${t('Contacten importeren','Import contacts')}</h3>
   <small>${t('Stap 1 van 2','Step 1 of 2')}</small></div>
   <fieldset class="cr-import-source">
    <p>${daily?t('Kies een CSV of Excel-bestand met één werkblad zonder formules, of plak cellen. Maximaal 200 contacten. Gebruik tekst voor telefoonnummers.','Choose CSV or one Excel sheet with values only, or paste cells. Up to 200 contacts. Store phone numbers as text.'):t('Kies een CSV-bestand of plak cellen uit je spreadsheet, inclusief kolomnamen. Maximaal 200 contacten.','Choose a CSV or paste cells from your spreadsheet, including the column headings. Up to 200 contacts.')}${demo?t(' Gebruik alleen fictieve gegevens.',' Use fictional details only.'):''}</p>
    <div class="cr-file-row"><label>${daily?'CSV / Excel (.xlsx)':t('CSV-bestand','CSV file')}<input type="file" accept=".csv,text/csv${daily?',.xlsx':''}"  name="upload"></label>
     ${button('csv-template',t('Sjabloon downloaden','Download template'))}</div>
    <label>CSV<textarea name="csv" required maxlength="250000" spellcheck="false" placeholder="name,person,email,phone,owner,source"></textarea></label>
    ${button('map',t('Kolommen koppelen','Map columns'))}
    <div class="cr-map cr-fields"></div>
   </fieldset>
   <div class="cr-review" hidden></div>
   <p role="alert"></p>
   <div class="cr-buttons cr-import-actions">${button('cancel',t('Annuleren','Cancel'))}
    <button class="cr-primary">${t('Controleer','Review')}</button></div></form>`;
  dialog.showModal();
 }
 function mapColumns(f){
  const alert=f.querySelector('[role=alert]');
  try{
   const text=f.elements.csv.value,names=parseContacts(text,records,nl,'headers');
   const choices=[['',t('Overslaan','Ignore')],['name',t('Bedrijf of naam','Company or name')],['person',t('Contactpersoon','Contact person')],
    ['email','Email'],['phone',t('Telefoon','Phone')],['owner',t('Eigenaar','Owner')],['source',t('Bron','Source')]];
   const suggested=parseContacts(text,records,nl,'suggest');
   f.querySelector('.cr-map').innerHTML=names.map((name,i)=>pick('column'+i,(i+1)+' · '+escape(name),suggested[i],choices)).join('');
   alert.textContent='';
   return suggested;
  }catch(error){alert.textContent=error.message}
 }
 function reviewCount(f){
  const count=f.querySelectorAll('[name=include]:checked').length;
  f.querySelector('.cr-primary').textContent=t('Importeer ','Import ')+count;
  f.querySelector('.cr-primary').disabled=count===0;
  f.querySelector('.cr-count').textContent=count+t(' geselecteerd · ',' selected · ')+(pending.length-count)+t(' overgeslagen',' skipped');
 }
 function importSource(f){
  pending=[];
  f.querySelector('fieldset').disabled=false;
  f.querySelector('fieldset').hidden=false;
  f.querySelector('.cr-review').hidden=true;
  f.querySelector('.cr-review').replaceChildren();
  f.querySelector('.cr-import-top small').textContent=t('Stap 1 van 2','Step 1 of 2');
  f.querySelector('[role=alert]').textContent='';
  const submit=f.querySelector('.cr-primary');
  submit.disabled=false;submit.textContent=t('Controleer','Review');
  f.elements.csv.focus();dialog.scrollTop=0;
 }
 function reviewContacts(f){
  const alert=f.querySelector('[role=alert]'),text=f.elements.csv.value;
  let mapping=Array.from(f.querySelectorAll('.cr-map select'),el=>el.value);
  if(!mapping.length){
   mapping=mapColumns(f);
   if(!mapping)return;
   if(mapping.includes('')||!mapping.includes('name')){
    alert.textContent=t('Controleer de kolommen. Koppel één kolom aan Bedrijf of naam.','Check the suggested columns. Map one column to Company or name.');
    f.querySelector('.cr-map select')?.focus();return;
   }
  }
  let rows;
  try{rows=parseContacts(text,records,nl,mapping,true)}
  catch(error){alert.textContent=error.message;return}
  if(rows.every(x=>x.issue)){
   alert.textContent=rows.map(x=>t('Regel ','Record ')+x.number+' · '+x.issue).join('\n');
   return;
  }
  pending=rows;
  if(options.private)f.dataset.requestId=crypto.randomUUID().replaceAll('-','');
  f.querySelector('fieldset').disabled=true;
  f.querySelector('fieldset').hidden=true;
  f.querySelector('.cr-import-top small').textContent=t('Stap 2 van 2','Step 2 of 2');
  const review=f.querySelector('.cr-review');
  const phones=new Set(records.filter(r=>r.kind==='contact'&&r.phone).map(r=>r.phone.replace(/\D/g,'')));
  const list=rows.map(({contact:r,number,issue},i)=>{
   const phone=(r.phone||'').replace(/\D/g,''),match=phone&&phones.has(phone);
   if(phone&&!issue)phones.add(phone);
   const detail=[r.person,r.email,r.phone,r.owner,r.source].filter(Boolean).join(' · ');
   const warning=issue||(match?t('Mogelijk hetzelfde nummer. Controleer dit contact.','Possible phone match. Review this contact.'):'');
   return `<label class="${issue?'cr-invalid':''}"><input type="checkbox" ${issue?'disabled':'name="include" checked'} value="${i}">
    <span><strong>${escape(r.name||t('Zonder naam','Unnamed'))}</strong><small>${escape(detail)}</small>
    ${warning?'<small class="cr-issue">'+escape(warning)+'</small>':''}</span><small>#${number}</small></label>`;
  });
  review.innerHTML=`<div class="cr-review-head"><strong class="cr-count" role="status"></strong>
   ${button('csv-back',t('Gegevens aanpassen','Edit data'))}</div>
   <p>${t('Alleen aangevinkte contacten worden toegevoegd. Bestaande contacten blijven ongewijzigd.','Only checked contacts will be added. Existing contacts stay unchanged.')}</p>
   <div class="cr-inspect">${list.join('')}</div>`;
  review.hidden=false;reviewCount(f);f.querySelector('h3').focus();dialog.scrollTop=0;
 }
 async function importBatch(f){
  const alert=f.querySelector('[role=alert]');alert.textContent='';
  if(f.dataset.reading)return;
  if(!pending.length)return reviewContacts(f);
  const chosen=Array.from(f.querySelectorAll('[name=include]:checked'),el=>pending[Number(el.value)].contact);
  if(!chosen.length)return;
  if(options.private&&new Blob([JSON.stringify(chosen)]).size>149800){
   alert.textContent=t('Selecteer minder contacten en probeer opnieuw.','Selection is too large. Select fewer contacts and try again.');return;
  }
  const submit=f.querySelector('.cr-primary');
  const controls=[...f.querySelectorAll('button:enabled,input:enabled')];
  let uncertain=false;
  controls.forEach(el=>el.disabled=true);busy=true;
  submit.textContent=t('Importeren…','Importing…');
  try{
   const added=demo?chosen.map(r=>({...r,id:crypto.randomUUID(),revision:1})):await (options.private?options.adapter.importContacts(chosen,f.dataset.requestId):options.adapter.importContacts(chosen));
   if(disposed)return;
   records.unshift(...added);
   let warning='';
   if(demo)added.forEach(r=>flows.event(r,null));
   else try{await reload();if(admin&&options.adapter.flows)await refreshFlows()}catch{warning=t(' · Vernieuw om te controleren',' · Refresh to verify changes')}
   if(options.private)importReceipt={ids:added.map(r=>r.id),skipped:pending.length-added.length};
   pending=[];resetView();view='contact';dialog.close();dialog.replaceChildren();draw();
   if(!options.private||warning)notify(t('Geïmporteerd','Imported')+' · '+added.length+warning);
   frame.querySelector('.cr-receipt h4')?.focus();
  }catch(error){
   if(error.status===409&&options.connected){
    try{
     await reload();importSource(f);reviewContacts(f);
     alert.textContent=t('De contacten zijn gewijzigd. Controleer je selectie opnieuw.','Contacts changed. Review your selection again.')+' '+alert.textContent;
     return;
    }catch{ /* Keep the original data if the refresh fails. */ }
   }
   if(options.private&&(!error.status||error.status>=500)){
    uncertain=true;
    alert.textContent=t('Geen bevestiging ontvangen. Probeer dezelfde selectie opnieuw.','No confirmation received. Retry this same selection safely.');return;
   }
   alert.textContent=t('Controleer je toegang en de contacten voor je opnieuw importeert.','Check access and saved contacts before retrying.');
  }finally{
   busy=false;
   for(const el of controls){
    // A retry after a lost response must resend the same rows and key.
    el.disabled=uncertain&&(el.tagName==='INPUT'||el.dataset.act==='csv-back');
   }
   if(f.isConnected&&pending.length)reviewCount(f);
  }
 }
 function firstContacts(){
  const intro=t('Je klanten op één plek','Your customers in one place');
  const help=t('Voeg één contact toe of begin met je spreadsheet. Daarna kun je meteen een eerste opvolgtaak inplannen.',
   'Add one contact or bring in a spreadsheet. Then schedule your first follow-up.');
  return `<section class="cr-first">
   <div><small>${t('Relaties','Contacts')}</small><h3 tabindex="-1">${intro}</h3><p>${help}</p>
   <div class="cr-buttons">${button('add',t('Contact toevoegen','Add contact'),'contact','cr-primary')}
   ${button('import',daily?t('CSV of Excel importeren','Import CSV or Excel'):t('CSV importeren','Import CSV'))}</div></div>
   <svg viewBox="0 0 240 184" aria-hidden="true" fill="none" stroke="currentColor">
    <g transform="rotate(-12 105 85)" opacity=".55"><rect x="20" y="24" width="168" height="106" rx="19"/>
     <path d="M37 50h62M37 65h88M37 80h37"/></g>
    <g transform="rotate(6 130 102)"><rect x="47" y="46" width="168" height="106" rx="19" fill="#253478"/>
     <circle cx="87" cy="93" r="13" fill="#dbe4ff"/><path d="M64 127a23 23 0 0 1 46 0" fill="#dbe4ff"/>
     <path d="M128 87h58M128 101h40M128 115h50" stroke-width="4" stroke-linecap="round"/></g>
    <rect x="177" y="118" width="44" height="44" rx="13" fill="#f3f6ff"/>
    <path d="m189 140 7 7 13-15" stroke="#283ca5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
   </svg></section>`;
 }
 function imported(){
  if(!importReceipt||view!=='contact'||archive)return '';
  const contacts=importReceipt.ids.map(byId).filter(r=>r&&live(r));
  if(!contacts.length)return '';
  const follow=prefs().task&&!locked('task')&&!options.readOnly;
  return `<section class="cr-receipt">
   <div><h4 tabindex="-1">${t('Geïmporteerd','Imported')} · ${importReceipt.ids.length}${importReceipt.skipped?' · '+importReceipt.skipped+t(' overgeslagen',' skipped'):''}</h4>
   ${pick('importedContact',t('Kies een contact','Choose a contact'),contacts[0].id,contacts.map(r=>[r.id,[r.name,r.email||r.phone].filter(Boolean).join(' · ')]))}</div>
   <div class="cr-buttons">${button('import-next',follow?t('Opvolging plannen','Plan follow-up'):t('Contact openen','Open contact'),follow?'task':'contact','cr-primary')}
   ${button('import-dismiss',t('Klaar','Done'))}</div></section>`;
 }
 function submit(ev){
  ev.preventDefault();if(busy)return;const f=ev.target;if(f.classList.contains('wf-search'))return workflow('search');if(f.classList.contains('cr-register'))return registerAction(f.dataset.op,f.dataset.id||'');if(f.classList.contains('cr-table-form'))return tableAction('apply');if(options.readOnly)return;if(f.classList.contains('cr-limits'))return saveLimits(f);if(f.classList.contains('wf-form'))return workflow('save');if(f.classList.contains('cr-import'))return importBatch(f);const data=Object.fromEntries(new FormData(f));
  if(daily&&f.matches('.fd-cell-edit'))return saveCell(f);
  if(daily&&f.matches('.fd-schedule')){
   const r=byId(f.dataset.id);
   if(!r||!live(r)||r.done||locked('task'))return;
   const alert=f.querySelector('[role=alert]');
   if(data.repeat&&data.repeat!=='off'&&!data.due){
    alert.textContent=t('Kies een deadline om te herhalen.','Choose a due date to repeat.');f.elements.due.focus();return
   }
   alert.textContent='';
   return save({...r,...data,due:data.due||null,assignee_id:data.assignee_id||null}).then(ok=>{
    if(!ok&&f.isConnected)alert.textContent=t('Niet opgeslagen. Vernieuw om de laatste versie te zien.','Not saved. Refresh to see the latest version.');
   });
  }
  if(f.classList.contains('cr-board-create')&&admin){
   const name=data.pipelineName.trim();
   if(!name||name.length>80||boards().some(([,v])=>v.toLowerCase()===name.toLowerCase())){
    f.querySelector('[role=alert]').textContent=t('Kies een unieke naam.','Choose a distinct name.');return;
   }
   return save({kind:'settings',pipeline_id:'p'+crypto.randomUUID().replaceAll('-',''),settings:{...defaults,currency:prefs().currency,pipelineName:name}});
  }
  if(f.classList.contains('cr-share')){
   if(!admin||!data.label.trim()||savedViews().length>=12)return;
   return save({...config,kind:'settings',settings:{...prefs(),views:[...savedViews(),{label:data.label.trim(),view,search,filter}]}});
  }
  if(f.classList.contains('cr-settings')){
   const settings={...prefs()};
   settings.pipelineName=data.pipelineName.trim();
   if(!settings.pipelineName||settings.pipelineName.length>80||boards().some(([id,v])=>id!==board&&v.toLowerCase()===settings.pipelineName.toLowerCase()))return notify(t('Kies een unieke naam van maximaal 80 tekens.','Use a distinct pipeline name of up to 80 characters.'));
   for(const s of [...stages,...slots])if(s in data)settings[s]=data[s].trim();
   for(const k of ['deal','task','note','report'])settings[k]=data[k]==='on';
   if(board==='main')settings.memberLocks=['contact','deal','task','note'].filter(k=>data['lock-'+k]==='on');
   settings.delay=data.delay;
   if(data.currency)settings.currency=data.currency;
   return save({...config,kind:'settings',settings});
  }
  if(f.dataset.stale)return;
  delete data.transfer_destination;
  const old=byId(f.dataset.id),kind=f.dataset.kindName;
  const fail=(text,key)=>{
   const alert=f.querySelector(':scope > [role=alert]');
   alert.textContent='';
   if(key&&showFieldError(f.elements.namedItem(key),text))return;
   alert.textContent=text;alert.scrollIntoView({block:'center',behavior:'instant'});
  };
  delete data.attachment;
  for(const key in data)data[key]=data[key].trim();
  if(old?.linked)data.name=old.name;
  if(!data.name)return fail(t('Vul een naam of tekst in.','Enter a name or some text.'),'name');
  if(kind==='contact'&&data.email&&records.some(r=>r.kind==='contact'&&r.id!==old?.id&&r.email?.toLowerCase()===data.email.toLowerCase()))return fail(t('Dit e-mailadres bestaat al. Controleer ook het archief.','This email already exists. Check archived contacts too.'),'email');
  if(kind==='contact'){
   data.extra={...old?.extra};
   for(const k of visibleFields()){data.extra[k]=data[k];delete data[k]}
  }
  if('company_id' in data)data.company_id=data.company_id||null;
  if('deal_id' in data)data.deal_id=data.deal_id||null;
  if(kind==='deal'){
   data.pipeline_id=board;data.close_on=data.close_on||null;
   data.lost_reason=data.stage==='lost'?data.lost_reason||null:null;
   if('follow_on' in data)data.follow_on=data.follow_on||null;
   data.cents=Math.round(Number(data.amount)*100);delete data.amount;
   const rule=path(old?.stage,data.stage);
   if(!passes(rule,data))return fail(t('Vereist voor deze stap · ','Required for this move · ')+requirements(rule).join(', '));
  }
  if(data.repeat&&data.repeat!=='off'&&!data.due)return fail(t('Kies een deadline om te herhalen.','Choose a due date to repeat.'),'due');
  if(!old&&data.repeat&&data.repeat!=='off'&&data.done==='yes')return fail(t('Begin met een open taak.','Start with an open task.'),'done');
  if(kind==='task'){data.assignee_id=data.assignee_id||null;data.done=data.request_state?['approved','cancelled'].includes(data.request_state):data.done==='yes';if(!old?.automatic)data.due=data.due||null}
  save({...old,...data,kind,archived:old?.archived||false});
 }
 function click(ev){
  const b=ev.target.closest('button[data-act]');if(!b||busy)return;
  const {act,id}=b.dataset,r=byId(id);notify('');
  const cell=frame.querySelector('.fd-cell-edit');
  if(cell){
   if(cell.dataset.modified&&!confirm(t('Niet-opgeslagen wijzigingen wissen?','Discard unsaved changes?')))return;
   cell.querySelector('[type=button]').click();
  }
  if(act==='cell'&&r)return editCell(b,r);
  const panel=frame.querySelector('.fd-schedule');
  if(panel){
   const trigger=panel.closest('.fd-row').querySelector('[data-act=day-edit]');
   if(panel.dataset.modified&&!confirm(t('Niet-opgeslagen wijzigingen wissen?','Discard unsaved changes?')))return;
   panel.remove();trigger.setAttribute('aria-expanded','false');
   if(act==='day-cancel'||trigger===b){trigger.focus();return}
  }
  if(daily&&act==='day-edit'&&r&&!locked('task')){
   const row=b.closest('.fd-row');
   row.insertAdjacentHTML('beforeend',daily.schedule(r,{pick,field,team,assignee,button,t}));
   b.setAttribute('aria-expanded','true');row.querySelector('input').focus();return
  }
  if(daily&&act==='day-date'){
   selectedDate=selectedDate===id?'':id;draw();
   const target=Array.from(frame.querySelectorAll('.fd-chart button')).find(el=>el.dataset.id===id);
   (target||frame.querySelector('.fd h3')).focus({preventScroll:true});return
  }
  if(daily&&act==='day-scope'){
   scope=id;draw();frame.querySelector('[data-act=day-scope][aria-pressed=true]').focus();return
  }
  if(daily&&act==='day-contact'&&r&&live(r)){
   resetView();
   if(window.flowReference)agendaOrigin={contact:id,task:b.closest('.fd-row')?.querySelector('[data-act=edit]')?.dataset.id};
   view='contact';selected=id;draw();
   if(agendaOrigin)frame.querySelector('.cr-identity h3')?.focus();
   else frame.querySelector('.cr-contact-info h4')?.focus({preventScroll:true});
   return
  }
  if(window.flowReference&&act==='board-contact'&&view==='deal'&&r?.kind==='deal'&&belongs(r)&&live(r)){
   const customer=byId(r.contact_id);
   if(!customer||!live(customer))return;
   const origin={deal:id,contact:customer.id,filter,search};
   resetView();agendaOrigin=origin;selected=customer.id;view='contact';draw();
   frame.querySelector('.cr-identity h3')?.focus();return
  }
  if(act==='back'&&agendaOrigin?.deal){
   const origin=agendaOrigin;
   resetView();view='deal';filter=origin.filter;search=origin.search;draw();
   const target=Array.from(frame.querySelectorAll('[data-act=board-contact]')).find(el=>el.dataset.id===origin.deal)||frame.querySelector('.cr-bar h3');
   target?.focus({preventScroll:true});target?.scrollIntoView({block:'nearest',inline:'nearest'});return
  }
  if(act==='back'&&agendaOrigin){
   const {contact,task}=agendaOrigin;
   resetView();view='today';draw();
   const links=Array.from(frame.querySelectorAll('[data-act=day-contact]'));
   const source=links.find(el=>el.closest('.fd-row').querySelector('[data-act=edit]')?.dataset.id===task)
    ||links.find(el=>el.dataset.id===contact)||frame.querySelector('.fd h3');
   const group=source.closest('details');
   if(group)group.open=true;
   source.focus();source.scrollIntoView({block:'nearest'});return
  }
  if(daily&&act==='manage-contacts'&&options.manageRegisters)return daily.manage(active('contact'),options.adapter.refresh,t);
  if(act==='inbox'&&options.inbox)return options.inbox();
  if(act==='start-project'&&options.startProject)return options.startProject(r);
  if(act==='check-saved')return compareSaved(b.form);
  if(act==='refresh-draft')return reviewDiscard(dialog,t,()=>{
   dialog.close();dialog.replaceChildren();options.adapter.refresh()
  });
  if(act==='pin'&&lookup&&canFind(r)&&!options.readOnly){
   const on=!pins.includes(id);
   const finish=next=>{
    if(disposed)return;
    pins=next;
    if(!dialog.open||!lookup)return;
    results();
    const target=[...dialog.querySelectorAll('[data-act=pin]')].find(x=>x.dataset.id===id);
    (target||dialog.querySelector('input')).focus();
   };
   if(demo)return finish(on?[id,...pins]:pins.filter(x=>x!==id));
   busy=true;b.disabled=true;
   return options.adapter.pin(id,on).then(next=>{busy=false;finish(next)}).catch(()=>{
    busy=false;b.disabled=false;
    if(!disposed&&dialog.open)dialog.querySelector('[role=status]').textContent=t('Wijziging mislukt. Vernieuw de pagina.','Could not update your shortcuts. Refresh and retry.');
   });
  }
  if(act.startsWith('table-'))return tableAction(act.slice(6),id);
  if(act==='record-review'&&demo)return window.openFlowtusRecords(nl);
  if(act.startsWith('reg-'))return registerAction(act.slice(4),id);
  if(act==='limits')return accessDialog(id);
  if(act==='db-search'||act==='db-more')return databaseSearch(act==='db-more');
  if(act==='due-preset'){
   const due=dialog.querySelector('.cr-edit input[name=due]');
   if(!due||due.disabled||!['0','1','7'].includes(id))return;
   due.value=date(Number(id));
   due.dispatchEvent(new Event('input',{bubbles:true}));
   due.dispatchEvent(new Event('change',{bubbles:true}));
   return
  }
  if(act==='plan-task'&&r?.kind==='deal'&&belongs(r)&&live(r)&&prefs().task&&!options.readOnly&&!locked('task')){
   editor('task',null,false,r);
   dialog.querySelector('[name=name]')?.focus();return;
  }
  if(act==='clear-results'){
   search='';filter='all';draw();
   const searchField=frame.querySelector('[name=find]');
   (searchField?.offsetWidth?searchField:frame.querySelector('[data-act=compact-tools]'))?.focus();return;
  }
  if(act==='report-focus'){
   const group=Array.from(frame.querySelectorAll('.cr-breakdown')).find(el=>el.dataset.topic===id);
   if(group){
    group.open=true;
    group.querySelector('summary').focus({preventScroll:true});
    group.scrollIntoView?.({block:'center'});
   }
   return;
  }
  if(act==='report-more'){showGroup(b.closest('.cr-breakdown'),Number(id));return}
  if(act==='show-stage'){
   const strip=frame.querySelector('.cr-board'),column=Array.from(strip.children).find(c=>c.dataset.stage===id);
   if(column){
    selectStage(column);
    column.tabIndex=-1;column.focus({preventScroll:true});
   }
   return;
  }
  if(act==='dismiss-status')return;
  if(act==='skip'){
   const heading=frame.querySelector('.cr-body h3')||frame.querySelector('.cr-body');
   heading.tabIndex=-1;heading.focus();return;
  }
  if(act==='sections'){
   const rail=b.closest('.cr-rail');
   if(moreOpen){
    moreOpen=false;rail.classList.remove('cr-expanded');
    rail.querySelector('[data-act=compact-info]').setAttribute('aria-expanded','false');
   }
   const open=rail.classList.toggle('cr-sections-open');
   b.setAttribute('aria-expanded',String(open));
   if(open)rail.querySelector('.cr-nav [aria-pressed=true]').focus({preventScroll:true});
   return
  }
  if(act==='compact-tools'||act==='compact-info'){
   const target=b.closest(act==='compact-tools'?'.cr-body':'.cr-rail');
   if(act==='compact-info'){
    target.classList.remove('cr-sections-open');
    target.querySelector('[data-act=sections]')?.setAttribute('aria-expanded','false');
   }
   b.setAttribute('aria-expanded',String(target.classList.toggle('cr-expanded')));
   if(act==='compact-info')moreOpen=target.classList.contains('cr-expanded');
   return;
  }
  if(act==='stage-add'&&stages.includes(id)&&!options.readOnly&&!locked('deal'))return reviewStage(null,id);
  if(act==='lookup')return directory();
  if(act==='history'&&canFind(r))return directory(r);
  if(act==='more-results'){const n=lookup.limit;lookup.limit+=20;results();dialog.querySelectorAll('[data-act=jump]')[n]?.focus();return}
  if(act==='command'&&dialog.open&&lookup&&!lookup.contact){
   const item=commands().find(x=>x.key===id);
   if(!item)return;
   const create=id.startsWith('create-');
   if((flows.unsaved()||frame.querySelector('.cr-settings [data-modified]'))&&!confirm(t('Doorgaan en niet-opgeslagen wijzigingen wissen?','Continue and discard any unsaved changes?')))return;
   dialog.close();lookup=null;
   if(create)return editor(item.kind);
   if(item.board){view='deal';switchBoard(item.board)}
   else{flows.invalidate();resetView();view=item.kind;draw()}
   currentViewButton()?.focus();return;
  }
  if(act==='jump'&&canFind(r)){
   if((flows.unsaved()||frame.querySelector('.cr-settings [data-modified]'))&&!confirm(t('Doorgaan en niet-opgeslagen wijzigingen wissen?','Continue and discard any unsaved changes?')))return;
   recent=[id,...recent.filter(x=>x!==id)].slice(0,10);
   dialog.close();lookup=null;flows.invalidate();resetView();view=r.kind;
   const deal=r.kind==='deal'?r:byId(r.deal_id);
   if(canFind(deal)&&boardOf(deal)!==board)switchBoard(boardOf(deal));
   if(view==='contact')selected=id;
   draw();frame.querySelector('h3')?.focus({preventScroll:true});
   if(view!=='contact')editor(view,r);
   return;
  }
  if(act==='new-board'&&admin&&!options.readOnly){
   if(flows.unsaved()&&!confirm(t('Niet-opgeslagen wijzigingen wissen bij het aanmaken?','Discard unsaved workflow changes when creating the pipeline?')))return;
   returnFocus=b;
   dialog.innerHTML='<form class="cr-board-create"><h3 id="cr-edit-title">'+t('Nieuw verkoopproces','New pipeline')+'</h3><p>'+t('Begin met vijf fasen. Je kunt ze daarna aanpassen op het canvas.','Start with five stages, then customise them on the canvas.')+'</p>'+
    field('pipelineName',t('Procesnaam','Pipeline name'),'','text',true)+'<p role="alert"></p><div class="cr-buttons"><button class="cr-primary">'+t('Aanmaken','Create pipeline')+'</button>'+button('cancel',t('Annuleren','Cancel'))+'</div></form>';
   dialog.querySelector('input').maxLength=80;dialog.showModal();return;
  }
  if(act==='request'&&!locked('task')&&!options.readOnly)return editor('task',null,true);
  if(act==='transfer'&&admin&&r?.kind==='deal'){
   const destination=dialog.querySelector('[name=transfer_destination]').value;
   if(!confirm(t('Opgeslagen kans verplaatsen en lopende verkoopregels stoppen? Niet-opgeslagen wijzigingen gaan verloren.',
    'Transfer the saved deal to ' +boardName(destination)+' and stop pending deal journeys? Unsaved edits will be discarded.')))return;
   busy=true;dialog.inert=true;
   (async()=>{
    if(demo){
     flows.transfer(id);
     Object.assign(r,{pipeline_id:destination,stage:'new',follow_on:null,lost_reason:null,revision:r.revision+1});
     simulateRule(r);
    }else{
     await options.adapter.flows('transfer_workspace_deal',{subject:id,expected:r.revision,destination});
     await reload();await refreshFlows();
    }
    dialog.close();view='deal';switchBoard(destination);notify(t('Kans verplaatst.','Deal transferred.'));
   })().catch(()=>dialog.querySelector('[role=alert]').textContent=t('Controleer de huidige fase en vernieuw de pagina.','Refresh and check the current pipeline before trying again.')).finally(()=>{busy=false;dialog.inert=false});
   return;
  }
  if(act==='copy-link'){
   const area=b.closest('.cr-link-tools'),input=area.querySelector('input'),status=area.querySelector('[role=status]');
   input.focus();input.select();
   if(input.value)Promise.resolve().then(()=>navigator.clipboard.writeText(input.value))
    .then(()=>status.textContent=t('Link gekopieerd. Deel hem alleen met de ontvanger.','Link copied. Share it only with the recipient.'))
    .catch(()=>status.textContent=t('Kopieer de geselecteerde link handmatig.','Copy the selected link manually.'));
   return;
  }
  if(['issue-link','revoke-link'].includes(act)&&options.admin&&r?.request_state){
   if(act==='issue-link'&&!confirm(t('Hiermee vervalt een eerdere link. Doorgaan?','This replaces any existing link. Continue?')))return;
   return manageLink(id,act==='issue-link'?'issue':'revoke');
  }
  if(act==='request-copy'&&r?.request_state){
   const c=byId(r.contact_id),name=c?.person||c?.name||'';
   const message=t('Beste '+name+',\n\nWil je het volgende document delen via het afgesproken beveiligde kanaal?','Hello '+name+',\n\nPlease share the following document through our agreed secure channel.')+
    '\n\n'+r.name+(r.due?'\n'+t('Graag uiterlijk ','Please provide by ')+day(r.due):'')+'\n\n'+t('Laat het weten als je nog geen veilige manier hebt om het te delen.','Let us know if you need a secure way to share it.');
   return downloadFile('flowtus-request.txt',new Blob([message],{type:'text/plain;charset=utf-8'}));
  }
  if(['upload-file','get-file','remove-file'].includes(act)&&r?.request_state&&options.adapter?.files){
   const api=options.adapter.files,key=b.closest('[data-file]')?.dataset.file,alert=dialog.querySelector('[role=alert]');
   if(act==='remove-file'&&(!admin||!confirm(t('Dit bestand definitief verwijderen?','Permanently delete this attachment?'))))return;
   b.disabled=true;alert.textContent='';
   (async()=>{
    if(act==='get-file')return downloadFile(key,await api.download(id,key));
    if(act==='remove-file')await api.remove(id,key);
    else{
     const input=dialog.querySelector('[name=attachment]');
     await api.upload(id,input.files[0]);input.value='';
    }
    if(dialog.querySelector('form')?.dataset.id===id)await files(id);
   })().catch(()=>alert.textContent=t('Bestandsactie mislukt. Controleer bestandstype, grootte en toegang.','File operation failed. Check file type, size and access.')).finally(()=>b.disabled=false);
   return;
  }
  if(act==='choose-path'){
   const select=dialog.querySelector('[name=stage]');
   if(!select.disabled){select.value=id;select.dispatchEvent(new Event('change',{bubbles:true}));select.focus()}
   return;
  }
  if(act==='canvas'&&admin)return openGraph();
  if(act.startsWith('wf-'))return workflow(act.slice(3),id);
  if(act==='save-view'&&admin){
   returnFocus=b;
   dialog.innerHTML='<form class="cr-share"><h3 id="cr-edit-title">'+t('Gedeelde weergave','Shared view')+'</h3><p>'+
    t('Iedereen in deze werkruimte ziet de naam, zoekterm en het filter. De resultaten worden steeds opnieuw bepaald.',
      'Everyone in the workspace can see the name, search and filter. Results update as records change.')+'</p>'+
    field('label',t('Naam','Name'),'','text',true,'pattern=".*\\S.*"')+'<p role="alert"></p><div class="cr-buttons"><button class="cr-primary">'+t('Opslaan','Save')+'</button>'+button('cancel',t('Annuleren','Cancel'))+'</div></form>';
   dialog.showModal();return;
  }
  if(act==='apply-view'){
   tables.reset();
   const v=savedViews()[Number(id)];if(!v||v.view!==view)return;
   search=v.search;filter=v.filter;
  }
  if(act==='remove-view'&&admin)return save({...config,kind:'settings',settings:{...prefs(),views:savedViews().filter((_,i)=>i!==Number(id))}});
  if(act==='view'){
   if((flows.unsaved()||frame.querySelector('.cr-settings [data-modified]'))&&!confirm(t('Niet-opgeslagen wijzigingen wissen?','Discard unsaved changes?')))return;
   flows.invalidate();resetView();view=id;
  }
  if(act==='due'){resetView();view='task';filter='due'}
  if(act==='draft'&&options.connected&&!options.readOnly&&r?.email)return draft(r);
  if(act==='calendar-all'&&options.connected){
   const tasks=active('task').filter(x=>x.contact_id===id&&!x.done&&x.due);
   if(tasks.length)reminders(tasks);
   return;
  }
  if(act==='calendar'&&r?.due&&!r.done)return reminders([r]);
  if(act==='contact-info'){
   const heading=frame.querySelector('.cr-contact-info h4');
   heading?.focus({preventScroll:true});heading?.scrollIntoView({block:'start'});return;
  }
  if(act==='open'){selected=id}
  if(act==='back')selected='';
  if(act==='archive-view'){archive=!archive;filter='all'}
  if(act==='merge'||act==='draft-file'){
   const f=b.closest('form').elements,contact=byId(f.contact_id.value),deal=byId(f.deal_id?.value);
   const names={person:contact?.person,company:contact?.name,deal:deal?.name};
   const box=f.namedItem('name'),alert=dialog.querySelector('[role=alert]');
   if(act==='merge')box.value=box.value.replace(/{{(person|company|deal)}}/g,(token,k)=>names[k]||token);
   if(/{{[^}]*}}/.test(box.value)||box.value.length>2000){
    alert.textContent=t('Controleer ontbrekende namen en de lengte.','Review missing names and message length.');return;
   }
   alert.textContent='';
   if(act==='draft-file'){
    const text=[contact?.email||'',deal?.name||'', '',box.value.replace(/^\[draft\] /,'')].join('\n');
    const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download='flowtus-draft.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
   }
   return;
  }
  if(act==='preset'&&admin&&!options.readOnly){
   const [,active,proposal,label,delay]=packs()[Number(id)],f=b.closest('form').elements;
   f.active.value=active;f.proposal.value=proposal;f.delay.value=delay;
   if(!prefs().field1&&!records.some(r=>r.extra?.field1)&&(!f.field1.value||f.field1.value===f.field1.dataset.preset)){
    f.field1.value=label;f.field1.dataset.preset=label;
   }
   b.closest('details').querySelector('[role=status]').textContent=[active,proposal,delay+t(' dagen',' days'),t('Nog niet opgeslagen','Unsaved')].join(' · ');return;
  }
  if(act==='map')return mapColumns(b.form);
  if(act==='csv-back')return importSource(b.form);
  if(act==='csv-template')return downloadFile('flowtus-contacts.csv',new Blob(['name,person,email,phone,owner,source\r\n'],{type:'text/csv;charset=utf-8'}));
  if(act==='import-dismiss'){importReceipt=null;draw();frame.querySelector('.cr-bar h3')?.focus();return}
  if(act==='import-next'){
   const contact=byId(frame.querySelector('[name=importedContact]').value);
   if(!contact||!live(contact))return;
   if(id==='task'&&!locked('task')&&!options.readOnly)return editor('task',null,false,{contact_id:contact.id});
   selected=contact.id;
  }
  if(act==='import')return importer();
  if(act==='add'){
   if(workbench&&id==='deal'){
    const active=frame.querySelector('.cr-jumps:not([hidden]) [aria-current]');
    const stage=frame.querySelector('.cr-stage-add');
    if(active&&stage&&!stage.offsetWidth)return reviewStage(null,active.dataset.id);
   }
   editor(id);
   if(view==='today'&&selectedDate&&id==='task'){
    const due=dialog.querySelector('[name=due]');
    if(due){due.value=selectedDate;due.dispatchEvent(new Event('input',{bubbles:true}))}
   }
   return;
  }
  if(act==='profile'&&options.openProfile&&r){
   dialog.close();
   return options.openProfile(id,async()=>{
    try{await reload();if(admin)await refreshFlows();if(!disposed)draw()}
    catch{notify(t('Vernieuw de pagina om de wijzigingen te zien.','Reload to see the latest changes.'))}
   });
  }
  if(act==='edit')return editor(r.kind,r);
  if(act==='cancel')return dismissEditor();
  if(act==='toggle')return save({...r,done:!r.done});
  if(act==='archive'||act==='restore'){
   const apply=()=>save({...r,archived:!r.archived});
   const dirty=!!dialog.querySelector('.cr-edit [data-modified]');
   if(r.archived&&!dirty)return apply();
   const question=r.archived?t('Wijzigingen wissen en het item herstellen?','Discard changes and restore the record?'):
    dirty?t('Wijzigingen wissen en het item archiveren?','Discard changes and archive the record?'):
    t('Dit item archiveren?','Archive this record?');
   return reviewDiscard(dialog,t,apply,{question,confirm:r.archived?t('Herstel','Restore'):t('Archiveer','Archive'),detail:r.name});
  }
  if(act==='reset'){registers.reset();limits=sampleLimits();designs=[];recent=[];pins=[];flows.reset();versions=[];records=[...records.filter(x=>x.linked),...sample()];config=sampleConfig();board='main';configs=[config].filter(Boolean);resetView();view='deal';notify(t('Demo hersteld.','Demo reset.'))}
  if(act==='refresh')return options.adapter.refresh();
  if(act==='export'){
   busy=true;
   return (async()=>{
    const before=demo?null:await options.adapter.flows('workspace_access_stamp',{});
    if(!demo&&!before?.actor)throw Error('Refresh export');
    await reload();
    const extra=await registers.exportData();
    if(!demo){
     const result={layouts:{},records:{},scope:'active visible values only'};
     let stamp;
     const ids=records.filter(r=>!r.archived).map(r=>r.id);
     for(let i=0;i<Math.max(1,ids.length);i+=40){
      const page=await options.adapter.flows('record_profiles',{subjects:ids.slice(i,i+40)});
      const next=JSON.stringify(Object.keys(page.layouts).sort().map(k=>[k,page.layouts[k].revision]));
      if(disposed||stamp!==undefined&&stamp!==next)throw Error('Refresh export');
      stamp=next;result.layouts=page.layouts;Object.assign(result.records,page.records);
     }
     extra.recordProfiles=result;
    }
    const workflows=admin?(demo?flows.exportRules():(await options.adapter.flows('workspace_flows',{})).rules):undefined;
    if(!demo){
     const after=await options.adapter.flows('workspace_access_stamp',{});
     if(after?.actor!==before.actor||after.role!==before.role||after.revision!==before.revision)throw Error('Refresh export');
    }
    if(disposed)return;
   const a=document.createElement('a'),url=URL.createObjectURL(new Blob([JSON.stringify({...extra,records,pipelines:configs,settings:prefs(),pipeline_graph:config?.pipeline_graph,...(admin?{workflows}:{})},null,2)],{type:'application/json'}));
   a.href=url;a.download='flowtus-workspace.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
   })().catch(()=>notify(t('Export mislukt. Vernieuw en probeer opnieuw.','Export failed. Refresh and retry.'))).finally(()=>{busy=false});
  }
  draw();
  const target=act==='view'?currentViewButton():act==='archive-view'?frame.querySelector('[data-act=archive-view]'):frame.querySelector('h3');
  const visibleTarget=act==='archive-view'&&!target?.offsetWidth?frame.querySelector('[data-act=compact-tools]'):target;
  visibleTarget?.focus({preventScroll:true});
 }
 function currentViewButton(){
  const active=frame.querySelector('.cr-nav [aria-pressed=true]');
  return active?.offsetWidth?active:frame.querySelector('[data-act=sections]');
 }
 function input(ev){
  if(ev.target.closest('.fd-schedule,.fd-cell-edit')){ev.target.form.dataset.modified='true';return}
  if(['find','pipeline','filter'].includes(ev.target.name)){
   const cell=frame.querySelector('.fd-cell-edit');
   if(cell){
    if(busy||cell.dataset.modified&&!confirm(t('Niet-opgeslagen wijzigingen wissen?','Discard unsaved changes?'))){
     ev.target.value={find:search,pipeline:board,filter}[ev.target.name];
     cell.querySelector('input,select').focus();
     return;
    }
    cell.querySelector('[type=button]').click();
   }
  }
  if(ev.target.closest('.cr-import')&&['csv','upload'].includes(ev.target.name)){
   const f=ev.target.form;
   if(f.elements.csv.value||f.elements.upload.files.length)f.dataset.modified='true';else delete f.dataset.modified;
  }
  if(ev.target.closest('.cr-settings,.cr-edit,.cr-mail'))ev.target.dataset.modified='true';
  if(ev.type==='change'&&ev.target.closest('.cr-register'))registers.changeFilter(ev.target);
  if(ev.target.name==='type'&&ev.target.closest('.cr-register')){
   const options=ev.target.closest('fieldset')?.querySelector('.cr-options');
   if(options)options.hidden=ev.target.value!=='choice';
  }
  if(ev.target.name==='scoped'){dialog.querySelector('.cr-scope-list').hidden=!ev.target.checked;dialog.querySelector('.cr-hidden-fields').hidden=!ev.target.checked;dialog.querySelector('.cr-card-edits').hidden=!ev.target.checked;return}
  if(tables.input(ev.target))return;
  if(ev.target.name==='lookup'){lookup.ticket=null;lookup.limit=20;results();return}
  if(ev.target.name==='pipeline'&&ev.type==='change'){
   if((flows.unsaved()||frame.querySelector('.cr-settings [data-modified]'))&&!confirm(t('Niet-opgeslagen wijzigingen wissen?','Discard unsaved changes?'))){ev.target.value=board;return}
   switchBoard(ev.target.value);return;
  }
  if(ev.target.name==='csv'&&ev.target.closest('.cr-import')){
   const f=ev.target.form;
   if(f.dataset.reading){
    delete f.dataset.reading;
    f.querySelector('.cr-primary').disabled=false;
    f.querySelector('[data-act=map]').disabled=false;
   }
   f.querySelector('.cr-map').replaceChildren();f.elements.upload.value='';
   f.querySelector('[role=alert]').textContent='';
  }
  if(ev.type==='change'&&ev.target.name==='upload'){
   const f=ev.target.form,file=ev.target.files[0],alert=f.querySelector('[role=alert]');
   if(!file)return;
   const ready=()=>{
    delete f.dataset.reading;
    f.querySelector('.cr-primary').disabled=false;
    f.querySelector('[data-act=map]').disabled=false;
   };
   const reject=message=>{
    ready();f.elements.upload.value='';alert.textContent=message;
   };
   if(file.size>250000){reject(t('Bestand te groot. Maximaal 250 kB.','File too large. Maximum 250 kB.'));return}
   f.dataset.reading='true';
   f.querySelector('.cr-primary').disabled=true;
   f.querySelector('[data-act=map]').disabled=true;
   const excel=daily&&/\.xlsx$/i.test(file.name);
   (excel?daily.excel(file):file.text()).then(text=>{
    if(!f.isConnected||f.elements.upload.files[0]!==file)return;
    ready();f.querySelector('.cr-map').replaceChildren();f.elements.csv.value=text;
    mapColumns(f);
   }).catch(()=>{
    if(f.elements.upload.files[0]===file)reject(excel?t('Gebruik één zichtbaar werkblad met waarden, zonder formules, of plak cellen.','Use one visible sheet with values only, or paste cells instead.'):t('Lezen mislukt','Could not read file'));
   });return;
  }
  if(ev.target.closest('.wf')){flows.input(ev.target,ev.type);return}
  if(ev.type==='change'&&ev.target.name==='include'){
   reviewCount(ev.target.form);
  }
  if(ev.type==='change'&&ev.target.name==='stage'){
   dialog.querySelector('.cr-guidance').textContent=guidance(byId(ev.target.form.dataset.id),ev.target.value);
   dialog.querySelector('.cr-loss').hidden=ev.target.value!=='lost';
   const due=dialog.querySelector('[name=follow_on]'),delay=prefs().delay;
   if(!options.connected&&due&&!due.value&&ev.target.value==='proposal'&&/^([0-9]|[1-8][0-9]|90)$/.test(String(delay)))due.value=date(Number(delay));
  }
  if(ev.type==='change'&&ev.target.name==='contact_id'){
   const link=dialog.querySelector('.cr-link');
   if(link)link.innerHTML=dealChoices(ev.target.value,null);
  }
  if(ev.type==='input'&&ev.target.name==='find'){search=ev.target.value;frame.querySelector('.cr-list').innerHTML=listBody();labelChecks()}
  if(ev.type==='change'&&ev.target.name==='filter'){filter=ev.target.value;frame.querySelector('.cr-list').innerHTML=listBody();labelChecks()}
 }
 dialog.onclose=()=>{if(!dialog.open){lookup=null;dialog.replaceChildren();pending=[]}};
 function dismissEditor(){
  if(busy)return;
  const close=()=>{dialog.querySelector('.cr-edit [data-modified]')?.form?.forgetDraft?.();dialog.close();dialog.replaceChildren();returnFocus?.focus()};
  if(dialog.querySelector('.cr-edit [data-modified],.cr-mail [data-modified],.cr-import[data-modified]'))reviewDiscard(dialog,t,close);
  else close();
 }
 dialog.oncancel=e=>{
  if(e.target!==dialog)return;
  if(busy||dialog.querySelector('.cr-edit [data-modified],.cr-mail [data-modified],.cr-import[data-modified]')){e.preventDefault();dismissEditor()}
 };
 function reviewStage(record,stage){
  if(busy||dialog.open||locked('deal')||options.readOnly||!stages.includes(stage))return;
  if(record&&(record.stage===stage||!belongs(record)||record.archived))return;
  if(record&&!flows.allowed(record.stage,stage)){
   notify(t('Deze overgang is niet toegestaan. Controleer het proces.','This move is unavailable. Check the pipeline paths.'));return;
  }
  editor('deal',record);
  const field=dialog.querySelector('[name=stage]');
  if(!field||field.disabled||!Array.from(field.options).some(o=>o.value===stage))return;
  field.value=stage;
  field.dispatchEvent(new Event('change',{bubbles:true}));delete field.dataset.modified;
  if(record){
   dialog.querySelector('h3').textContent=t('Verplaatsen naar ','Move to ')+prefs()[stage];
   field.focus();
  }
 }
 let dragging='',moving='',mapStep='';
 const clearDrop=()=>frame.querySelectorAll('.cr-drop').forEach(el=>el.classList.remove('cr-drop'));
 frame.ondragstart=ev=>{
  mapStep=ev.target.closest('[data-map-step]')?.dataset.mapStep||'';
  if(mapStep){ev.dataTransfer?.setData('application/x-flowtus-map',mapStep);return}
  moving=ev.target.closest('.cr-ticket[draggable=true]')?.dataset.id||'';
  if(moving){if(ev.dataTransfer){ev.dataTransfer.effectAllowed='move';ev.dataTransfer.setData('application/x-flowtus-deal','move')}return}
  dragging=ev.target.closest('[data-step]')?.dataset.step||'';
  if(dragging&&ev.dataTransfer)ev.dataTransfer.setData('application/x-flowtus-step',dragging);
 };
 frame.ondragend=()=>{mapStep='';dragging='';moving='';clearDrop()};
 frame.ondragover=ev=>{
  if(mapStep){const slot=ev.target.closest('.wm-slot');clearDrop();if(slot){ev.preventDefault();slot.classList.add('cr-drop')}return}
  if(moving){
   const column=ev.target.closest('.cr-column');
   clearDrop();
   if(column){ev.preventDefault();column.classList.add('cr-drop')}
   return;
  }
  if(dragging&&ev.target.closest('[data-lane]'))ev.preventDefault()};
 frame.ondrop=ev=>{
  if(mapStep){const slot=ev.target.closest('.wm-slot'),from=mapStep;mapStep='';clearDrop();if(slot){ev.preventDefault();workflow('place',from+'|'+slot.dataset.id)}return}
  if(moving){
   ev.preventDefault();
   const record=byId(moving),stage=ev.target.closest('.cr-column')?.dataset.stage;
   moving='';clearDrop();
   if(record&&stage)reviewStage(record,stage);
   return;
  }
  const lane=ev.target.closest('[data-lane]');
  if(!dragging||!lane)return;
  ev.preventDefault();
  const target=ev.target.closest('[data-step]')?.dataset.step||lane.dataset.lane+'.'+lane.querySelectorAll('[data-step]').length;
  workflow('shift',dragging+'.'+target);dragging='';
 };
 dialog.addEventListener('close',()=>{if(!dialog.open)dialog.replaceChildren()});
 const warnBeforeLeaving=e=>{
  if(root.isConnected&&(flows.unsaved()||root.querySelector('.fd-cell-edit[data-modified],.fd-schedule[data-modified],.cr-edit [data-modified],.cr-settings [data-modified],.cr-import[data-modified]'))){
   e.preventDefault();e.returnValue=true;
  }
 };
 if(options.globalSearch)window.addEventListener('beforeunload',warnBeforeLeaving);
 function reviewFailures(){
  if(!admin||busy||dialog.open||document.querySelector('dialog[open]'))return;
  if((flows.unsaved()||frame.querySelector('.cr-settings [data-modified]'))&&!confirm(t('Niet-opgeslagen wijzigingen wissen?','Discard unsaved changes?')))return;
  flows.invalidate();resetView();view='flows';draw();
  void workflow('health-all');
  const search=frame.querySelector('.wf-search');
  search?.querySelector('[name=term]')?.focus({preventScroll:true});
  search?.scrollIntoView?.({block:'start'});
 }
 const checkLeave=event=>{
  if(busy||flows.unsaved()||root.querySelector('[data-modified],dialog[open]'))event.preventDefault();
 };
 root.addEventListener('flowtus-before-navigation',checkLeave);
 root.addEventListener('flowtus-review-failures',reviewFailures);
 const keys=options.globalSearch?document:root;
 keys.addEventListener('keydown',shortcuts);root.addEventListener('click',click);root.addEventListener('submit',submit);root.addEventListener('input',input);root.addEventListener('change',input);
 draw();
 if(daily){
  daily.openCRM=hash=>{
   const topic=/^#thread-([a-f0-9]{32})-(general|[a-f0-9]{24})$/.exec(hash);
   if(topic&&options.thread){
    history.replaceState(null,'',location.pathname+location.search);
    return options.thread(topic[1],topic[2]);
   }
   const task=records.find(r=>r.kind==='task'&&hash==='#review-'+r.id&&live(r));
   if(task)editor('task',task);
   else notify(t('Vernieuw om de laatste wijzigingen te zien.','Refresh to load the latest changes.'));
  };
  if(location.hash.startsWith('#thread-'))daily.openCRM(location.hash);
  const create=/^#new-(task|contact|deal|note)$/.exec(location.hash)?.[1];
  if(create&&!locked(create)&&modules().includes(create)&&!options.readOnly){
   history.replaceState(null,'',location.pathname+location.search);
   editor(create,null);
  }
  if(jump&&found&&selected&&live(found)){
   if(jump[1]!=='document')history.replaceState(null,'',location.pathname+location.search);
   if(jump[1]==='plan'&&found.kind==='contact'&&!locked('task')&&!options.readOnly){
    editor('task',null,false,{contact_id:found.id});
    const name=dialog.querySelector('[name=name]');
    if(name){name.value=t('Opvolgen met ','Follow up with ')+found.name;name.select()}
   }else if(jump[1]==='record'&&found.kind!=='contact'&&!locked(found.kind)&&!options.readOnly){
    editor(found.kind,found);
   }
  }else if(jump)notify(t('Niet meer beschikbaar.','This record is no longer available.'));

 }
 if(review&&live(review)){
  history.replaceState(null,'',location.pathname+location.search);
  if(review.kind==='deal'){
   const existing=active('task').find(task=>task.deal_id===review.id&&!task.done);
   if(existing)editor('task',existing);
   else if(!['won','lost'].includes(review.stage))editor('task',null,false,review,true);
   else notify(t('De kans is inmiddels gesloten.','This deal has since closed.'));
  }
  else if(['task','contact'].includes(review.kind))editor(review.kind,review);
 }
 if(options.focus&&(demo||options.private)){
  const task=byId(options.focus);
  if(task?.linked)editor('task',task);
  else notify(t('Taak niet beschikbaar. Controleer je toegang tot Delivery.','Task unavailable. Check your Delivery access.'));
 }
 if(demo&&options.example==='canvas')openGraph();
 return ()=>{root.removeEventListener('flowtus-before-navigation',checkLeave);root.removeEventListener('flowtus-review-failures',reviewFailures);window.removeEventListener('resize',resizeMap);frame.removeEventListener('toggle',expandGroup,true);window.removeEventListener('beforeunload',warnBeforeLeaving);boardObserver?.disconnect();closeCanvas?.();disposed=true;keys.removeEventListener('keydown',shortcuts);root.removeEventListener('click',click);root.removeEventListener('submit',submit);root.removeEventListener('input',input);root.removeEventListener('change',input);root.replaceChildren()};
}

function mountStudio(root,query,offline){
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
if(!window.FLOW_OFFLINE&&!document.documentElement.hasAttribute('data-upload')){
 if(document.body.classList.contains('ft-crm')){
  if(window.flowSuite)window.flowSuite.startCRM(mountWorkspace);
  else mountWorkspace(document.querySelector('#crm-preview'),{lang:document.documentElement.lang,globalSearch:true});
 }else mountStudio(document,new URLSearchParams(location.search));
}

if(document.documentElement.hasAttribute('data-upload')){
(()=>{
 const by=id=>document.getElementById(id),form=document.querySelector('form'),file=by('file');
 const endpoint='',secret=location.hash.slice(1),demo=secret==='demo';
 let nl=(new URLSearchParams(location.search).get('lang')||document.documentElement.lang)==='nl',info=null,state='loading',busy=false;
 if(location.hash&&!demo)history.replaceState(null,'',location.pathname+location.search);
 const t=(a,b)=>nl?a:b;
 function paint(){
  document.documentElement.lang=nl?'nl':'en';
  by('language').textContent=nl?'EN':'NL';
  by('demo').hidden=!demo;
  by('demo').textContent=t('Voorbeeld met een fictief bestand. Er wordt niets verstuurd.','Preview with a fictional file. Nothing will be sent.');
  by('team').textContent=info?.team||t('Documentverzoek','Document request');
  by('title').textContent=state==='done'?t('Document ontvangen','Document received'):info?.document||t('Een document delen','Share a document');
  by('due').textContent=info?.due&&state!=='done'?t('Graag uiterlijk ','Please provide by ')+new Date(info.due+'T12:00:00').toLocaleDateString(nl?'nl-NL':'en-GB',{dateStyle:'long'}):'';
  form.hidden=!info||['closed','done'].includes(state);
  file.hidden=demo;file.disabled=busy||demo;
  by('label').textContent=demo?'Project-brief.pdf':t('Kies één bestand','Choose one file');
  by('hint').textContent=t('PDF, JPEG of PNG tot 5 MiB. Controleer het bestand. Na ontvangst vervalt de link.','PDF, JPEG or PNG up to 5 MiB. Check your file before sending. The link closes after receipt.');
  by('submit').disabled=busy||(!demo&&!file.files.length);
  by('submit').textContent=demo?t('Ontvangst simuleren','Simulate receipt'):t('Document versturen','Send document');
  by('privacy').textContent=demo?'':t('Alleen delen als je de aanvrager kent. Het bestand wordt op malware gecontroleerd en is na ontvangst beschikbaar voor het hele team. Stuur geen identiteitsbewijzen of medische gegevens.','Only share if you recognise the requester. The file is scanned for malware and becomes available to the whole receiving team. Do not send identity or medical documents.');
  const messages={loading:t('Verzoek ophalen…','Opening request…'),ready:'',sending:t('Bestand versturen en controleren…','Sending and checking the file…'),
   done:demo?t('De simulatie is afgerond.','Simulation complete.'):t('Het team kan je document nu beoordelen. Je kunt dit venster sluiten.','The team can now review your document. You can close this window.'),
   closed:t('Deze link is niet beschikbaar. Vraag de afzender om hulp.','This link is unavailable. Contact the sender for help.'),
   invalid:t('Bestand geweigerd. Controleer het type, de grootte en de inhoud.','File rejected. Check its format, size and contents.'),
   error:t('We konden de ontvangst niet bevestigen. Controleer dit bij de afzender voordat je het opnieuw probeert.','We could not confirm receipt. Check with the sender before trying again.')};
  by('status').textContent=messages[state];
 }
 async function call(action,body){
  const res=await fetch(endpoint,{method:'POST',credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(60000),
   headers:{'X-Request-Secret':secret,'X-Request-Action':action},body});
  if(!res.ok)throw [404,410].includes(res.status)?'closed':[413,415,422].includes(res.status)?'invalid':'error';
  return res.json();
 }
 by('language').onclick=()=>{nl=!nl;paint()};
 file.onchange=()=>{state='ready';paint()};
 form.onsubmit=async e=>{
  e.preventDefault();if(busy||form.hidden)return;
  const f=file.files[0];
  if(!demo&&(!f||!f.size||f.size>5242880||!['application/pdf','image/jpeg','image/png'].includes(f.type))){state='invalid';paint();return}
  busy=true;state='sending';paint();
  try{state=demo||(await call('upload',f)).received===true?'done':'error'}catch(e){state=['closed','invalid'].includes(e)?e:'error'}
  busy=false;paint();
 };
 paint();
 if(demo){info={team:'Studio Noord',document:'Project brief'};state='ready';paint()}
 else if(!/^[a-f0-9]{64}$/.test(secret)||!endpoint.startsWith('http')){state='closed';paint()}
 else call('inspect').then(data=>{info=data;state='ready'}).catch(e=>{state=e==='closed'?'closed':'error'}).finally(paint);
})();
}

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
