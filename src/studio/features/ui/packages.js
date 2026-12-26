if (FLOW_PAGE === 'packages') {
  // Let the glass stack follow a horizontal swipe. The radios still own package
  // selection, support choices and the URL. Vertical gestures belong to the page.
  ;(() => {
    const options = [...document.querySelectorAll('.offer-picker input[name=bundle]')]
    if (options.length < 2) return
    const motion = matchMedia('(prefers-reduced-motion:no-preference)')
    for (const stack of document.querySelectorAll('.offer-panels .glass-layers')) {
      let drag
      stack.addEventListener('pointerdown', (e) => {
        if (!e.isPrimary || e.button !== 0) return
        drag = { id: e.pointerId, x: e.clientX, y: e.clientY, last: e.clientX, time: e.timeStamp, speed: 0 }
      })
      stack.addEventListener('pointermove', (e) => {
        if (drag?.id !== e.pointerId) return
        const dx = e.clientX - drag.x,
          dy = e.clientY - drag.y
        if (!drag.active) {
          if (Math.abs(dy) > 7 && Math.abs(dy) > Math.abs(dx)) {
            drag = null
            return
          }
          if (Math.abs(dx) < 7) return
          drag.active = true
          stack.setPointerCapture(e.pointerId)
        }
        drag.speed = (e.clientX - drag.last) / Math.max(e.timeStamp - drag.time, 1)
        drag.time = e.timeStamp
        drag.last = e.clientX
        stack.style.translate = dx + 'px 0'
      })
      function settle(e) {
        // Moving capture to the SVG releases the child path that first received the touch.
        if (drag?.id !== e.pointerId || (e.type === 'lostpointercapture' && e.target !== stack)) return
        const d = drag
        drag = null
        if (!d.active) return
        const dx = d.last - d.x
        stack.style.translate = ''
        if (
          e.type === 'pointerup' &&
          (Math.abs(dx) > 44 || (e.timeStamp - d.time < 80 && Math.abs(d.speed) > 0.52))
        ) {
          const i = options.findIndex((input) => input.checked)
          options[(i + (dx < 0 ? 1 : -1) + options.length) % options.length].click()
        } else if (motion.matches) {
          stack.animate([{ translate: dx + 'px 0' }, { translate: '0px 0' }], {
            duration: 155,
            easing: 'ease-out',
          })
        }
      }
      for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'])
        stack.addEventListener(type, settle)
    }
    const cue = document.createElement('span')
    cue.className = 'stack-hint'
    cue.textContent =
      document.documentElement.lang === 'nl'
        ? '↔  Veeg om pakketten te vergelijken'
        : '↔  Swipe to compare packages'
    document.querySelector('.offer-picker').after(cue)
  })()
}
