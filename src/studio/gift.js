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
})();
