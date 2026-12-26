;(() => {
  const triggers = document.querySelectorAll('[data-book-inline],[data-call],button[data-schedule],a.book-call[target="_blank"]');
  if (!triggers.length) return;
  const lang = document.documentElement.lang;
  const t = (nl,en) => lang === 'nl' ? nl : en;
  const dialog = document.createElement('dialog');
  dialog.className = 'call-dialog';
  dialog.setAttribute('aria-labelledby','call-title');
  const el = selector => dialog.querySelector(selector);
  const project=document.querySelector('form[data-project]');
  function open(trigger) {
    const opener=trigger.closest('nav')?document.querySelector('.toggle'):trigger;
    dialog.returnValue='';
    dialog.onclose=()=>{if(dialog.returnValue!=='brief')opener.focus({preventScroll:true})};
    dialog.showModal();
  }

  // Keep the provider isolated from the brief. Only load it after a booking click.
  const live=document.querySelector('button[data-schedule]')?.dataset.schedule ||
    document.querySelector('a.book-call[target="_blank"]')?.href;
  if(live){
    const event=new URL(live);
    if(event.origin!=='https://cal.com' || event.username || event.password || event.search || event.hash || !/^\/[A-Za-z0-9_-]+\/[A-Za-z0-9_-]+\/?$/.test(event.pathname))return;
    dialog.classList.add('call-hosted');
    dialog.innerHTML=`
      <div class="call-top">
        <span class="instrument" data-art="calendar" aria-hidden="true"></span>
        <div><h2 id="call-title">${t('Plan een gesprek','Book a call')}</h2>
          <p>${t('20 minuten · via Cal.com','20 minutes · via Cal.com')}</p>
        </div>
        <button type="button" class="call-close" aria-label="${t('Sluiten','Close')}" autofocus>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
        </button>
      </div>
      <div class="call-booker">
        <p role="status">${t('Beschikbare tijden laden…','Loading available times…')}</p>
      </div>
      <div class="call-mobile" hidden>
        <h3>${t('Kies een tijd op Cal.com','Choose a time on Cal.com')}</h3>
        <p>${t('Open de agenda in een nieuw tabblad voor het volledige overzicht. Je kunt ons ook mailen.','Open the full calendar in a new tab or email us directly.')}</p>
        <a class="ft-action ft-fill" target="_blank" rel="noopener noreferrer" href="${live}">${t('Open de agenda','Open calendar')} ↗</a>
        <a class="rx-mail" href="mailto:info@flowtus.net">info@flowtus.net</a>
      </div>
      <details class="call-help">
        <summary>${t('Hulp bij het boeken','Booking help')}</summary>
        <p>${t('Geen tijden in beeld? Vernieuw de agenda. Fout na het boeken? Controleer eerst je e-mail en agenda. Heb je al een bevestiging? Dan ben je klaar. Kies anders een nieuwe tijd.',
          'Calendar missing? Refresh the times. Error after booking? Check your email and calendar first. If you have a confirmation, you’re all set. Otherwise, try another time.')}</p>
        <a class="rx-mail" href="mailto:info@flowtus.net">info@flowtus.net</a><div><button type="button" class="call-refresh">${t('Tijden vernieuwen','Refresh times')}</button>
        <a class="call-live" target="_blank" rel="noopener noreferrer">${t('Open Cal.com','Open Cal.com')} ↗</a></div>
      </details>
      <a class="call-write" href="${project?'#project':'/'+lang+'/#project'}">${t('Liever schrijven?', 'Prefer to write?')}</a>`;
    document.body.append(dialog);
    const booker=el('.call-booker'),help=el('.call-help');
    el('.call-close').onclick=()=>dialog.close();
    el('.call-write').onclick=()=>dialog.close('brief');
    el('.call-live').href=live;
    let slow;
    const loadCalendar=()=>{
      help.open=false;
      const narrow=window.matchMedia('(max-width:760px)').matches;
      el('.call-mobile').hidden=!narrow;
      booker.hidden=help.hidden=narrow;
      if(narrow)return;
      const frame=document.createElement('iframe');
      frame.title=t('Kies een tijd via Cal.com','Choose a time with Cal.com');
      frame.referrerPolicy='no-referrer';
      frame.setAttribute('sandbox','allow-forms allow-scripts allow-same-origin allow-popups');
      frame.src=event.origin+event.pathname.replace(/\/$/,'')+'?theme=light&layout=month_view&lang='+lang;
      const status=el('.call-booker p');
      status.hidden=false;
      clearTimeout(slow);
      // A stalled frame shouldn't cover the picker or leave visitors without a next step.
      slow=setTimeout(()=>{
        status.hidden=true;
        help.open=true;
      },12000);
      frame.onload=()=>{
        if(!frame.isConnected)return;
        clearTimeout(slow);
        status.hidden=true;
      };
      booker.querySelector('iframe')?.remove();
      booker.append(frame);
    };
    window.matchMedia('(max-width:760px)').addEventListener('change',()=>{
      if(!dialog.open)return;
      clearTimeout(slow);
      booker.querySelector('iframe')?.remove();
      loadCalendar();
    });
    el('.call-refresh').onclick=()=>{loadCalendar();el('.call-close').focus()};
    dialog.addEventListener('close',()=>{
      clearTimeout(slow);
      booker.querySelector('iframe')?.remove();
    });
    for(const trigger of triggers){
      trigger.setAttribute('aria-haspopup','dialog');
      trigger.addEventListener('click',e=>{
        if(trigger.matches('a') && (e.metaKey||e.ctrlKey||e.shiftKey||e.altKey))return;
        e.preventDefault();
        open(trigger);
        loadCalendar();
      });
    }
    return;
  }

})();

