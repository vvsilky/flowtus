;(() => {
  const F = flowChoice,
    { t, page, $, all, motion, put } = F
  if (!$('footer')) return
  // Only the selected, visible object participates in a cross-page transition.
  const dest = {
    website: '.web-scene .ed-object',
    services: '.service-picker',
    booking: '.discover-top .ed-object',
    webshop: '.discover-top .ed-object',
    care: '.division-top .maintenance',
    assist: '.ft-assist',
    connect: '.ft-connect',
    solutions: '.flow-scene ol',
    crm: '.cr-frame',
    products: '#cloud .cloud-art',
    intake: '.ft-intake',
  }
  function transfer(node, event) {
    if (!motion.matches || !node || node.getBoundingClientRect().width === 0 || !event.viewTransition) return
    node.style.viewTransitionName = 'flowtus-object'
    const clear = () => node.style.removeProperty('view-transition-name')
    event.viewTransition.finished.then(clear, clear)
  }
  let outgoing
  document.addEventListener(
    'click',
    (e) => {
      const a = e.target.closest('a[href]')
      outgoing = null
      if (!a || a.origin !== location.origin) return
      const slug = a.pathname.split('/').pop()
      if (!dest[slug]) return
      const target = a.closest('[data-key],.ed-feature,.project-spreads-row,.ed-console,.service-picker')
      if (target) outgoing = $('.instrument,.ed-stage,.project-spreads-photo,.ed-screen,.orbit', target)
    },
    true
  )
  addEventListener('pageswap', (e) => transfer(outgoing, e))
  addEventListener('pagereveal', (e) => {
    if (dest[page] && performance.getEntriesByType('navigation')[0]?.type === 'navigate')
      transfer($(dest[page]), e)
  })
  // Keep the full set of tap controls available even when scrolling animations are off.
  if (FLOW_PAGE === 'packages') {
    let active = true,
      frame
    const strip = $('.offer-panels')
    function clear() {
      all('.glass-layers>g').forEach((g) => g.style.removeProperty('translate'))
    }
    function flow() {
      frame = 0
      if (!active || !motion.matches || innerWidth > 850) {
        clear()
        return
      }
      const art = $('.bundle-panel:not([hidden]) .glass-layers')
      const rect = art.getBoundingClientRect(),
        progress = Math.max(0, Math.min(1, (innerHeight * 0.72 - rect.top) / Math.max(1, rect.height * 0.66)))
      all(':scope>g', art).forEach((g) => {
        const shift = parseFloat(g.style.getPropertyValue('--shift'))
        if (Number.isFinite(shift)) g.style.translate = '0 ' + shift * 0.48 * (1 - progress) + 'px'
      })
    }
    function stop() {
      active = false
      all('.glass-layers>g').forEach((g) => g.style.removeProperty('translate'))
    }
    function adjust() {
      if (!active || frame) return
      if (!motion.matches || innerWidth > 850) {
        if (adjust.visible) {
          clear()
          adjust.visible = false
        }
        return
      }
      adjust.visible = true
      frame = requestAnimationFrame(flow)
    }
    addEventListener('scroll', adjust, { passive: true })
    addEventListener('resize', adjust)
    motion.addEventListener('change', () => {
      if (!motion.matches) stop()
    })
    $('.at-explode').addEventListener('click', stop)
    strip.addEventListener('pointerdown', stop)
    $('.bundle-switch').addEventListener('change', adjust)
    adjust()
  }
  if (FLOW_PAGE === 'work') {
    const nav = $('.project-spreads-jump')
    const mast = $('.mast')
    function offset() {
      nav.parentNode.style.setProperty('--st-offset', mast.offsetHeight + 'px')
    }
    new ResizeObserver(offset).observe(mast)
    offset()
    const move = (n) => {
      const rows = all('.project-spreads-row'),
        i = rows.findIndex((el) => el.getBoundingClientRect().bottom > innerHeight * 0.36)
      const target = rows[Math.min(rows.length - 1, Math.max(0, i + n))]
      target.scrollIntoView({ block: 'start', behavior: motion.matches ? 'smooth' : 'instant' })
    }
    put(
      nav,
      `<div class="st-arrows"><button type="button" aria-label="${t(COPY.interfacePreviousConcept.en, COPY.interfacePreviousConcept.nl)}">←</button><button type="button" aria-label="${t(COPY.interfaceNextConcept.en, COPY.interfaceNextConcept.nl)}">→</button></div>`
    )
    const buttons = all('.st-arrows button')
    buttons.forEach((b, i) => (b.onclick = () => move(i ? 1 : -1)))
    let drag
    nav.addEventListener('pointerdown', (e) => {
      if (e.isPrimary && e.pointerType !== 'mouse' && !e.target.closest('button'))
        drag = { id: e.pointerId, x: e.clientX, y: e.clientY, last: e.clientX, at: e.timeStamp }
    })
    nav.addEventListener('pointermove', (e) => {
      if (drag?.id !== e.pointerId) return
      const dx = e.clientX - drag.x,
        dy = e.clientY - drag.y
      if (!drag.track && Math.abs(dy) > 7 && Math.abs(dy) > Math.abs(dx)) {
        drag = null
        return
      }
      if (Math.abs(dx) > 8 && !drag.track) {
        nav.setPointerCapture(e.pointerId)
        drag.track = true
      }
      if (!drag.track) return
      drag.v = (e.clientX - drag.last) / Math.max(1, e.timeStamp - drag.at)
      drag.last = e.clientX
      drag.at = e.timeStamp
      nav.style.translate = dx + 'px 0'
    })
    const end = (e) => {
      if (e.type === 'lostpointercapture' && e.target !== e.currentTarget) return
      if (drag?.id !== e.pointerId) return
      const a = drag
      drag = null
      nav.style.translate = ''
      if (
        a.track &&
        e.type === 'pointerup' &&
        (Math.abs(a.last - a.x) > 48 || (e.timeStamp - a.at < 80 && Math.abs(a.v) > 0.6))
      )
        move(a.last < a.x ? 1 : -1)
    }
    for (const evt of ['pointerup', 'pointercancel', 'lostpointercapture']) nav.addEventListener(evt, end)
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((ent) => {
          if (ent.isIntersecting) {
            ent.target.classList.add('st-seen')
            const rows = all('.project-spreads-row'),
              i = rows.indexOf(ent.target)
            buttons[0].disabled = i === 0
            buttons[1].disabled = i === 3
            all('a', nav).forEach((a) => a.toggleAttribute('data-current', a.hash === '#' + ent.target.id))
          }
        }),
      { rootMargin: '-26% 0px -44%' }
    )
    all('.project-spreads-row').forEach((row) => observer.observe(row))
  }
  const room = $('.live-room')
  if (FLOW_DEMOS && room) {
    const handle = $('.barline', room)
    let start
    handle.addEventListener('pointerdown', (e) => {
      if (!e.target.closest('button,a') && e.isPrimary) {
        start = e
        handle.setPointerCapture(e.pointerId)
      }
    })
    handle.addEventListener('pointermove', (e) => {
      if (start?.pointerId === e.pointerId && Math.abs(e.clientX - start.clientX) > 10)
        $('.house', room).style.translate = e.clientX - start.clientX + 'px 0'
    })
    for (const evt of ['pointerup', 'pointercancel', 'lostpointercapture'])
      handle.addEventListener(evt, (e) => {
        if (e.type === 'lostpointercapture' && e.target !== e.currentTarget) return
        if (start?.pointerId !== e.pointerId) return
        const x = e.clientX - start.clientX
        $('.house', room).style.translate = ''
        if (evt === 'pointerup' && Math.abs(x) > 46 && Math.abs(x) > Math.abs(e.clientY - start.clientY))
          $(x > 0 ? '.earlier' : '.later', room).click()
        start = null
      })
  }
})()
