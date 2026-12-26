function mountNavigation(root) {
  const $ = (s) => root.querySelector(s),
    all = (s) => [...root.querySelectorAll(s)]
  const nav = $('#navigation'),
    toggle = $('.toggle')
  function closeMenus() {
    nav.classList.remove('open')
    toggle.setAttribute('aria-expanded', 'false')
    all('.drop').forEach((d) => (d.open = false))
  }
  toggle.onclick = () => {
    const open = !nav.classList.contains('open')
    closeMenus()
    if (open) {
      nav.classList.add('open')
      toggle.setAttribute('aria-expanded', 'true')
      nav.querySelector('a,summary').focus({ preventScroll: true })
    }
  }
  all('.drop').forEach(
    (d) =>
      (d.ontoggle = () => {
        if (d.open)
          all('.drop').forEach((x) => {
            if (x !== d) x.open = false
          })
      })
  )
  const click = (e) => {
    if (!nav.contains(e.target) && !toggle.contains(e.target)) closeMenus()
  }
  document.addEventListener('click', click)
  document.addEventListener('focusin', click)
  // Only the lighting moves. Keep the hero artwork and its hit areas still.
  const hero = $('.intro .art')
  const fine =
    hero && window.matchMedia?.('(prefers-reduced-motion:no-preference) and (hover:hover) and (pointer:fine)')
  let lightFrame
  function light(event) {
    if (!fine?.matches || lightFrame) return
    lightFrame = requestAnimationFrame(() => {
      lightFrame = 0
      const box = hero.getBoundingClientRect()
      hero.style.setProperty('--light-x', event.clientX - box.left - box.width / 2 + 'px')
      hero.style.setProperty('--light-y', event.clientY - box.top - box.height / 2 + 'px')
    })
  }
  if (fine) hero.parentElement.addEventListener('pointermove', light)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const opener = nav.classList.contains('open') ? toggle : $('.drop[open] summary')
      closeMenus()
      opener?.focus()
    }
  })
}
mountNavigation(document)
