if (FLOW_PAGE === 'costs' || FLOW_PAGE === 'services') {
  ;(() => {
    const nl = document.documentElement.lang === 'nl'
    const t = (en, dutch) => (nl ? dutch : en)
    const compact = matchMedia('screen and (max-width:760px)')
    const panels = [
      [
        '#plan.planner',
        t(COPY.interfaceGetAProjectRecommendation.en, COPY.interfaceGetAProjectRecommendation.nl),
      ],
      ['.cost-compare', t('Compare two services', 'Vergelijk twee diensten')],
      [
        'main:has(.estimate-tool) #letter',
        t(COPY.interfaceBuildYourOwnProject.en, COPY.interfaceBuildYourOwnProject.nl),
      ],
    ]
    for (const [selector, label] of panels) {
      const panel = document.querySelector(selector)
      if (!panel) continue
      if (!panel.id) panel.id = 'compare-offers'
      const button = document.createElement('button')
      button.type = 'button'
      button.className = 'compact-chapter'
      button.setAttribute('aria-controls', panel.id)
      button.textContent = label
      panel.before(button)
      let open = false
      const sync = () => {
        if (location.hash && panel.contains(document.getElementById(location.hash.slice(1)))) open = true
        panel.classList.toggle('quiet-panel', compact.matches && !open)
        button.hidden = !compact.matches
        button.setAttribute('aria-expanded', String(open))
      }
      button.onclick = () => {
        if (open && location.hash && panel.contains(document.getElementById(location.hash.slice(1)))) {
          history.replaceState(history.state, '', location.pathname + location.search)
        }
        open = !open
        sync()
      }
      window.addEventListener('hashchange', () => {
        sync()
        if (location.hash === '#' + panel.id) panel.scrollIntoView({ block: 'start', behavior: 'instant' })
      })
      compact.addEventListener('change', sync)
      sync()
    }
  })()
}
