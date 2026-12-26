export function installDialog() {
  const panel = document.querySelector('#project');
  panel?.addEventListener('startbrief', ({detail})=>{
    const notes=panel.querySelector('.folio-selection');
    if(!notes)return;
    notes.textContent=detail.text;
    notes.hidden=!detail.text;
    if(detail.inline)return;
    panel.scrollIntoView({block:'start'});
    panel.querySelector('.choose-call')?.focus({preventScroll:true});
  });
  const triggers = document.querySelectorAll('[data-book-inline],[data-call],button[data-schedule],a.book-call[target="_blank"]');
  if (!triggers.length) return;
  const lang = document.documentElement.lang;
  const t = (nl,en) => lang === 'nl' ? nl : en;
  const dialog = document.createElement('dialog');
  dialog.className = 'call-dialog';
  dialog.setAttribute('aria-labelledby','call-title');
  const el = selector => dialog.querySelector(selector);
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
        <a class="rx-mail" href="mailto:info@flowtus.net">info@flowtus.net</a><div><button type="button" class="call-refresh">${t('Tijden vernieuwen','Refresh times')}</button></div>
      </details>
      <div class="call-links">
        <a class="call-live" target="_blank" rel="noopener noreferrer">${t('Open Cal.com','Open Cal.com')} ↗</a>
        <a class="call-write" href="/${lang}/privacy">${t('Privacy bij boeken', 'Booking privacy')}</a>
      </div>`;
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

}
