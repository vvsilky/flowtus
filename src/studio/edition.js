;(() => {
  const $ = (s, n = document) => n.querySelector(s),
    all = (s, n = document) => [...n.querySelectorAll(s)],
    page = document.body.dataset.page,
    nl = document.documentElement.lang === 'nl',
    t = (a, b) => (nl ? b : a)
  const motion = matchMedia('(prefers-reduced-motion:no-preference)')
  const text = (el, value) => {
    if (el.textContent !== value) el.textContent = value
  }
  function observe(s, fn, opt = { childList: true, subtree: true }) {
    const el = $(s)
    if (!el) return
    new MutationObserver(fn).observe(el, opt)
    fn()
  }
  if (FLOW_PAGE === 'crm')
    for (const menu of all('.mast .fly')) {
      const links = all('a', menu)
      const preview = (a) => {
        links.forEach((b) => b.classList.toggle('is-preview', b === a))
        all('[data-art]', menu).forEach((i) =>
          i.classList.toggle('is-preview', i.dataset.art === a.dataset.preview)
        )
      }
      for (const a of links)
        for (const e of ['pointerenter', 'focus']) a.addEventListener(e, () => preview(a))
      preview(links[0])
      menu.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          menu.open = false
          $('summary', menu).focus()
        }
      })
    }
  if (FLOW_LETTER && $('#letter')) {
    const list = $('.modules'),
      editor = $('.edit-plan'),
      box = $('.assembly')
    function setup() {
      const items = all('.instrument', list)
      const count = items.length
      box.classList.toggle('filled', count > 0)
      box.replaceChildren()
      const links = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      links.setAttribute('viewBox', '0 0 480 300')
      links.setAttribute('aria-hidden', 'true')
      const coords = items.map((item, k) => {
        if (count === 1) return [240, 150]
        if (count <= 3)
          return [100 + k * (280 / (count - 1)), count === 2 ? (k ? 110 : 186) : k === 1 ? 98 : 185]
        return [
          240 + 164 * Math.sin((k * 2 * Math.PI) / count),
          150 - 105 * Math.cos((k * 2 * Math.PI) / count),
        ]
      })
      if (count >= 2) {
        let [x, y] = coords[0]
        links.innerHTML = Array.from({ length: 18 }, (_, j) => {
          let shape = 'M' + x + ' ' + (y + j)
          coords.slice(1).forEach(([a, b], k) => {
            const [cx, cy] = coords[k]
            shape +=
              ' C' +
              (a + cx) / 2 +
              ' ' +
              (cy + 30 - j * 3) +
              ' ' +
              (a + cx) / 2 +
              ' ' +
              (b - 30 + j * 3) +
              ' ' +
              a +
              ' ' +
              (b + j)
          })
          return '<path d="' + shape + '" fill="none" stroke="currentColor" stroke-width=".8"/>'
        }).join('')
        box.append(links)
      }
      items.forEach((item, i) => {
        const b = document.createElement('button'),
          label = item.parentNode.textContent.trim()
        b.type = 'button'
        b.setAttribute(
          'aria-label',
          t(COPY.interfaceEditSelection.en, COPY.interfaceEditSelection.nl) + label
        )
        b.title = label
        const [x, y] = coords[i]
        b.style.left = x / 4.8 + '%'
        b.style.top = y / 3 + '%'
        b.style.width = Math.max(15, Math.min(46, (66 / Math.sqrt(count)) * Math.min(1, 6 / count))) + '%'
        b.append(item.cloneNode())
        b.onclick = () => {
          editor.click()
          const choice = all('.picker [data-options] button').find(
            (a) => $('.instrument', a)?.dataset.art === item.dataset.art
          )
          choice?.focus()
        }
        box.append(b)
        if (motion.matches)
          b.animate(
            [
              { opacity: 0, translate: '-50% -23%', scale: 0.74 },
              { opacity: 1, translate: '-50% -50%', scale: 1 },
            ],
            { duration: 420, delay: 36 * i, easing: 'ease-out', fill: 'backwards' }
          )
      })
    }
    new MutationObserver(setup).observe(list, { childList: true })
    setup()
  }
  if (FLOW_PAGE === 'services' || FLOW_PAGE === 'website')
    for (const tabs of all('.ed-tabs')) {
      const craft = tabs.classList.contains('ed-craft-tabs')
      const buttons = all('button', tabs),
        panels = all(craft ? '.ed-craft article' : '.ed-feature')
      function choose(i) {
        buttons.forEach((a, k) => a.setAttribute('aria-pressed', String(i === k)))
        panels.forEach((el, k) => (el.hidden = i !== k))
        if (craft) $('.ed-detail').dataset.view = String(i)
        if (motion.matches)
          panels[i].animate(
            [
              { opacity: 0.32, transform: 'translateY(7px)' },
              { opacity: 1, transform: 'none' },
            ],
            { duration: 250, easing: 'ease-out' }
          )
      }
      buttons.forEach((b, i) => {
        b.onclick = () => choose(i)
        b.onkeydown = (e) => {
          if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
            e.preventDefault()
            const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length
            buttons[n].focus()
            choose(n)
          }
        }
      })
      choose(!craft && FLOW_PAGE === 'website' ? 1 : 0)
    }
  function reveal() {
    const target = document.getElementById(location.hash.slice(1))
    if (!target) return
    let opened = false
    for (let el = target; el; el = el.parentElement)
      if (el.matches('details:not([open])')) {
        el.open = true
        opened = true
      }
    if (opened) requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }))
  }
  addEventListener('hashchange', reveal)
  reveal()
  if ((FLOW_PAGE === 'intake' || FLOW_PAGE === 'connect') && $('.ed-log')) {
    function log() {
      const out = $('.at-trace output'),
        ol = $('.ed-log ol')
      const lines = all('.at-route .at-active').map((el) => $('p', el).textContent)
      if (!lines.includes(out.textContent)) lines.push(out.textContent)
      ol.replaceChildren(
        ...lines.map((s) => {
          const el = document.createElement('li')
          el.textContent = s
          return el
        })
      )
    }
    observe('.at-trace output', log)
  }
  if (FLOW_PAGE === 'assist' && $('.ed-ask')) {
    function update() {
      text($('.ed-ask'), $('[data-ask][aria-pressed=true]').textContent)
    }
    all('[data-ask]').forEach((a) => a.addEventListener('click', update))
    update()
  }
  if (FLOW_PAGE === 'care' && $('.ed-report'))
    $('.ed-report').onclick = () => {
      const link = document.createElement('a')
      link.href =
        'data:text/plain;charset=utf-8,' +
        encodeURIComponent(
          'Flowtus Care\n' +
            $('.at-report .at-head p').textContent +
            '\n' +
            $('.at-report .at-line').innerText +
            '\n\n' +
            all('.at-report details')
              .map((el) => $('summary', el).textContent + '\n' + $('p', el).textContent)
              .join('\n\n')
        )
      link.download = 'Flowtus-Care-' + t(COPY.interfaceSample.en, COPY.interfaceSample.nl) + '.txt'
      link.click()
    }
  if (FLOW_PAGE === 'packages' && $('.ed-layers')) {
    const labels = t(
      {
        minimum: ['A website for your business.', 'New enquiries go into the CRM.', 'Hosting and maintenance are included.'],
        business: ['Review the order history.', 'Choose customers due to reorder.', 'Approve each campaign before it goes out.', 'Review replies and repeat orders.'],
        complete: ['Choose one repetitive task.', 'Map the tools involved.', 'Decide where a person needs to review.', 'Test exceptions.', 'Walk through the process together.'],
      },
      {
        minimum: ['Een website voor je bedrijf.', 'Nieuwe aanvragen komen in het CRM.', 'Hosting en onderhoud zijn inbegrepen.'],
        business: ['Bekijk eerdere bestellingen.', 'Kies klanten die bijna weer bestellen.', 'Keur elke campagne goed voor verzending.', 'Bekijk reacties en herhaalbestellingen.'],
        complete: ['Kies één terugkerende taak.', 'Breng de systemen in kaart.', 'Bepaal waar menselijke controle nodig is.', 'Test uitzonderingen.', 'Doorloop het proces samen.'],
      }
    )
    const strip = $('.ed-layers>div'),
      result = $('.ed-layers p')
    function refresh() {
      const bundle = $('.bundle-switch input:checked').value
      const panel = $('.bundle-panel[data-bundle="' + bundle + '"]'),
        layers = all('.glass-layers>g', panel)
      strip.replaceChildren()
      function choose(i) {
        layers.forEach((g, k) => g.classList.toggle('ed-selected', i === k))
        all('button', strip).forEach((a, k) => a.setAttribute('aria-pressed', i === k))
        result.textContent = labels[bundle][i]
      }
      layers.forEach((el, i) => {
        const b = document.createElement('button')
        b.type = 'button'
        b.textContent = $('text', el).textContent
        b.onclick = () => choose(i)
        el.onclick = () => {
          if (!$('.at-stacked')) choose(i)
        }
        strip.append(b)
      })
      if (layers.length) choose(0)
    }
    $('.bundle-switch').addEventListener('change', refresh)
    refresh()
  }
  if (FLOW_PAGE === 'guide' && $('.ed-review')) {
    const answers = t(
      COPY.interfacePlaceOneDirectLinkBesideTheService.en,
      COPY.interfacePlaceOneDirectLinkBesideTheService.nl
    )
    $('.ed-review select').onchange = (e) => text($('.ed-review p'), answers[e.target.value] || '')
  }
  if (FLOW_PAGE === 'costs' && $('.ed-key')) {
    const select = () => {
      const receipt = $('.glass-estimate'),
        s = $('[name=site-choice]:checked')
      const [fee, recurring] = all('dd', receipt).map((a) => a.textContent)
      const quantity = $('.receipt-term input:checked').value
      const label = +s.dataset.monthly
        ? t(COPY.interfaceManagedService.en, COPY.interfaceManagedService.nl)
        : t(COPY.interfaceCare.en, COPY.interfaceCare.nl)
      text($('.ed-key span'), t(COPY.interfaceSetup.en, COPY.interfaceSetup.nl) + fee)
      const oneOff = all('dd', receipt)[1].parentNode.hidden
      $('.ed-key').hidden = oneOff
      $('.at-ratio').hidden = oneOff
      $('.ed-key span+span').hidden = oneOff
      text(
        $('.ed-key span+span'),
        label + ' · ' + recurring + ' / ' + quantity + t(COPY.interfaceMo.en, COPY.interfaceMo.nl)
      )
    }
    observe('.glass-estimate output', select)
  }
  if (motion.matches && 'IntersectionObserver' in window) {
    const ob = new IntersectionObserver(
      (items) =>
        items.forEach((e) => {
          if (!e.isIntersecting) return
          ob.unobserve(e.target)
          if (!e.target.matches(':focus-within'))
            e.target.animate(
              [
                { opacity: 0.65, translate: '0 16px' },
                { opacity: 1, translate: '0 0' },
              ],
              { duration: 470, easing: 'cubic-bezier(.15,.7,.21,1)' }
            )
        }),
      { threshold: 0.06 }
    )
    for (const el of all('.ed-feature,.ed-place,.ed-craft,.ed-mini,.ed-console,.at-shopbody,.ed-log'))
      if (el.getBoundingClientRect().top > innerHeight) ob.observe(el)
  }
})()
