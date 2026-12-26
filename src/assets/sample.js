(()=>{
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const kind=document.body.className,nl=document.documentElement.lang==='nl',t=(a,b)=>nl?a:b;
 const locale=nl?'nl-NL':'en-GB',money=n=>'€'+n.toLocaleString(locale);
 const form=$('form'),review=$('.review'),out=$('output'),confirm=$('#confirm');
 const buttons=all('.choose'),names=all('li strong').map(x=>x.textContent),prices=buttons.map(x=>+x.dataset.cost);
 const dishes=new Set(),cart=new Map(),repairs=all('[name=repair]');
 const checked=n=>$('[name="'+n+'"]:checked'),idx=n=>Number(checked(n).value),label=n=>checked(n).parentElement.textContent.trim();
 const add=(parent,tag,text)=>{const e=document.createElement(tag);e.textContent=text;parent.append(e);return e};
 function focus(el){el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'start'})}
 function edit(){review.hidden=true;form.hidden=false;$('#restart').hidden=true}
 const captions={
  lardo:t(['Je tafel','Diner samengesteld','De keuken ontvangt je menukeuze pas als je aan tafel bestelt.'],['Your table','Dinner planned','Your menu is a guide. You would order at the table.']),
  veloc:t(['Besteloverzicht','Demo-order afgerond','Bij een echte bestelling volgt hier de bevestiging met de gekozen afleverwijze.'],['Order summary','Demo order complete','A real order would now include confirmation of your chosen delivery method.']),
  nora:t(['Je afspraak','Afspraak in de demo','Je ziet de volledige behandeltijd, inclusief eventuele extra verzorging.'],['Your visit','Demo visit complete','Your time includes any finishing touch you selected.']),
  apex:t(['Werkplaatsbegroting','Voorbeeldofferte','De werkplaats controleert de prijzen en beschikbaarheid voordat je akkoord geeft.'],['Workshop estimate','Sample quotation','The workshop would check pricing and availability before asking you to approve the work.'])
 }[kind];
 function row(parent,key,value){
  const line=add(parent,'div','');line.className='line-item';
  add(line,'span',key);add(line,'b',value);
 }
 function schedule(on){
  $('.treatment').hidden=on;$('.schedule').hidden=!on;$('.forward').hidden=on;$('.submit').hidden=!on;
 }
 if(kind==='nora'){
  schedule(false);
  $('.forward').onclick=()=>{schedule(true);focus(form)};
  $('.back').onclick=()=>{schedule(false);focus(form)};
 }
 let week=0,day=0;
 const today=new Date(new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Amsterdam'}).format(new Date())+'T12:00:00');
 function date(i){const d=new Date(today);d.setDate(d.getDate()+1+i);return d}
 const closed=i=>kind==='lardo'&&[1,2].includes(date(i).getDay());
 const format=(i,options)=>date(i).toLocaleDateString(locale,options);
 const minutesOf=time=>{const [h,m]=time.split(':').map(Number);return h*60+m};
 const duration=()=>[60,90,30][idx('item')]+idx('extra')*15;
 const finish=$('[name=finish]');
 let timeNotice='';
 function calendar(){
  const days=$('.days');days.replaceChildren();
  $('.earlier').disabled=!week;$('.later').disabled=week===11;
  while(closed(day))day++;
  if(day>week*7+6){day=week*7;while(closed(day))day++}
  const start=week*7;
  const month=format(start,{month:'short'}),endMonth=format(start+6,{month:'short'});
  $('.month').textContent=month===endMonth?format(day,{month:'long',year:'numeric'}):month+' – '+endMonth+' '+date(start+6).getFullYear();
  for(let i=week*7;i<week*7+7;i++){
   const b=add(days,'button',format(i,{weekday:'short'})+' ');
   b.type='button';add(b,'b',String(date(i).getDate()));
   b.setAttribute('aria-label',b.textContent+' '+format(i,{month:'long',year:'numeric'}));b.setAttribute('aria-pressed',String(day===i));
   if(closed(i)){b.disabled=true;b.setAttribute('aria-label',b.getAttribute('aria-label')+t(' · Gesloten',' · Closed'))}
   b.onclick=()=>{day=i;calendar();update();$('.days [aria-pressed=true]').focus({preventScroll:true})};
  }
  // Illustrative schedules rotate by date and stylist. No external availability is read.
  const times=all('[name=time]'),busy=(day+(kind==='nora'?idx('stylist'):0))%4;
  const previous=checked('time'),oldTime=previous&&label('time');
  times.forEach((el,i)=>{
   const tooLate=finish?.value&&minutesOf(el.parentElement.textContent.trim())+duration()>minutesOf(finish.value);
   el.disabled=i===busy||!!tooLate;
  });
  timeNotice='';
  if(!previous||previous.disabled){
   if(previous)previous.checked=false;
   const next=times.find(el=>!el.disabled);
   if(next){
    next.checked=true;
    if(oldTime)timeNotice=t(oldTime+' is niet beschikbaar. Nieuw voorstel · ',oldTime+' is unavailable. Suggested time · ');
   }
  }
 }
 if($('.calendar')){
  $('.earlier').onclick=()=>{week--;day=week*7;calendar();update()};
  $('.later').onclick=()=>{week++;day=week*7;calendar();update()};
  calendar();timeNotice='';
 }
 function drawBag(){
  const lines=$('.lines');lines.replaceChildren();
  if(!cart.size)add(lines,'p',t('Je winkelmand is leeg. Kies een fiets en framemaat.','Your bag is empty. Choose a bike and frame size.'));
  for(const [key,line] of cart){
   const row=add(lines,'div',''),img=add(row,'img','');img.src=all('li img')[line.i].src;img.alt='';
   const info=add(row,'div','');add(info,'b',names[line.i]+' / '+line.size);
   add(info,'p',money(prices[line.i]*line.qty));
   for(const delta of [-1,1]){
    const b=add(info,'button',delta<0?'−':'+');b.type='button';b.dataset.key=key+delta;
    b.setAttribute('aria-label',(delta<0?t('Eén minder','Remove one'):t('Eén meer','Add one'))+' '+names[line.i]+' '+line.size);
    b.onclick=()=>{line.qty+=delta;if(!line.qty)cart.delete(key);drawBag();update();($('[data-key="'+key+delta+'"]')||$('.booking-intro a')).focus({preventScroll:true})};
    if(delta<0)add(info,'span',String(line.qty));
   }
  }
  $('.delivery').hidden=!cart.size;
 }
 function summary(){
  let lines=[],detail=[],when="",total='',valid=true,partyTotal=0;
  if(kind==='veloc'){
   let sum=0,count=0;
   for(const {i,size,qty} of cart.values()){lines.push(qty+' × '+names[i]+' / '+size+' · '+money(prices[i]*qty));sum+=prices[i]*qty;count+=qty}
   $('.quantity').textContent='('+count+')';valid=count>0;
   detail=[[t('Subtotaal','Subtotal'),money(sum)],[t('Levering','Delivery'),idx('delivery')?money(39):t('Gratis','Free')]];
   lines.push(label('delivery'));total=valid?t('Totaal ','Total ')+money(sum+idx('delivery')*39):t('Nog geen fietsen','No bikes selected');
  }else if(kind==='apex'){
   const chosen=repairs.filter(r=>r.checked);valid=chosen.length>0;
   lines=chosen.map(r=>r.parentElement.querySelector('span').textContent+' · '+r.parentElement.querySelector('b').textContent);
   detail=chosen.map(r=>[r.parentElement.querySelector('span').textContent,r.parentElement.querySelector('b').textContent]);
   const cost=r=>Number(r.parentElement.querySelector('[data-cost]').dataset.cost);
   const fixed=chosen.filter(r=>r!==repairs[2]).reduce((sum,r)=>sum+cost(r),0);
   const variable=repairs[2].checked?cost(repairs[2]):0;
   const order=$('.work-order');order.replaceChildren();order.hidden=!valid;
   if(fixed)row(order,t('Vast bedrag','Fixed price'),money(fixed));
   if(variable)row(order,t('Voertuigafhankelijk','Vehicle dependent'),t('vanaf ','from ')+money(variable));
   const explanation=variable?t('Olie en filters verschillen per auto. We bevestigen eerst de prijs.','Oil and filters vary by car. The workshop confirms the price first.'):'';
   const approval=idx('approval')?t('Je ontvangt eerst een schriftelijke offerte.','Get a written quote before any extra work.'):t('Meerwerk begint pas na je akkoord.','Extra work needs your approval.');
   const loan=idx('transport')===2?t('De leenfiets is op aanvraag.','The loan bike is subject to availability.'):'';
   const note=[explanation,approval,loan].filter(Boolean).join(' ');
   add(order,'p',note);
   lines.push(label('transport'),label('approval'),note);
   all('#quote input').forEach((input,i)=>input.checked=repairs[i].checked);
   $('.amount').textContent=(variable?t('Vanaf ','From '):'')+money(fixed+variable);
   $('#continue').disabled=!valid;
   $('.reason').textContent=!valid?t('Kies minstens één service.','Select at least one service.'):
     [repairs[3].checked?t('Inclusief aircocontrole (€35).','Includes air conditioning check (€35).'):'',explanation].filter(Boolean).join(' ');
   total=valid?t('Indicatie ','Estimate ')+(variable?t('vanaf ','from '):'')+money(fixed+variable):t('Kies minstens één service','Select at least one service');
  }else{
   valid=!!checked('time')&&!checked('time').disabled;
   when=valid?format(day,{dateStyle:'full'})+' · '+label('time'):'';
   if(kind==='nora'){
    const i=idx('item'),extra=idx('extra');
    if(valid){
     const end=minutesOf(label('time'))+duration();
     when+='–'+String(Math.floor(end/60)).padStart(2,'0')+':'+String(end%60).padStart(2,'0');
    }else when=t('Geen tijd past. Kies een andere dag of een latere eindtijd.','No visit fits. Try another day or a later finish time.');
    lines.push(all('#menu li')[i].dataset.look,when,label('stylist'),label('extra'));
    if(finish.value)lines.push(t('Uiterlijk klaar om ','Finish by ')+finish.value);
    detail=[[names[i],money(prices[i])]];if(extra)detail.push([t('Hoofdmassage','Scalp massage'),money(18)]);
    total=names[i]+' · '+duration()+' min · '+money(prices[i]+extra*18);
   }else{
    const guests=idx('guests')+1,sum=[...dishes].reduce((s,i)=>s+prices[i],0);
    detail=[...dishes].sort().map(i=>[names[i],money(prices[i])]);
    partyTotal=sum*guests;
    const seating=[
     t('Bij het raam kijk je uit op de straat.','A window table looks out onto the street.'),
     t('Aan de bar zit je naast elkaar met zicht op de keuken.','Sit side by side at the counter overlooking the kitchen.'),
     t('In de salon zit je samen rond één tafel.','Gather around one table in the dining room.')
    ][idx('table')];
    $('.seating-note').textContent=seating+' '+t('We bevestigen de plek apart.','Seating is confirmed separately.');
    $('.table-total').textContent=sum?money(partyTotal)+t(' voor ',' for ')+guests+t(' excl. drankjes',' excl. drinks'):t('Alleen een tafel','Table only');
    lines.push(when,t('Gasten','Guests')+' · '+guests,t('Voorkeur · ','Preference · ')+label('table')+t(' (nog te bevestigen)',' (subject to availability)'),...detail.map(pair=>pair.join(' · ')));
    total=sum?money(sum)+t(' per persoon · ',' per guest · ')+money(sum*guests)+t(' exclusief drankjes',' excluding drinks'):t('Alleen een tafel','Table only');
   }
  }
  return {lines,total,valid,detail,when,partyTotal};
 }
 function update(){
  const s=summary();$('.estimate').textContent=s.total;if(kind!=='lardo')$('.selection').textContent=s.total;$('.submit').disabled=!s.valid;
  if(kind==='nora')showLook(idx('item'));
  if(kind==='lardo'){
   const note=$('.meal-note'),guests=idx('guests')+1;
   note.hidden=!dishes.size;
   note.textContent=dishes.size?t('Menu voor '+guests+' · '+money(s.partyTotal)+' · Je bestelt aan tafel','Menu for '+guests+' · '+money(s.partyTotal)+' · Order at the table'):'';
  }
  const breakdown=$('.breakdown');breakdown.replaceChildren();
  breakdown.hidden=!s.valid||!s.detail.length;
  for(const [key,value] of s.detail)row(breakdown,key,value);
  if($('.when'))$('.when').textContent=timeNotice+s.when;
  if(kind==='lardo')$('.full-menu').textContent=dishes.size===prices.length?t('Wis menu','Clear menu'):t('Kies alle drie de gangen · ','Select all three courses · ')+money(prices.reduce((a,b)=>a+b,0));
  buttons.forEach((b,i)=>{
   if(kind==='veloc')return;
   const on=kind==='lardo'?dishes.has(i):kind==='apex'?repairs[i].checked:idx('item')===i;
   b.setAttribute('aria-pressed',String(on));
   all('.course')[i]?.setAttribute('aria-pressed',String(on));
   b.textContent=on?(kind==='nora'?t('Plan afspraak →','Plan visit →'):t('Verwijder −','Remove −')):b.dataset.original;
  });
 }
 buttons.forEach((b,i)=>{
  b.dataset.original=b.textContent;
  b.onclick=()=>{
   edit();
   if(kind==='lardo'){if(dishes.has(i))dishes.delete(i);else dishes.add(i)}
   if(kind==='nora'){all('[name=item]')[i].checked=true;calendar();schedule(false)}
   if(kind==='apex')repairs[i].checked=!repairs[i].checked;
   if(kind==='veloc'){
    const size=label('size'+i),key=i+size,line=cart.get(key)||{i,size,qty:0};
    line.qty++;cart.set(key,line);drawBag();
   }
   update();if(['veloc','nora'].includes(kind))focus($('#book'));
  };
 });
 // The arrow controls only browse. A course button also updates the dinner plan.
 function photo(img,src,alt){
  if(img.getAttribute('src')===src)return;
  img.src=src;img.alt=alt;
  if(img.animate&&window.matchMedia('(prefers-reduced-motion: no-preference)').matches){
   img.getAnimations().forEach(a=>a.cancel());
   img.animate([{opacity:.55},{opacity:1}],{duration:230,easing:'ease-out'});
  }
 }
 function showLook(i){
  const item=all('#menu li')[i].dataset;
  const panel=$('.context');
  if(panel.dataset.active===String(i))return;
  panel.dataset.active=i;
  $('.front section h2').textContent=item.look;
  $('#info').textContent=item.info;
  photo($('#portrait'),item.photo,item.look);
  photo($('.texture img'),item.detail,'');
  $('.texture img').toggleAttribute('data-zoom',i===1);
  panel.replaceChildren();panel.hidden=false;
  const thumbnail=add(panel,'img','');thumbnail.src=item.photo;thumbnail.alt='';
  add(panel,'span',item.look);
 }
 const courses=all('.course');
 let dish=1;
 function showDish(n){
  dish=(n+courses.length)%courses.length;
  courses.forEach((b,i)=>b.classList.toggle('current',i===dish));
  photo($('#dish'),courses[dish].dataset.photo,names[dish]);
 }
 courses.forEach((el,i)=>el.onclick=()=>{showDish(i);buttons[i].click()});
 all('.turn button,.flip button').forEach((button,j)=>button.onclick=()=>{
  const delta=j?1:-1;
  if(kind==='lardo')return showDish(dish+delta);
  edit();schedule(false);
  all('[name=item]')[(idx('item')+delta+buttons.length)%buttons.length].checked=true;
  calendar();update();
 });
 if(kind==='apex'){
  all('#quote input').forEach((box,i)=>box.onchange=()=>{edit();repairs[i].checked=box.checked;update()});
  $('#continue').onclick=()=>{edit();focus($('#book'))};
 }

 if(kind==='lardo')$('.full-menu').onclick=()=>{edit();if(dishes.size===prices.length)dishes.clear();else buttons.forEach((_,i)=>dishes.add(i));update()};
 if(kind==='veloc'){
  $('.ride').onclick=()=>$('.route').click();
  drawBag();buttons.forEach(b=>b.removeAttribute('aria-pressed'));
  const tabs=all('.model'),rows=all('#menu li');
  function display(i){tabs.forEach((b,j)=>{b.setAttribute('aria-pressed',String(i===j));rows[j].hidden=i!==j})}
  tabs.forEach((b,i)=>b.onclick=()=>display(i));display(0);
  all('.route').forEach(b=>b.onclick=()=>{
   const i=Number(b.dataset.model);
   display(i);focus(rows[i]);
  });
 }
 form.onchange=e=>{
  if(['stylist','finish','item','extra'].includes(e.target.name))calendar();
  if(e.target.name==='time')timeNotice='';
  update();
 };
 // Keep one alternative in this fictional tab. No storage or personal details.
 const compare=$('#compare-edit'),comparison=$('.comparison');
 let alternative;
 const restore=add(form,'button',t('Eerdere keuze terugzetten','Restore saved option'));
 restore.type='button';restore.className='restore';restore.hidden=true;
 const inputs=all('input[type=radio],input[type=checkbox]');
 function snapshot(current=summary()){
  return {summary:current,week,day,finish:finish?.value,checked:inputs.map(el=>el.checked),
   dishes:[...dishes],cart:[...cart].map(([key,line])=>[key,{...line}]),
   model:all('.model').findIndex(el=>el.getAttribute('aria-pressed')==='true')};
 }
 function swap(){
  const saved=alternative;
  if(!saved)return;
  const current=summary();
  alternative=current.valid?snapshot(current):null;
  restore.hidden=!alternative;
  inputs.forEach((el,i)=>el.checked=saved.checked[i]);
  week=saved.week;day=saved.day;
  if(finish){finish.value=saved.finish;schedule(true)}
  if($('.calendar')){calendar();timeNotice=''}
  dishes.clear();saved.dishes.forEach(i=>dishes.add(i));
  if(kind==='veloc'){
   cart.clear();saved.cart.forEach(([key,line])=>cart.set(key,line));
   all('.model')[saved.model].click();drawBag();
  }
  update();form.requestSubmit();
 }
 restore.onclick=swap;
 compare.onclick=()=>{
  alternative=snapshot();restore.hidden=false;
  edit();
  focus(kind==='veloc'||kind==='lardo'?$('#menu'):form);
 };
 form.onsubmit=e=>{
  e.preventDefault();const s=summary();if(!s.valid)return;
  const image=$('.receipt-head img');
  if(kind==='veloc')image.src=all('#menu li img')[cart.values().next().value.i].src;
  if(kind==='nora')image.src=$('#portrait').src;
  if(kind==='lardo')image.src=dishes.size?courses[[...dishes][0]].dataset.photo:$('#about img').src;
  form.hidden=true;review.hidden=false;confirm.hidden=false;out.replaceChildren();
  compare.hidden=false;
  comparison.hidden=!alternative;
  if(alternative){
   comparison.replaceChildren();
   add(comparison,'small',t('EERDERE KEUZE','SAVED OPTION'));
   for(const line of alternative.summary.lines)add(comparison,'span',line);
   add(comparison,'strong',alternative.summary.total);
   const use=add(comparison,'button',t('Kies deze optie','Use this option'));
   use.type='button';use.onclick=swap;
  }
  add(out,'small',t('OVERZICHT · DEMO','REVIEW · DEMO'));
  add(out,'h3',captions[0]);
  s.lines.forEach(line=>add(out,'span',line));add(out,'strong',s.total);focus(review);
 };
 $('#edit').onclick=()=>{edit();focus(form)};
 confirm.onclick=()=>{
  compare.hidden=true;comparison.hidden=true;confirm.hidden=true;out.querySelector('small').textContent=t('DEMO AFGEROND','DEMO COMPLETE');
  out.querySelector('h3').textContent=captions[1];add(out,'p',captions[2]);$('#restart').hidden=false;
  add(out,'p',t('Er is niets verzonden, geboekt of betaald.','Nothing was sent, booked or charged.'));focus(review);
 };
 $('#restart').onclick=()=>{
  alternative=undefined;restore.hidden=true;comparison.replaceChildren();edit();form.reset();dishes.clear();cart.clear();week=0;day=0;
  if(kind==='nora')schedule(false);
  if(kind==='lardo')showDish(1);
  if($('.calendar')){calendar();timeNotice=''}
  if(kind==='veloc'){all('li input').forEach(x=>x.checked=x.defaultChecked);$('.model').click();drawBag()}
  out.replaceChildren();update();focus($('#menu'));
 };
 all('a[href^="#"]').forEach(a=>a.onclick=e=>{
  const target=document.getElementById(a.getAttribute('href').slice(1));
  if(!target)return;
  e.preventDefault();
  if(kind==='nora'&&a.closest('.front')&&target.id==='book'){edit();schedule(false)}
  if(window===window.top&&location.protocol!=='about'&&a.hash!==location.hash){
   try{history.pushState(null,'',a.hash)}catch{ /* Sandboxed preview */ }
  }
  focus(target)
 });
 window.addEventListener('popstate',()=>focus(document.getElementById(location.hash.slice(1))||$('#top')));
 window.addEventListener('message',e=>{
  if(e.source!==parent)return;
  if(e.data==='flow-tour-menu')focus($('#menu'));
  if(e.data==='flow-tour-book')focus($('#book'));
 });
 document.addEventListener('keydown',e=>{if(e.key==='Escape')parent.postMessage('flow-close','*')});
 update();
})();