;(() => {
  const panel = document.querySelector('#project');
  panel?.addEventListener('startbrief', ({detail}) => {
    const notes = panel.querySelector('.folio-selection');
    notes.textContent = detail.text;
    notes.hidden = !detail.text;
    if(detail.inline)return;
    panel.scrollIntoView({block:'start'});
    panel.querySelector('.choose-call').focus({preventScroll:true});
  });
  const privacy = document.querySelector('.call-hosted .call-write');
  if (privacy) {
    const lang = document.documentElement.lang;
    privacy.href = '/' + lang + '/privacy';
    privacy.textContent = lang==='nl' ? 'Privacy bij boeken' : 'Booking privacy';
  }
})();

;(() => {
  const panel = document.querySelector('.call-checklist');
  if (!panel) return;
  const meter = panel.querySelector('progress');
  const count = panel.querySelector('output');
  function update(){
    meter.value = panel.querySelectorAll('input:checked').length;
    count.textContent = meter.value + (document.documentElement.lang === 'nl' ? ' van ' : ' of ') + meter.max;
  }
  panel.addEventListener('change', update);
  window.addEventListener('pageshow', update);
  update();
  panel.querySelector('.guide-meter').hidden = false;
})();

// This release has no write endpoint. Keep estimates on the page, including
// when the calendar is closed, refreshed or opened with the keyboard.
;(() => {
  const nl = document.documentElement.lang === 'nl';
  const t = (a,b) => nl ? a : b;
  const euro = n => '€'+n.toLocaleString(nl?'nl-NL':'en-GB');
  for(const panel of document.querySelectorAll('.offer-panels [data-bundle]')){
    const care=panel.querySelector('.support-choice input');
    const total=panel.querySelector('dl:last-of-type dd');
    const name=panel.querySelector('.bundle-copy .kicker').textContent;
    const link=panel.querySelector('.bundle-cost a');
    const setup=Number(panel.dataset.setup);
    const plan=panel.dataset.support;
    const update=()=>{
      const monthly=care.checked?Number(panel.dataset.fee):0;
      total.textContent=euro(setup+12*monthly);
      link.dataset.callNotes=name+' · '+t('vanaf ','from ')+euro(setup)+
        (monthly?' + '+plan+' '+euro(monthly)+t(' per maand',' per month'):t(' zonder onderhoud',' without support'))+
        ' · '+t('eerste jaar ','year one ')+total.textContent+t(' excl. btw',' excl. VAT');
    };
    care.addEventListener('change',update);
    window.addEventListener('pageshow',update);
    update();
    care.closest('label').hidden=false;
  }
  const dialog=document.querySelector('.call-hosted');
  // Only enable inputs after their pricing and handoff listeners are installed.
  for(const input of document.querySelectorAll('[data-pending-price]')){
    input.disabled=false;
    delete input.dataset.pendingPrice;
  }
  if(!dialog || !document.body.hasAttribute('data-flow-ui'))return;
  const details=document.createElement('details');
  details.className='call-notes';
  details.hidden=true;
  details.innerHTML=`<summary>${t('Je keuze','Your selection')}</summary>
    <div><p></p><button type="button">${t('Kopieer','Copy')}</button>
    <small role="status"></small></div>`;
  dialog.querySelector('.call-top').append(details);
  const note=details.querySelector('p');
  const status=details.querySelector('small');
  const hint=t('Alleen hier zichtbaar. Plak je keuze eventueel in de afspraak.',
    'Only visible here. You can paste this into the booking notes.');
  let revision=0;
  details.querySelector('button').onclick=async()=>{
    const current=revision;
    try{
      await navigator.clipboard.writeText(note.textContent);
      if(current===revision) status.textContent=t('Gekopieerd. Plak de tekst in je afspraak.', 'Copied. Paste into the booking notes.');
    }catch{
      if(current!==revision)return;
      window.getSelection()?.selectAllChildren(note);
      status.textContent=t('Kopieer de geselecteerde tekst zelf.', 'Copy the selected text manually.');
    }
  };
  document.addEventListener('click',e=>{
    const trigger=e.target.closest('a.book-call,[data-book-inline]');
    if(!trigger||!dialog.open)return;
    const estimate=trigger.closest('.estimate-panel');
    let text=trigger.dataset.callNotes;
    if(estimate){
      const amount=estimate.querySelector('[data-year]')?.textContent;
      text=estimate.querySelector('h3').textContent;
      if(amount)text+=' · '+t('eerste jaar ','year one ')+amount+t(' excl. btw',' excl. VAT');
    }else if(trigger.matches('[data-write],.choose-call')){
      text=document.querySelector('#project .folio-selection')?.textContent;
    }
    revision++;
    details.open=false;
    note.textContent=text||'';
    status.textContent=hint;
    details.hidden=!text;
  });
  const help=dialog.querySelector('.call-help');
  details.addEventListener('toggle',()=>{if(details.open)help.open=false});
  help.addEventListener('toggle',()=>{if(help.open)details.open=false});
})();
