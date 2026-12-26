if (FLOW_PAGE === 'solutions') {
  ;(() => {
    const nl = document.documentElement.lang === 'nl'
    const t = (dutch, english) => (nl ? dutch : english)
    const flow = document.querySelector('.flow-scene')
    if (flow) {
      const steps = [...flow.querySelectorAll('li')]
      const control = flow.querySelector('[data-run]')
      const reset = flow.querySelector('.flow-caption button')
      const status = flow.querySelector('[role=status]')
      let step = -1,
        timer
      function display() {
        steps.forEach((li, i) => li.classList.toggle('lit', i === step))
        control.querySelector('span').textContent = timer
          ? control.dataset.pause
          : step === steps.length - 1
            ? control.dataset.again
            : step < 0
              ? control.dataset.run
              : t(COPY.interfaceResume.nl, COPY.interfaceResume.en)
        status.textContent = step < 0 ? '' : steps[step].querySelector('h2').textContent
        flow.dataset.step = String(step)
      }
      function advance() {
        step = (step + 1) % steps.length
        timer = step === steps.length - 1 ? null : setTimeout(advance, 2400)
        display()
      }
      flow.querySelectorAll('.at-step').forEach(
        (b, i) =>
          (b.onclick = () => {
            clearTimeout(timer)
            timer = null
            step = i
            display()
          })
      )
      control.onclick = () => {
        if (!timer) return advance()
        clearTimeout(timer)
        timer = null
        display()
      }
      reset.onclick = () => {
        clearTimeout(timer)
        timer = null
        step = -1
        display()
      }
      control.hidden = reset.hidden = false
      display()
    }
  })()
}
