if (FLOW_PAGE === 'costs') {
  // Let the existing comparison stay the source of the amounts and handoff.
  // The extra marks are decorative, scaled against the more expensive option.
  ;(() => {
    const panel = document.querySelector('.cost-compare')
    if (!panel) return
    const output = panel.querySelector('output')
    function compareSizes() {
      const months = Number(panel.querySelector('#months').value)
      const totals = ['chosen', 'alternative'].map((id) => {
        const row = panel.querySelector('#' + id).selectedOptions[0].dataset
        return Number(row.setup) + months * Number(row.monthly)
      })
      output.querySelectorAll('div').forEach((row, i) => {
        row.style.setProperty('--extent', (totals[i] / Math.max(...totals)) * 100 + '%')
      })
    }
    panel.addEventListener('change', compareSizes)
    compareSizes()

    // Keep the original bilingual options and change events as the only source
    // of pricing, automatic alternative selection and the brief handoff.
    const fields = panel.querySelector('.compare-fields')
    const dialog = document.createElement('dialog')
    if (!dialog.showModal) return
    const nl = document.documentElement.lang === 'nl'
    const t = (a, b) => (nl ? a : b)
    const money = new Intl.NumberFormat(nl ? 'nl-NL' : 'en-GB', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0,
    })
    const price = (n) => money.format(Number(n))
    const controls = [...fields.querySelectorAll('select')]
    const months = panel.querySelector('#months')
    const labels = new Map(controls.map((el) => [el, el.labels[0].firstChild.textContent.trim()]))
    const art = { Landing: 'web', Business: 'crm', Website: 'auto' }
    function symbol(value) {
      const mark = document.createElement('span')
      mark.className = 'instrument'
      mark.dataset.art = art[value]
      mark.setAttribute('aria-hidden', 'true')
      return mark
    }
    function button() {
      const node = document.createElement('button')
      node.type = 'button'
      return node
    }
    function select(el, value) {
      if (el.value === value) return
      const other = controls.find((input) => input !== el && input !== months)
      // Comparing against the opposite choice swaps the columns, keeping both plans.
      if (el !== months && other.value === value) other.value = el.value
      el.value = value
      el.dispatchEvent(new Event('change', { bubbles: true }))
    }

    dialog.className = 'plan-list'
    dialog.id = 'plan-list'
    dialog.setAttribute('aria-labelledby', 'plan-list-title')
    dialog.innerHTML =
      '<div class="plan-list-head"><h3 id="plan-list-title"></h3></div><div class="plan-list-options"></div><small></small>'
    const close = button()
    close.setAttribute('aria-label', t(COPY.interfaceClose.nl, COPY.interfaceClose.en))
    close.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>'
    dialog.firstChild.append(close)
    dialog.lastChild.textContent = t(
      COPY.interfaceIndicativePricesExcludingVAT.nl,
      COPY.interfaceIndicativePricesExcludingVAT.en
    )
    panel.append(dialog)
    const list = dialog.querySelector('.plan-list-options')
    let trigger
    function dismiss() {
      dialog.close()
      trigger.setAttribute('aria-expanded', 'false')
      trigger.focus({ preventScroll: true })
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
    list.onkeydown = (e) => {
      const i = [...list.children].indexOf(e.target)
      const n = list.children.length
      const next = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: n - 1 }[e.key]
      if (next === undefined || e.altKey || e.ctrlKey || e.metaKey) return
      e.preventDefault()
      list.children[(next + n) % n].focus()
    }
    function openPlans(el, opener) {
      trigger = opener
      trigger.setAttribute('aria-expanded', 'true')
      dialog.querySelector('h3').textContent = labels.get(el)
      list.replaceChildren()
      for (const option of el.options) {
        const row = button()
        row.value = option.value
        const copy = document.createElement('span')
        const detail = document.createElement('small')
        const { setup, monthly } = option.dataset
        detail.textContent =
          price(setup) +
          t(COPY.interfaceOnce.nl, COPY.interfaceOnce.en) +
          (Number(monthly)
            ? ' + ' + price(monthly) + t(COPY.interfaceMonth.nl, COPY.interfaceMonth.en)
            : t(COPY.interfaceNoMonthlyFee.nl, COPY.interfaceNoMonthlyFee.en))
        copy.append(option.textContent, detail)
        row.append(symbol(option.value), copy)
        row.setAttribute('aria-pressed', String(option.selected))
        row.onclick = () => {
          select(el, option.value)
          dismiss()
        }
        list.append(row)
      }
      dialog.showModal()
      list.children[el.selectedIndex].focus()
    }

    const plans = new Map()
    const period = document.createElement('div')
    period.className = 'plan-period'
    period.setAttribute('role', 'group')
    period.setAttribute('aria-label', labels.get(months))
    for (const option of months.options) {
      const segment = button()
      segment.textContent = option.textContent
      segment.value = option.value
      segment.onclick = () => select(months, option.value)
      period.append(segment)
    }
    const header = document.createElement('div')
    header.className = 'compare-heading'
    fields.before(header)
    header.append(panel.querySelector('#compare-title'), period)
    for (const el of controls) {
      const label = el.labels[0]
      label.hidden = true
      if (el === months) continue
      const opener = button()
      opener.dataset.planPicker = el.id
      opener.setAttribute('aria-haspopup', 'dialog')
      opener.setAttribute('aria-controls', dialog.id)
      opener.setAttribute('aria-expanded', 'false')
      opener.onclick = () => openPlans(el, opener)
      const text = document.createElement('span')
      const caption = document.createElement('small')
      caption.textContent = labels.get(el)
      const name = document.createElement('span')
      text.append(caption, name)
      opener.append(text)
      fields.append(opener)
      plans.set(el, { opener, name })
    }
    function refresh() {
      for (const [el, { opener, name }] of plans) {
        const option = el.selectedOptions[0]
        if (name.textContent === option.textContent) continue
        opener.querySelector('.instrument')?.remove()
        opener.prepend(symbol(el.value))
        name.textContent = option.textContent
      }
      for (const segment of period.children)
        segment.setAttribute('aria-pressed', String(segment.value === months.value))
    }
    fields.classList.add('plan-fields')
    panel.addEventListener('change', refresh)
    refresh()
  })()
}
