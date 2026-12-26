// The actual select remains the labelled form field, including for CRM rows
// created after load. Keep native controls for multi-selects and list boxes.
;(() => {
  if (!document.body?.hasAttribute('data-flow-ui') || !document.createElement('dialog').showModal) return
  const nl = document.documentElement.lang === 'nl'
  const t = (a, b) => (nl ? a : b)
  const glyphs = {
    pump: 'M4 4h16q2 0 2 2v12H2V6q0-2 2-2ZM5 18v2m14-2v2M9 6.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9M9 11l1-2m-1 2-2 .2M9 11l1.2 1.8M17 8h2m-2 3h2m-2 3h2',
    charge: 'M3 21h13M5 21V5q0-2 2-2h6q2 0 2 2v16M15 11h1q2 0 2 2v3a2 2 0 1 0 4 0V8l-3-3M11 7l-3 4h4l-3 4',
    solar:
      'M5 9h14l3 10H2zM10 9 9 19m5-10 1 10M4 14h16M9 22h6m-3 0v-3M9 6a3 3 0 0 1 6 0M12 1v.5M7 3l.5.5M17 3l-.5.5',
    time: 'M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20M12 6v6l4 2',
    reply: 'M12 3C6 3 2 6.5 2 11q0 4 4 6l-1 4 6-2c6 .5 11-3 11-8S17 3 12 3ZM8 10h8m-8 4h5',
    accept: 'M3 12l6 6L21 6',
    decline: 'M5 5l14 14M19 5 5 19',
  }
  function icon(field, option) {
    const key =
      field.id === 'job'
        ? ['pump', 'charge', 'solar'][option.index]
        : field.id === 'when' || option.value === 'pending'
          ? 'time'
          : option.value
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    svg.setAttribute('viewBox', '0 0 24 24')
    svg.setAttribute('aria-hidden', 'true')
    svg.classList.add('choice-glyph')
    const line = document.createElementNS(svg.namespaceURI, 'path')
    line.setAttribute('d', glyphs[key])
    svg.append(line)
    return svg
  }
  const scene = document.querySelector('.handoff .scene')
  function mark(field) {
    field.parentElement.querySelector('.choice-glyph')?.remove()
    field.before(icon(field, field.selectedOptions[0]))
  }
  if (scene) {
    for (const field of scene.querySelectorAll('#job,#when,#outcome')) {
      mark(field)
      field.addEventListener('change', () => mark(field))
    }
    const outcome = scene.querySelector('#outcome')
    if (outcome) scene.querySelector('#reset').addEventListener('click', () => mark(outcome))
  }

  function eligible(el) {
    return (
      el instanceof HTMLSelectElement &&
      !el.multiple &&
      el.size <= 1 &&
      !el.matches(':disabled') &&
      !el.closest('.cost-compare') &&
      el.options.length
    )
  }
  function show(field) {
    const dialog = document.createElement('dialog')
    const installer = scene?.contains(field)
    dialog.className = 'ft-choices'
    const label = field.labels?.[0]
    const title =
      field.getAttribute('aria-label') ||
      field
        .getAttribute('aria-labelledby')
        ?.split(' ')
        .map((id) => document.getElementById(id)?.textContent)
        .join(' ') ||
      [...(label?.childNodes || [])]
        .filter((n) => n.nodeType === 3)
        .map((n) => n.textContent)
        .join('')
        .trim() ||
      field.title ||
      t(COPY.interfaceChooseAnOption.nl, COPY.interfaceChooseAnOption.en)
    dialog.setAttribute('aria-labelledby', 'ft-choice-heading')
    dialog.innerHTML =
      '<header><h2 id="ft-choice-heading"></h2><button type="button"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg></button></header><div class="ft-choice-list"></div>'
    const list = dialog.lastElementChild
    dialog.querySelector('h2').textContent = title
    const close = dialog.querySelector('button')
    close.setAttribute('aria-label', t(COPY.interfaceClose.nl, COPY.interfaceClose.en))
    const dismiss = () => {
      dialog.close()
      dialog.remove()
      if (field.isConnected) field.focus({ preventScroll: true })
    }
    close.onclick = dismiss
    dialog.oncancel = (e) => {
      e.preventDefault()
      dismiss()
    }
    dialog.onclick = (e) => {
      if (e.target !== dialog) return
      const r = dialog.getBoundingClientRect()
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dismiss()
    }
    const options = []
    for (const option of field.options) {
      if (option.hidden || option.closest('optgroup[hidden]')) continue
      const row = document.createElement('button')
      row.type = 'button'
      row.disabled = option.matches(':disabled')
      row.setAttribute('aria-pressed', String(option.selected))
      row.dataset.index = option.index
      if (installer) row.append(icon(field, option))
      if (
        field.closest('#crm-preview') &&
        ['stage', 'filter'].includes(field.name) &&
        /^(new|active|proposal|won|lost|step[1-8])$/.test(option.value)
      )
        row.dataset.stage = option.value
      const text = document.createElement('span')
      text.textContent = option.label || '—'
      row.append(text)
      row.onclick = () => {
        dismiss()
        if (
          option.selected ||
          !eligible(field) ||
          option.matches(':disabled') ||
          option.closest('select') !== field
        )
          return
        field.selectedIndex = option.index
        field.dispatchEvent(new Event('input', { bubbles: true }))
        field.dispatchEvent(new Event('change', { bubbles: true }))
      }
      list.append(row)
      options.push(row)
    }
    const empty = document.createElement('p')
    empty.textContent = t(
      COPY.interfaceNoMatchesTryAnotherSearch.nl,
      COPY.interfaceNoMatchesTryAnotherSearch.en
    )
    empty.setAttribute('role', 'status')
    empty.hidden = true
    list.append(empty)
    let search
    if (options.length > 9) {
      search = document.createElement('input')
      search.type = 'search'
      search.placeholder = t(COPY.interfaceSearch.nl, COPY.interfaceSearch.en)
      search.setAttribute('aria-label', search.placeholder)
      list.before(search)
      search.oninput = () => {
        const term = search.value.trim().toLocaleLowerCase()
        for (const row of options) row.hidden = !row.textContent.toLocaleLowerCase().includes(term)
        empty.hidden = options.some((row) => !row.hidden)
        list.scrollTop = 0
      }
    }
    let typed = '',
      last = 0
    dialog.onkeydown = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.isComposing) return
      const rows = options.filter((row) => !row.disabled && !row.hidden)
      if (!rows.length) return
      const i = rows.indexOf(e.target)
      let next
      if (e.key === 'ArrowDown') next = rows[(i + 1) % rows.length]
      else if (e.key === 'ArrowUp') next = rows[i <= 0 ? rows.length - 1 : i - 1]
      else if (e.target === search) return
      else if (e.key === 'Home') next = rows[0]
      else if (e.key === 'End') next = rows.at(-1)
      else if (e.key.length === 1 && e.key !== ' ') {
        typed = (e.timeStamp - last > 700 ? '' : typed) + e.key.toLocaleLowerCase()
        last = e.timeStamp
        next = rows.find((row) => row.textContent.toLocaleLowerCase().startsWith(typed))
      }
      if (next) {
        e.preventDefault()
        next.focus()
      }
    }
    document.body.append(dialog)
    dialog.showModal()
    ;(
      search ||
      list.querySelector('[aria-pressed=true]:enabled') ||
      list.querySelector('button:enabled') ||
      close
    ).focus()
  }
  // Delegation also covers panels rendered in a second dialog. Native change
  // events still drive the simulation, validation and workspace updates.
  document.addEventListener(
    'mousedown',
    (e) => {
      if (e.button === 0 && eligible(e.target)) e.preventDefault()
    },
    true
  )
  document.addEventListener(
    'click',
    (e) => {
      if (!eligible(e.target)) return
      e.preventDefault()
      show(e.target)
    },
    true
  )
  document.addEventListener(
    'keydown',
    (e) => {
      if (!eligible(e.target) || e.metaKey || e.ctrlKey || e.shiftKey) return
      if (['Enter', ' ', 'ArrowUp', 'ArrowDown', 'F4'].includes(e.key)) {
        e.preventDefault()
        e.stopPropagation()
        show(e.target)
      }
    },
    true
  )
})()
