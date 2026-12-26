// Reserve the full layout while deferring the lower homepage artwork.
;(() => {
  const sections=document.querySelectorAll('.home .order-story,.home .studio-offers,.home .setup,.home .letter');
  if(!sections.length)return;
  function showPlan(){
    const plan=document.getElementById(location.hash.slice(1));
    if(plan?.matches('.studio-offers .ft-plan'))plan.open=true;
  }
  showPlan();
  window.addEventListener('hashchange',showPlan);
  if(!window.IntersectionObserver){
    for(const section of sections)section.classList.add('art-ready');
    return;
  }
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting){
      entry.target.classList.add('art-ready');
      observer.unobserve(entry.target);
    }
  },{rootMargin:'96px'});
  for(const section of sections)observer.observe(section);
})();

;(() => {
  const panel=document.querySelector('#budget.ft-budget');
  if(!panel)return;
  const period=panel.querySelector('select');
  const format=new Intl.NumberFormat(document.documentElement.lang==='nl'?'nl-NL':'en-GB');
  function update(){
    panel.querySelector('h3 span').textContent=period.selectedOptions[0].textContent;
    for(const row of panel.querySelectorAll('[data-monthly]')){
      const total=Number(row.dataset.once)+Number(row.dataset.monthly)*Number(period.value);
      row.querySelector('output').textContent='€'+format.format(total);
    }
  }
  period.onchange=update;
  window.addEventListener('pageshow',update);
  update();
  period.parentElement.hidden=false;
})();

;(() => {
  const nl=document.documentElement.lang==='nl';
  const demo=document.querySelector('.rx-case');
  if(demo){
    const choices=demo.querySelectorAll('button[data-case]');
    for(const choice of choices)choice.addEventListener('click',()=>{
      for(const button of choices)button.setAttribute('aria-pressed',String(choice===button));
      for(const panel of demo.querySelectorAll('[data-panel]'))panel.hidden=panel.dataset.panel!==choice.dataset.case;
    });
    demo.querySelector('.rx-tabs').hidden=false;
  }
  const box=document.querySelector('.rx-roi');
  if(!box)return;
  const inputs=[...box.querySelectorAll('input')],outputs=box.querySelectorAll('output');
  const message=box.querySelector('[role=status]');
  const summary=box.querySelector('[data-explanation]');
  const group=new Intl.NumberFormat(nl?'nl-NL':'en-GB');
  const amount=new Intl.NumberFormat(nl?'nl-NL':'en-GB',{maximumFractionDigits:2});
  function validationHint(input){
    const {badInput,valueMissing,rangeUnderflow,rangeOverflow,stepMismatch}=input.validity;
    if(badInput)return nl?'Vul een getal in.':'Enter a number.';
    if(valueMissing)return nl?'Vul dit veld in.':'Fill in this field.';
    if(rangeUnderflow || rangeOverflow){
      const min=amount.format(Number(input.min)),max=amount.format(Number(input.max));
      return nl?'Vul een getal in van '+min+' tot en met '+max+'.':'Enter a number from '+min+' to '+max+'.';
    }
    if(stepMismatch && input.step==='1')return nl?'Vul een heel getal in.':'Enter a whole number.';
    return nl?'Gebruik maximaal twee decimalen.':'Use at most two decimal places.';
  }
  const update=()=>{
    for(const input of inputs)input.setAttribute('aria-invalid',String(!input.validity.valid));
    const error=inputs.find(el=>!el.validity.valid);
    message.hidden=!error;
    summary.hidden=!!error;
    const roi=box.querySelector('[data-return]');
    roi.hidden=!!error;
    if(error){
      message.textContent=error.parentElement.textContent.trim()+' · '+validationHint(error);
      outputs.forEach(o=>o.textContent='—');
      return;
    }
    message.textContent='';
    const [order,margin,extra,costs]=inputs.map(i=>i.valueAsNumber);
    // Compare integer cents and hundredths of one percent to avoid rounding up at break-even.
    const overhead=(Number(box.dataset.fee)*100+Math.round(costs*100))*10000;
    const perOrder=Math.round(order*100)*Math.round(margin*100);
    const net=(extra*perOrder-overhead)/1000000;
    roi.textContent=(nl?'Geschat rendement':'Estimated ROI')+' · '+amount.format(net*100/(overhead/1000000))+'%';
    outputs[0].textContent=group.format(Math.ceil(overhead/perOrder));
    const count=outputs[0].textContent;
    const value='€'+amount.format(order);
    const pct=amount.format(margin)+'%';
    const monthly='€'+amount.format(overhead/1000000);
    summary.textContent=nl
      ? 'Bij een bestelwaarde van '+value+' en een marge van '+pct+' dek je de maandkosten van '+monthly+' met '+count+' extra '+(count==='1'?'bestelling.':'bestellingen.')
      : 'At '+value+' per order and a '+pct+' contribution margin, you need '+count+' extra '+(count==='1'?'order':'orders')+' to cover '+monthly+' in monthly costs.';
    outputs[1].textContent=(net<0?'−':'')+'€'+amount.format(Math.abs(net));
  };
  box.addEventListener('input',update);
  window.addEventListener('pageshow',update);
  update();
  box.querySelector('.rx-fields').hidden=false;
})();
