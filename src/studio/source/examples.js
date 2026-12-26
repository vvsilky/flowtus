import { setArtwork } from '../features/ui/artwork'
import { checklist } from '../features/booking/checklist'
if (FLOW_PAGE === 'guide') checklist()
if (FLOW_PAGE === 'index' || FLOW_PAGE === 'work') {
  ;(() => {
    const wall = document.querySelector('.wideScene')
    if (wall && !document.querySelector('.viewer')) {
      const tabs = Array.from(wall.querySelectorAll('[data-place]')),
        panels = Array.from(wall.querySelectorAll('.project-copy'))
      let i = 0
      function pick(n, focus = false) {
        i = (n + tabs.length) % tabs.length
        tabs.forEach((tab, k) => {
          tab.setAttribute('aria-pressed', String(i === k))
          panels[k].hidden = k !== i
        })
        if (focus) tabs[i].focus({ preventScroll: true })
      }
      tabs.forEach((tab, k) => {
        tab.addEventListener('click', () => pick(k))
        tab.addEventListener('keydown', (e) => {
          if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
            e.preventDefault()
            pick(i + (e.key === 'ArrowRight' ? 1 : -1), true)
          }
        })
      })
      for (const b of wall.querySelectorAll('[data-step]')) b.onclick = () => pick(i + Number(b.dataset.step))
      for (const el of wall.querySelectorAll('.device-link')) {
        let point,
          last = -1000
        el.onpointerdown = (e) => {
          if (e.isPrimary && e.button === 0) point = { x: e.clientX, y: e.clientY, id: e.pointerId }
        }
        el.onpointermove = (e) => {
          if (point?.id !== e.pointerId) return
          const x = e.clientX - point.x,
            y = e.clientY - point.y
          if (Math.abs(y) > Math.abs(x) && Math.abs(y) > 8) {
            point = null
            return
          }
          if (Math.abs(x) > 8) {
            el.setPointerCapture(e.pointerId)
            el.style.translate = x * 0.32 + 'px 0'
          }
        }
        el.onpointerup =
          el.onpointercancel =
          el.onlostpointercapture =
            (e) => {
              if (e.type === 'lostpointercapture' && e.target !== e.currentTarget) return
              if (point?.id !== e.pointerId) return
              const delta = e.clientX - point.x
              point = null
              el.style.translate = ''
              if (Math.abs(delta) > 10) last = performance.now()
              if (Math.abs(delta) > 42 && e.type === 'pointerup') pick(i + (delta < 0 ? 1 : -1))
            }
        el.addEventListener('click', (e) => {
          if (e.detail && performance.now() - last < 400) e.preventDefault()
        })
      }
    }
    if (document.querySelector('.project-spreads')) {
      const id = new URLSearchParams(location.search).get('site')
      if (['lardo', 'veloc', 'nora', 'apex'].includes(id) && !location.hash)
        document.getElementById(id).scrollIntoView({ behavior: 'instant' })
    }
  })()
}
if (FLOW_DEMOS) {
  ;(() => {
    const $ = (s) => document.querySelector(s),
      nl = document.documentElement.lang === 'nl',
      t = (en, dutch) => (nl ? dutch : en)
    const stage = $('.opening-stage'),
      art = $('.sculpture')
    if (document.documentElement.classList.contains('porcelain')) {
      for (const a of document.querySelectorAll('.mast [hreflang],.mast .brand')) a.search = '?hero=white'
    }
    if (art && stage) {
      const fine = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
      let frame = 0,
        pointer
      function tilt(event) {
        pointer = event
        if (frame) return
        frame = requestAnimationFrame(() => {
          frame = 0
          const box = pointer && stage.getBoundingClientRect()
          const x = pointer ? ((pointer.clientX - box.left) * 2) / box.width - 1 : 0
          const y = pointer ? ((pointer.clientY - box.top) * 2) / box.height - 1 : 0
          for (const [k, v] of Object.entries({
            dx: x * 11 + 'px',
            dy: y * 10 + 'px',
            rx: -y * 5 + 'deg',
            ry: x * 7 + 'deg',
          }))
            art.style.setProperty('--' + k, v)
        })
      }
      stage.addEventListener('pointermove', (ev) => {
        if (fine.matches) tilt(ev)
      })
      stage.addEventListener('pointerleave', () => tilt(null))
      fine.addEventListener('change', () => tilt(null))
    }
    const links = [...document.querySelectorAll('a[data-open-site]')]
    if (!links.length) return
    const choices = ['lardo', 'veloc', 'nora', 'apex'],
      names = ['Lardo', 'Veloc', 'NÓRA', 'APEX']
    const room = document.createElement('dialog')
    room.className = 'live-room'
    room.setAttribute('aria-labelledby', 'concept-title')
    const symbol = (path) => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + path + '"/></svg>'
    room.innerHTML =
      '<div class="barline"><div><strong id="concept-title"></strong><small>' +
      t(COPY.interfaceFictionalDemo.en, COPY.interfaceFictionalDemo.nl) +
      '</small></div><div><button class="phone-view" type="button" aria-pressed="false">' +
      symbol('M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1ZM10 19h4') +
      '<span>' +
      t(COPY.interfacePhone.en, COPY.interfacePhone.nl) +
      '</span></button><button type="button" class="earlier" aria-label="' +
      t(COPY.interfacePreviousConcept.en, COPY.interfacePreviousConcept.nl) +
      '">' +
      symbol('M20 12H4m7-7-7 7 7 7') +
      '</button><button type="button" class="later" aria-label="' +
      t(COPY.interfaceNextConcept.en, COPY.interfaceNextConcept.nl) +
      '">' +
      symbol('M4 12h16m-7-7 7 7-7 7') +
      '</button><button class="dismiss" type="button" aria-label="' +
      t(COPY.interfaceCloseDemo.en, COPY.interfaceCloseDemo.nl) +
      '" autofocus><span>' +
      t(COPY.interfaceClose.en, COPY.interfaceClose.nl) +
      '</span>' +
      symbol('M5 5l14 14M19 5 5 19') +
      '</button></div></div><div class="house"><p role="status"></p></div>'
    document.body.append(room)
    const find = (s) => room.querySelector(s),
      house = find('.house'),
      status = find('[role=status]'),
      frames = new Map(),
      mode = find('.phone-view')
    let caller,
      index = 0
    function size(on) {
      room.classList.toggle('narrow', on)
      mode.setAttribute('aria-pressed', String(on))
      mode.querySelector('span').textContent = on
        ? t(COPY.interfaceFullWidth.en, COPY.interfaceFullWidth.nl)
        : t(COPY.interfacePhone.en, COPY.interfacePhone.nl)
    }
    function choose(next) {
      index = (next + choices.length) % choices.length
      const id = choices[index],
        name = names[index]
      find('strong').textContent = name
      for (const [key, f] of frames) f.hidden = key !== id
      const param =
        document.querySelector('[data-open-site="' + id + '"][data-options-key]')?.dataset.optionsKey || ''
      if (frames.has(id) && frames.get(id).dataset.preset !== param) {
        frames.get(id).remove()
        frames.delete(id)
      }
      if (!frames.has(id)) {
        status.textContent = t(COPY.interfaceOpening.en, COPY.interfaceOpening.nl) + name + '…'
        const f = document.createElement('iframe')
        f.setAttribute('sandbox', 'allow-scripts allow-forms')
        f.title = name + ' · ' + t(COPY.pagesInteractiveConcept.en, COPY.pagesInteractiveConcept.nl)
        f.dataset.preset = param
        f.src = '/samples/' + (nl ? 'nl' : 'en') + '/' + id + '.html' + param
        f.addEventListener('load', () => {
          if (!f.hidden) status.textContent = ''
        })
        frames.set(id, f)
        house.append(f)
      } else status.textContent = ''
    }
    function open(link, on) {
      const i = choices.indexOf(link.dataset.openSite)
      if (i < 0) return
      caller = link
      size(on)
      room.showModal()
      choose(i)
      find('.dismiss').focus({ preventScroll: true })
    }
    if (!room.showModal) return
    for (const link of links)
      link.addEventListener('click', (ev) => {
        if (ev.defaultPrevented || ev.metaKey || ev.ctrlKey || ev.altKey || ev.shiftKey) return
        ev.preventDefault()
        open(link, !!ev.target.closest('.cell,.ed-open') && matchMedia('(min-width:761px)').matches)
      })
    find('.earlier').onclick = () => choose(index - 1)
    find('.later').onclick = () => choose(index + 1)
    mode.onclick = () => size(!room.classList.contains('narrow'))
    find('.dismiss').onclick = () => room.close()
    room.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        choose(index + (e.key === 'ArrowLeft' ? -1 : 1))
      }
    })
    room.addEventListener('close', () => caller?.focus({ preventScroll: true }))
    window.addEventListener('message', (e) => {
      if (room.open && e.data === 'flow-close' && e.source === frames.get(choices[index])?.contentWindow)
        room.close()
    })
    const query = new URLSearchParams(location.search)
    if ($('.project-spreads') && query.get('view') === 'demo') {
      const el = links.find(
        (a) => a.dataset.openSite === query.get('site') && a.classList.contains('launch-site')
      )
      if (el) open(el, query.get('device') === 'phone')
    }
  })()
}
;(() => {
  const $ = (s, el = document) => el.querySelector(s),
    all = (s, el = document) => [...el.querySelectorAll(s)],
    nl = document.documentElement.lang === 'nl',
    t = (a, b) => (nl ? b : a)
  const motion = matchMedia('(prefers-reduced-motion:no-preference)'),
    locale = nl ? 'nl-NL' : 'en-GB',
    money = (n) => '€' + n.toLocaleString(locale)
  const page = document.body.dataset.page
  const go = (el, p) => {
    const a = $('[data-open-site]', el)
    a.dataset.optionsKey = '?' + new URLSearchParams({ pick: 0, ...p })
    a.search = a.dataset.optionsKey
  }
  function swap(img, name, dx = 0) {
    const src = '/art/' + name + '.webp'
    if (img.getAttribute('src') === src) return
    setArtwork(img, src)
    if (motion.matches)
      img.animate(
        [
          { opacity: 0.42, translate: dx + 'px 0' },
          { opacity: 1, translate: '0px 0' },
        ],
        { duration: 380, easing: 'ease-out' }
      )
  }
  const sal = t(COPY.interfaceCutColourCare.en, COPY.interfaceCutColourCare.nl)
  const fees = [65, 95, 35],
    mins = [60, 90, 30],
    bikes = [3290, 2190, 4790],
    looks = ['noracover', 'norab', 'noraa']
  if (FLOW_PAGE === 'work') {
    for (const area of all('.at-sample')) {
      const id = area.dataset.project,
        el = area.closest('section'),
        out = $('output', el),
        img = $('.project-spreads-photo img', el)
      let n = 0
      function change(evt) {
        let p = {}
        if (id === 'lardo') {
          const k = +$('#people').value
          out.textContent = money(42 * k)
          p.people = k - 1
        }
        if (id === 'veloc') {
          const k = +$('[name=bike]:checked').value
          p = { pick: k, frame: $('#frame').selectedIndex }
          out.textContent = money(bikes[k])
          if (evt) swap(img, 'veloc' + 'abc'[k], 50)
        }
        if (id === 'nora') {
          const e = +$('#massage').checked
          out.textContent = sal[n] + ' · ' + (mins[n] + 15 * e) + ' min · ' + money(fees[n] + 18 * e)
          p = { pick: n, extra: e }
          if (evt) swap(img, looks[n], evt.dx || 0)
        }
        if (id === 'apex') {
          const [a, b] = all('[name=repairChoice]').map((x) => +x.checked)
          out.textContent =
            (b ? t(COPY.interfaceFrom2.en, COPY.interfaceFrom2.nl) : '') + money(49 + a * 85 + b * 199)
          p = { r1: a, r2: b }
          if (evt) swap(img, b ? 'apexc' : a ? 'apexb' : 'apexcover')
        }
        if (evt || id === 'lardo') go(el, p)
        area.dispatchEvent(new CustomEvent('ftwork', { detail: p }))
      }
      area.addEventListener('change', change)
      change()
      if (id === 'nora' || id === 'veloc') {
        function browse(step) {
          if (id === 'veloc') {
            const list = all('[name=bike]')
            list[(list.findIndex((x) => x.checked) + step + 3) % 3].click()
            return
          }
          n = (n + step + 3) % 3
          change({ dx: step * 45 })
        }
        if (id === 'nora') {
          $('.view-next').onclick = () => browse(1)
          $('.view-prev').onclick = () => browse(-1)
        }
        const zone = $('.project-spreads-photo', el)
        let start = null,
          drag = false
        zone.style.touchAction = 'pan-y pinch-zoom'
        zone.ondragstart = () => false
        zone.addEventListener('pointerdown', (e) => {
          if (!e.isPrimary) return
          start = e
          drag = false
        })
        zone.addEventListener('pointermove', (e) => {
          if (!start || start.pointerId !== e.pointerId) return
          const dx = e.clientX - start.clientX
          if (!drag && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(e.clientY - start.clientY)) {
            drag = true
            zone.setPointerCapture(e.pointerId)
          }
          if (drag) img.style.translate = dx + 'px 0'
        })
        function settle(e) {
          if (!start) return
          if (e.type === 'lostpointercapture' && e.target !== e.currentTarget) return
          const dx = e.clientX - start.clientX
          img.style.translate = ''
          if (drag && Math.abs(dx) > 35 && e.type === 'pointerup') browse(dx < 0 ? 1 : -1)
          start = null
        }
        for (const name of ['pointerup', 'pointercancel', 'lostpointercapture'])
          zone.addEventListener(name, settle)
        zone.addEventListener(
          'click',
          (e) => {
            if (drag && e.detail) {
              e.preventDefault()
              e.stopPropagation()
              drag = false
            }
          },
          true
        )
      }
    }
  }
  if (FLOW_PAGE === 'website') {
    if ($('.at-compare')) {
      const range = $('.at-view input')
      range.oninput = () => {
        const v = +range.value
        $('.at-view').style.setProperty('--cut', v + '%')
        range.setAttribute(
          'aria-valuetext',
          v +
            t(COPY.interfaceBefore.en, COPY.interfaceBefore.nl) +
            (100 - v) +
            t(COPY.interfaceAfter.en, COPY.interfaceAfter.nl)
        )
        all('[data-reveal]').forEach((x) => x.setAttribute('aria-pressed', +x.dataset.reveal === v))
      }
      all('[data-reveal]').forEach(
        (b) =>
          (b.onclick = () => {
            range.value = b.dataset.reveal
            range.oninput()
          })
      )
      range.oninput()
    }
  }
  if (FLOW_PAGE === 'booking' || FLOW_PAGE === 'webshop') {
    if ($('.at-shop')) {
      const shop = $('.at-shop'),
        book = page === 'booking',
        out = $('output', shop)
      let day = 1,
        slot = 0
      const times = [570, 720, 930]
      const now = new Date(
        new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Amsterdam' }).format(new Date()) + 'T12:00:00'
      )
      const fmt = (m) => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0')
      function update() {
        const i = +$('[name=model]:checked').value
        if (book) {
          const ex = +$('#extra-time').checked,
            minutes = mins[i] + ex * 15
          all('.at-day button').forEach((b, j) => b.setAttribute('aria-pressed', day === j))
          all('.at-times button').forEach((b, j) => {
            b.disabled = j === day % 4
            b.setAttribute('aria-pressed', slot === j)
          })
          out.textContent =
            fmt(times[slot]) + ' – ' + fmt(times[slot] + minutes) + ' · ' + money(fees[i] + 18 * ex)
          go(shop, { pick: i, extra: ex, day, time: slot })
        } else {
          const ship = +$('[name=ship]:checked').value
          out.textContent = t(COPY.interfaceTotal.en, COPY.interfaceTotal.nl) + money(bikes[i] + ship * 39)
          go(shop, { pick: i, frame: $('#frame').selectedIndex, ship })
        }
        swap($('img', shop), book ? looks[i] : 'veloc' + 'abc'[i], 25)
      }
      if (book)
        for (const [key, n] of [
          ['day', 5],
          ['times', 3],
        ])
          for (let j = 0; j < n; j++) {
            const dt = new Date(now)
            dt.setDate(dt.getDate() + 1 + j)
            const btn = document.createElement('button')
            btn.type = 'button'
            btn.textContent =
              key === 'day'
                ? dt.toLocaleDateString(locale, { weekday: 'short', day: 'numeric' })
                : fmt(times[j])
            btn.onclick = () => {
              if (key === 'day') {
                day = j
                if (slot === day % 4) slot = slot === 0 ? 1 : 0
              } else slot = j
              update()
            }
            $('.at-' + key).append(btn)
          }
      shop.onchange = update
      update()
    }
  }
  if (FLOW_PAGE === 'connect' || FLOW_PAGE === 'intake') {
    if ($('.at-trace')) {
      const crm = page === 'connect',
        panel = $('.at-trace'),
        run = $('.at-action', panel),
        status = $('output', panel)
      const lines = crm
        ? t(
            COPY.interfaceADriverRequestsAServiceCreateOne.en,
            COPY.interfaceADriverRequestsAServiceCreateOne.nl
          )
        : t(COPY.interfaceAQuoteForANewKitchenSend.en, COPY.interfaceAQuoteForANewKitchenSend.nl)
      const original = lines.slice()
      let step = 0
      function draw() {
        const i = +$('[name=path]:checked').value,
          failed = crm && i === 2
        const [customer, job, owner, request, copy, assign] = flowChoice.crmStories[flowChoice.sector]
        if (crm) {
          const who = flowChoice.s.business == null ? 'Eva' : customer
          const colleague = flowChoice.s.business == null ? 'Sam' : owner
          const first =
            flowChoice.s.business == null
              ? t(COPY.interfaceADriverRequestsAService.en, COPY.interfaceADriverRequestsAService.nl)
              : request
          lines[0] = [
            first,
            t(COPY.interfaceCreateOneRecordFor.en, COPY.interfaceCreateOneRecordFor.nl) + who + '.',
            colleague + t(COPY.interfaceGetsATaskToCall.en, COPY.interfaceGetsATaskToCall.nl) + who + '.',
          ]
          lines[1] = [
            who + t(COPY.interfaceSendsMoreDetails.en, COPY.interfaceSendsMoreDetails.nl),
            t(COPY.interfaceMatchTheExistingRecord.en, COPY.interfaceMatchTheExistingRecord.nl),
            t(COPY.interfaceAddTheMessageToTheHistory.en, COPY.interfaceAddTheMessageToTheHistory.nl),
          ]
          lines[2] = [
            first,
            t(COPY.interfaceKeepTheRequestQueued.en, COPY.interfaceKeepTheRequestQueued.nl),
            t(COPY.interfaceNotify.en, COPY.interfaceNotify.nl) +
              colleague +
              t(COPY.interfaceAndRetryAfterRecovery.en, COPY.interfaceAndRetryAfterRecovery.nl),
          ]
        } else if (flowChoice.s.business != null) {
          const mode = [1, 2, 0, 1, 0, 2, 0][flowChoice.s.business]
          lines.splice(0, 3, ...original.map((a, j) => (j === mode ? [request, copy, assign] : a)))
        } else lines.splice(0, 3, ...original)
        const labels =
          crm && flowChoice.connections
            ? [...flowChoice.connections, t(COPY.interfaceTeam.en, COPY.interfaceTeam.nl)]
            : crm
              ? t(COPY.interfaceWebsiteCRMTeam.en, COPY.interfaceWebsiteCRMTeam.nl)
              : t(COPY.interfaceRequestReceiptFollowUp.en, COPY.interfaceRequestReceiptFollowUp.nl)
        all('.at-route>div').forEach((el, k) => {
          el.classList.toggle('at-active', step >= k)
          $('strong', el).textContent = labels[k]
          $('p', el).textContent = lines[i][k]
        })
        status.textContent =
          step === 3
            ? t(
                COPY.interfaceConnectionRestoredOneRecordOneTaskFor.en,
                COPY.interfaceConnectionRestoredOneRecordOneTaskFor.nl
              ) +
              (flowChoice.s.business == null ? 'Sam' : owner) +
              '.'
            : lines[i][step]
        run.textContent =
          step === 0
            ? t(COPY.interfaceSendExample.en, COPY.interfaceSendExample.nl)
            : step === 1
              ? t(COPY.interfaceSeeTheNextAction.en, COPY.interfaceSeeTheNextAction.nl)
              : step === 2 && failed
                ? t(COPY.interfaceRestoreAndRetry.en, COPY.interfaceRestoreAndRetry.nl)
                : t(COPY.interfaceStartAgain.en, COPY.interfaceStartAgain.nl)
      }
      panel.onchange = () => {
        step = 0
        draw()
      }
      run.onclick = () => {
        step = (step + 1) % (crm && $('[name=path]:checked').value === '2' ? 4 : 3)
        draw()
      }
      draw()
    }
  }
  const asks = all('[data-ask]')
  asks.forEach(
    (b, i) =>
      (b.onclick = () => {
        asks.forEach((a) => a.setAttribute('aria-pressed', a === b))
        all('.at-talk article').forEach((v, j) => (v.hidden = j !== i))
      })
  )
  asks[0]?.setAttribute('aria-pressed', true)
  if (FLOW_PAGE === 'packages' && $('.at-pack')) {
    const stack = $('.at-explode'),
      compare = $('.at-table'),
      grid = $('.at-pack>div')
    all('.glass-layers>g').forEach((g) => {
      const y = g.transform.baseVal.getItem(0).matrix.f
      g.style.setProperty('--shift', (390 - y) * 0.77 + 'px')
    })
    stack.onclick = () => {
      const stacked = $('.offer-panels').classList.toggle('at-stacked')
      stack.setAttribute('aria-pressed', stacked)
      stack.textContent = stacked
        ? t(COPY.interfaceSeparateLayers.en, COPY.interfaceSeparateLayers.nl)
        : t(COPY.interfaceStackLayers.en, COPY.interfaceStackLayers.nl)
    }
    compare.onclick = () => {
      grid.hidden = !grid.hidden
      compare.setAttribute('aria-expanded', !grid.hidden)
      compare.textContent = grid.hidden
        ? t(COPY.interfaceCompareAllThree.en, COPY.interfaceCompareAllThree.nl)
        : t(COPY.interfaceCloseComparison.en, COPY.interfaceCloseComparison.nl)
    }
  }
  if (FLOW_PAGE === 'costs' && $('.at-ratio')) {
    const paint = () => {
      const opt = $('[name=site-choice]:checked'),
        care = $('.estimate-tool input[type=checkbox]'),
        fee = +opt.dataset.fee,
        monthly = +opt.dataset.monthly || (care.checked ? +care.dataset.fee : 0)
      $('.at-ratio i').style.width = (100 * fee) / (fee + monthly * +$('[name=term]:checked').value) + '%'
    }
    $('.estimate-tool').addEventListener('change', paint)
    paint()
    addEventListener('pageshow', paint)
  }
  if (FLOW_PAGE === 'guide' && $('.at-checkresult')) {
    $('.call-checklist').addEventListener('change', () => {
      const next = $('.call-checklist input:not(:checked)')
      $('.at-checkresult').textContent = next
        ? t(COPY.interfaceNextCheck.en, COPY.interfaceNextCheck.nl) + next.nextElementSibling.textContent
        : t(
            COPY.interfaceAllFourChecksCompleteKeepTheTest.en,
            COPY.interfaceAllFourChecksCompleteKeepTheTest.nl
          )
    })
  }
  if (FLOW_PAGE === 'packages' && $('.at-pack')) {
    const root = $('.offer-panels')
    $('.at-explode').addEventListener('click', () => {
      const vis = all('.glass-layers').find((v) => v.getClientRects().length)
      if (vis && vis.getBoundingClientRect().top < 60)
        vis.scrollIntoView({ block: 'center', behavior: motion.matches ? 'smooth' : 'instant' })
    })
  }
  if (!$('.at-story') && motion.matches && 'IntersectionObserver' in window) {
    const o = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return
          o.unobserve(target)
          if (!target.matches(':focus-within'))
            target.animate(
              [
                { opacity: 0.55, translate: '0 14px' },
                { opacity: 1, translate: '0 0' },
              ],
              { duration: 420, easing: 'ease-out' }
            )
        }),
      { rootMargin: '0px 0px 0px 0px' }
    )
    for (const el of all(
      '.at-menu,.at-head,.at-note>div,.at-talk,.studio-letter,.endmark b,.project-spreads-copy h3'
    ))
      if (el.getBoundingClientRect().top > innerHeight) o.observe(el)
  }
})()
