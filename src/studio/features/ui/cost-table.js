if (FLOW_PAGE === 'costs') {
  ;(() => {
    const prices = document.querySelector('.cost-grid')
    if (!prices) return
    const table = prices.querySelector('table')
    const open = document.createElement('button')
    open.type = 'button'
    open.className = 'all-prices'
    open.textContent =
      document.documentElement.lang === 'nl' ? 'Alle prijzen vergelijken' : 'Compare all prices'
    table.id = 'all-rates'
    open.setAttribute('aria-controls', table.id)
    const mobile = matchMedia('screen and (max-width:680px)')
    const display = (expanded) => {
      open.setAttribute('aria-expanded', String(expanded))
      table.hidden = !expanded
    }
    prices.prepend(open)
    open.onclick = () => display(table.hidden)
    mobile.addEventListener('change', () => display(!mobile.matches))
    display(!mobile.matches)
  })()
}
