export function checklist() {
  ;(() => {
    const panel = document.querySelector('.call-checklist')
    if (!panel) return
    const meter = panel.querySelector('progress')
    const count = panel.querySelector('output')
    function update() {
      meter.value = panel.querySelectorAll('input:checked').length
      count.textContent =
        meter.value + (document.documentElement.lang === 'nl' ? ' van ' : ' of ') + meter.max
    }
    panel.addEventListener('change', update)
    window.addEventListener('pageshow', update)
    update()
    panel.querySelector('.guide-meter').hidden = false
  })()
}
