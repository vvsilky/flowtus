;(() => {
  const $ = (sel) => document.querySelector(sel)
  for (const menu of document.querySelectorAll('.mast .fly')) {
    const links = [...menu.querySelectorAll('a')]
    const objects = [...menu.querySelectorAll('[data-art]')]
    const initial = menu.querySelector('[aria-current=page]') || links[0]
    const summary = menu.querySelector('summary')
    function preview(link) {
      links.forEach((item) => item.classList.toggle('is-preview', item === link))
      const art = link.dataset.preview || initial.dataset.preview
      objects.forEach((item) => item.classList.toggle('is-preview', item.dataset.art === art))
    }
    for (const link of links) {
      link.addEventListener('focus', () => preview(link))
      link.addEventListener('pointerenter', () => preview(link))
    }
    menu.addEventListener('focusout', (event) => {
      if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false
    })
    menu.addEventListener('keydown', (event) => {
      const i = links.indexOf(event.target)
      if (!menu.open && !['ArrowDown', 'ArrowUp'].includes(event.key)) return
      const next = { ArrowDown: i + 1, ArrowUp: i < 0 ? -1 : i - 1, Home: 0, End: -1 }[event.key]
      if (next === undefined || event.altKey || event.metaKey || event.ctrlKey) return
      event.preventDefault()
      menu.open = true
      links[next % links.length].focus()
    })
    menu.addEventListener('toggle', () => {
      if (!menu.open) preview(initial)
      else if (matchMedia('(max-width:850px)').matches) summary.scrollIntoView({ block: 'nearest' })
    })
    preview(initial)
  }
  const letter = $('[data-scenario]')
  if (!letter) return
  if (!FLOW_LETTER) return
  const nl = document.documentElement.lang === 'nl'
  const t = (a, b) => (nl ? a : b)
  const motion = matchMedia('(prefers-reduced-motion:no-preference)')
  const cards = [...document.querySelectorAll('.offering')]
  const inventory = cards.length ? cards : [...$('#inventory').content.children]
  const services = new Map(inventory.map((card) => [card.dataset.key, card]))
  const name = (key) => services.get(key).querySelector('strong').textContent
  const showPage = cards.length ? gallery() : null
  function gallery() {
    const controls = $('.gallery-nav')
    const size = 6
    let first = 0
    function showPage(index, animate = true) {
      first = Math.floor(((index + cards.length) % cards.length) / size) * size
      const number = (n) => String(n).padStart(2, '0')
      controls.querySelector('span').textContent =
        number(first / size + 1) + ' / ' + number(Math.ceil(cards.length / size))
      cards.forEach((card, i) => {
        card.hidden = i < first || i >= first + size
        if (card.hidden) card.open = false
        else if (animate && motion.matches)
          card.animate(
            [
              { opacity: 0.25, transform: 'translateY(12px)' },
              { opacity: 1, transform: 'none' },
            ],
            { duration: 280, delay: (i - first) * 45, fill: 'backwards', easing: 'ease-out' }
          )
      })
    }
    const shift = (direction) => showPage(first + direction * size)
    controls.querySelector('button').onclick = () => shift(-1)
    controls.querySelector('button:last-child').onclick = () => shift(1)
    const shelf = $('.service-shelf')
    let start
    shelf.addEventListener('pointerdown', (e) => {
      if (e.isPrimary && e.pointerType === 'touch') start = [e.clientX, e.clientY]
    })
    shelf.addEventListener('pointercancel', () => (start = null))
    shelf.addEventListener('pointerup', (e) => {
      if (!start || !e.isPrimary) return
      const dx = e.clientX - start[0],
        dy = e.clientY - start[1]
      start = null
      if (Math.abs(dx) > Math.max(46, Math.abs(dy) * 1.5)) {
        shift(dx < 0 ? 1 : -1)
        shelf.addEventListener(
          'click',
          (ev) => {
            if (ev.detail) ev.preventDefault()
          },
          { capture: true, once: true, signal: AbortSignal.timeout(240) }
        )
      }
    })
    showPage(0, false)
    return showPage
  }

  const choices = {
    business: t(
      COPY.interfaceARestaurantAShopAnInstallationFirm.nl,
      COPY.interfaceARestaurantAShopAnInstallationFirm.en
    ),
    goal: t(COPY.interfaceBookATableOnlineRequestAQuote.nl, COPY.interfaceBookATableOnlineRequestAQuote.en),
  }
  const goals = [
    ['web', 'calendar', 'auto'],
    ['web', 'crm'],
    ['web', 'calendar'],
    ['web', 'shop'],
    ['crm', 'auto'],
    ['web', 'calendar'],
  ]
  // Landing pages offer editable examples. A blank home letter implies no choices.
  const scenarios = {
    installers: [2, 1],
    webshop: [1, 3],
    booking: [3, 2],
    website: [4, 5],
    haarlem: [0, 0],
    costs: [1, 1],
  }
  const [business, goal] = scenarios[letter.dataset.scenario] || [null, null]
  const state = { business, goal }
  const values = (key) =>
    key === 'goal' && state.business === 3 && !nl
      ? choices.goal.map((v, i) => (i === 2 ? 'book a visit' : v))
      : choices[key]
  const choice = (key) => values(key)[state[key]]
  const suggestion = () =>
    state.business === 2 && state.goal === 1 ? ['links', 'crm', 'auto'] : goals[state.goal]
  const selected = new Set(suggestion())
  let edited = false
  const picker = $('.picker'),
    list = $('[data-options]')
  const footer = $('.plan-save')
  const fields = [...document.querySelectorAll('[data-choice]')]
  function remember() {
    flowChoice.choose(state.business, state.goal, edited ? [...selected] : undefined, 'letter')
  }
  flowChoice.builder = {
    get keys() {
      return [...selected]
    },
    toggle(k) {
      if (!services.has(k)) return
      if (selected.has(k)) selected.delete(k)
      else selected.add(k)
      edited = true
      render()
      remember()
    },
  }
  function applyLetter() {
    const a = flowChoice.s
    state.business = a.business ?? business
    state.goal = a.goal ?? (a.business == null ? goal : flowChoice.defaults[a.business])
    edited = !!a.units
    selected.clear()
    for (const k of a.units || suggestion() || []) if (services.has(k)) selected.add(k)
    render()
  }
  document.addEventListener('ftchoice', (e) => {
    if (e.detail !== 'letter') applyLetter()
  })
  const label = (key) => (key === 'web' ? 'Website' : key === 'crm' ? 'CRM' : name(key))
  function render() {
    $('[data-audience]').textContent =
      state.business === 0
        ? t(COPY.interfaceGuests.nl, COPY.interfaceGuests.en)
        : t(COPY.interfaceCustomers.nl, COPY.interfaceCustomers.en)
    for (const field of fields) {
      const value = choice(field.dataset.choice) || field.dataset.placeholder
      field.classList.toggle('is-empty', !choice(field.dataset.choice))
      field.querySelector('span').textContent = value
      field.setAttribute('aria-label', field.dataset.title + ' ' + value)
    }
    const example = !edited && state.goal === null
    $('[data-setup-title]').textContent = example
      ? t(COPY.interfaceExampleSetup.nl, COPY.interfaceExampleSetup.en)
      : t(COPY.interfaceYourSetup.nl, COPY.interfaceYourSetup.en)
    const items = []
    for (const key of example ? goals[0] : selected) {
      const item = document.createElement('span')
      item.append(services.get(key).querySelector('.instrument').cloneNode(), label(key))
      // Attach a turn to the previous row so wrapped labels set its height.
      if (items.length % 3) item.prepend($('#cable').content.cloneNode(true))
      else if (items.length) items.at(-1).append($('#bend').content.cloneNode(true))
      items.push(item)
    }
    if (!items.length) items.push(t(COPY.interfaceHelpMeDecide.nl, COPY.interfaceHelpMeDecide.en))
    $('.modules').replaceChildren(...items)
    cards.forEach((card) => {
      const added = selected.has(card.dataset.key)
      card.querySelector('.include').textContent = added
        ? t(COPY.interfaceInYourProject.nl, COPY.interfaceInYourProject.en)
        : t(COPY.interfaceAddToProject.nl, COPY.interfaceAddToProject.en)
    })
  }
  cards.forEach(
    (card) =>
      (card.querySelector('.include').onclick = () => {
        selected.add(card.dataset.key)
        edited = true
        render()
        remember()
        $('.edit-plan').focus({ preventScroll: true })
        $('#letter').scrollIntoView()
      })
  )
  function option(value, action, pressed) {
    const button = document.createElement('button')
    button.type = 'button'
    button.textContent = value
    if (pressed !== undefined) button.setAttribute('aria-pressed', String(pressed))
    button.onclick = action
    list.append(button)
    return button
  }
  function prepare(title) {
    $('#pick-title').textContent = title
    footer.hidden = true
    list.replaceChildren()
    list.scrollTop = 0
    picker.scrollTop = 0
  }
  // On wide screens the same picker occupies the illustration column. The
  // service editor and narrow screens use native modal focus containment.
  const wide = matchMedia('(min-width:851px)')
  const photos = ['lardod', 'velocb', 'pump', 'norad', 'web', 'auto', 'apex']
  const goalMarks = ['calendar', 'quote', 'calendar', 'shop', 'mail', 'support']
  let opener
  const stationery = letter.querySelector('.stationery')
  const paper = [stationery.firstElementChild, stationery.querySelector('.post')]
  function arrangeLetter(update) {
    if (!motion.matches || !wide.matches) return update()
    const positions = () => paper.map((el) => el.getBoundingClientRect())
    const before = positions()
    update()
    const after = positions()
    paper.forEach((el, i) => {
      const a = before[i],
        b = after[i]
      if (!b.width || (a.x === b.x && a.y === b.y && a.width === b.width)) return
      const dx = a.x - b.x + (a.width - b.width) / 2
      const dy = a.y - b.y + (a.height - b.height) / 2
      el.animate(
        [{ transform: `translate(${dx}px,${dy}px) scale(${a.width / b.width})` }, { transform: 'none' }],
        { duration: 340, easing: 'cubic-bezier(.2,.8,.25,1)' }
      )
    })
  }
  function dismiss(restore = true) {
    if (!picker.open) return
    arrangeLetter(() => picker.close())
    if (restore) opener?.focus({ preventScroll: true })
    opener?.setAttribute('aria-expanded', 'false')
    opener = null
  }
  $('[data-dismiss]').onclick = () => dismiss()
  picker.addEventListener('cancel', (e) => {
    e.preventDefault()
    dismiss()
  })
  picker.addEventListener('click', (e) => {
    if (e.target !== picker || !picker.matches(':modal')) return
    const rect = picker.getBoundingClientRect()
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom)
      dismiss()
  })
  document.addEventListener(
    'click',
    (e) => {
      if (opener && !picker.contains(e.target) && !e.target.closest('[data-choice]')) dismiss(false)
    },
    true
  )
  letter.addEventListener('keydown', (e) => {
    if (opener && e.key === 'Escape') {
      e.preventDefault()
      dismiss()
      return
    }
    if (!list.contains(e.target) || !opener) return
    const i = [...list.children].indexOf(e.target)
    const next = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: -1 }[e.key]
    if (next === undefined) return
    e.preventDefault()
    list.children[(next + list.children.length) % list.children.length].focus()
  })
  document.addEventListener('focusin', (e) => {
    // WebKit can focus the enclosing main between pointerdown and click.
    // Wait for that click before moving either phrase under the pointer.
    if (opener && !e.target.contains(picker) && !picker.contains(e.target) && !fields.includes(e.target))
      dismiss(false)
  })
  wide.addEventListener('change', () => {
    if (opener) dismiss()
  })
  for (const field of fields) {
    field.dataset.placeholder = field.querySelector('span').textContent
    field.dataset.title = field.getAttribute('aria-label')
    field.onclick = () => {
      if (opener === field) {
        dismiss()
        return
      }
      opener?.setAttribute('aria-expanded', 'false')
      const key = field.dataset.choice
      prepare(field.dataset.title)
      opener = field
      field.setAttribute('aria-expanded', 'true')
      picker.dataset.kind = key
      values(key).forEach((value, i) => {
        const button = option(
          value,
          () => {
            state[key] = i

            if (key === 'business') {
              state.goal = flowChoice.defaults[i]
              edited = false
            }
            if (!edited) {
              selected.clear()
              suggestion().forEach((k) => selected.add(k))
            }
            render()
            remember()
            dismiss()
            if (motion.matches)
              field.querySelector('span').animate(
                [
                  { opacity: 0.4, transform: 'translateY(4px)' },
                  { opacity: 1, transform: 'none' },
                ],
                { duration: 210, easing: 'ease-out' }
              )
          },
          i === state[key]
        )
        if (key === 'business') {
          const image = document.createElement('img')
          image.alt = ''
          image.src = '/art/' + photos[i] + (i === 2 ? '.svg' : '.webp')
          button.prepend(image)
        } else {
          const mark = document.createElement('span')
          mark.className = 'instrument'
          mark.setAttribute('aria-hidden', 'true')
          mark.dataset.art = goalMarks[i]
          button.prepend(mark)
        }
      })
      if (wide.matches) {
        if (!picker.open) arrangeLetter(() => picker.show())
        const rect = stationery.getBoundingClientRect()
        if (rect.top < 92 || rect.bottom > innerHeight)
          stationery.scrollIntoView({
            block: rect.height > innerHeight - 100 ? 'start' : 'center',
            behavior: motion.matches ? 'smooth' : 'instant',
          })
      } else picker.showModal()
      list.children[state[key] ?? 0].focus({ preventScroll: true })
      if (!wide.matches)
        list.children[state[key] ?? 0].scrollIntoView({ block: 'nearest', behavior: 'instant' })
    }
  }
  $('.edit-plan').onclick = () => {
    dismiss(false)
    delete picker.dataset.kind
    prepare(t(COPY.interfaceChooseYourServices.nl, COPY.interfaceChooseYourServices.en))
    const draft = new Set(!edited && state.goal === null ? goals[0] : selected)
    footer.hidden = false
    const updateCount = () =>
      (footer.querySelector('span').textContent =
        draft.size + t(COPY.interfaceSelected.nl, COPY.interfaceSelected.en))
    updateCount()
    for (const key of services.keys()) {
      const button = option(
        name(key),
        () => {
          if (draft.has(key)) draft.delete(key)
          else draft.add(key)
          button.setAttribute('aria-pressed', String(draft.has(key)))
          updateCount()
        },
        draft.has(key)
      )
      button.prepend(services.get(key).querySelector('.instrument').cloneNode())
    }
    if (edited && state.goal !== null)
      option(t(COPY.interfaceUseSuggestedSetup.nl, COPY.interfaceUseSuggestedSetup.en), () => {
        edited = false
        selected.clear()
        suggestion().forEach((k) => selected.add(k))
        render()
        remember()
        picker.close()
      })
    footer.querySelector('button').onclick = () => {
      edited = true
      selected.clear()
      draft.forEach((k) => selected.add(k))
      render()
      remember()
      picker.close()
    }
    picker.showModal()
    list.firstChild.focus()
  }
  applyLetter()

  const brief = $('#project')
  function reveal(hash) {
    if (cards.length && (hash === '#services' || hash === '#solutions')) $('.options').open = true
    if (hash === '#project') brief.hidden = false
    const card = cards.find((c) => '#' + c.id === hash)
    if (card) {
      $('.service-index').open = false
      showPage(cards.indexOf(card), false)
      card.open = true
      card.querySelector('summary').focus({ preventScroll: true })
      card.scrollIntoView({ block: 'start' })
    }
  }
  if (cards.length) brief.hidden = true
  reveal(location.hash)
  window.addEventListener('hashchange', () => reveal(location.hash))
  document.addEventListener(
    'click',
    (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (a && !a.hasAttribute('data-book-inline') && !e.metaKey && !e.ctrlKey) reveal(a.hash)
    },
    true
  )
  $('[data-write]').onclick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    const lines = []
    if (choice('business'))
      lines.push(t(COPY.interfaceIRun.nl, COPY.interfaceIRun.en) + choice('business') + '.')
    if (choice('goal'))
      lines.push(
        t(COPY.interfaceIWantCustomersTo.nl, COPY.interfaceIWantCustomersTo.en) + choice('goal') + '.'
      )
    if (selected.size)
      lines.push(
        t(COPY.pagesServices.nl, COPY.pagesServices.en) + ' — ' + [...selected].map(label).join(' + ')
      )
    brief.hidden = false
    if (!lines.length && !e.currentTarget.hasAttribute('data-book-inline')) {
      brief.scrollIntoView()
      brief.querySelector('.brief-step:not([hidden]) :is(legend,h3)')?.focus({ preventScroll: true })
      return
    }
    const interest = !selected.size
      ? 'unsure'
      : ['web', 'shop', 'apps', 'brand'].some((key) => selected.has(key))
        ? 'website'
        : 'connect'
    brief.dispatchEvent(
      new CustomEvent('startbrief', {
        detail: { interest, text: lines.join(' '), inline: e.currentTarget.hasAttribute('data-book-inline') },
      })
    )
  }
})()
