if (FLOW_PAGE === 'costs') {
  ;(() => {
    const estimate = document.querySelector('.estimate-tool')
    if (estimate) {
      const receipt = estimate.querySelector('.glass-estimate')
      const summary = document.createElement('button')
      summary.type = 'button'
      summary.className = 'quick-total'
      const jump = () => {
        receipt.tabIndex = -1
        receipt.focus({ preventScroll: true })
        receipt.scrollIntoView({
          block: 'center',
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        })
      }
      summary.onclick = jump
      estimate.querySelector('.estimate-heading').after(summary)
      const total = receipt.querySelector('output')
      const update = () =>
        (summary.textContent =
          receipt.querySelector('.total-label').textContent + ' · ' + total.textContent + ' ↓')
      new MutationObserver(update).observe(total, { childList: true, subtree: true, characterData: true })
      update()
      const compare = document.querySelector('.cost-compare #months')
      if (compare) {
        estimate.addEventListener('change', (e) => {
          if (e.target.name === 'term' && compare.value !== e.target.value) {
            compare.value = e.target.value
            compare.dispatchEvent(new Event('change', { bubbles: true }))
          }
        })
        compare.addEventListener('change', () => {
          const term = estimate.querySelector('[name=term][value="' + compare.value + '"]')
          if (term && !term.checked) term.click()
        })
      }
    }
  })()
}
