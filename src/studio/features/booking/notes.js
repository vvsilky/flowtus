export function installNotes(flowChoice) {
  ;(() => {
    const nl = document.documentElement.lang === 'nl'
    const t = (a, b) => (nl ? a : b)
    const dialog = document.querySelector('.call-hosted')
    if (!dialog || !document.body.hasAttribute('data-flow-ui')) return
    const details = document.createElement('details')
    details.className = 'call-notes'
    details.hidden = true
    details.innerHTML = `<summary>${t(COPY.bookingYourSelection.nl, COPY.bookingYourSelection.en)}</summary>
    <div><p></p><button type="button">${t(COPY.bookingCopy.nl, COPY.bookingCopy.en)}</button>
    <small role="status"></small></div>`
    dialog.querySelector('.call-top').append(details)
    const note = details.querySelector('p')
    const status = details.querySelector('small')
    const hint = t(
      COPY.bookingOnlyVisibleHereYouCanPasteThis.nl,
      COPY.bookingOnlyVisibleHereYouCanPasteThis.en
    )
    let revision = 0
    details.querySelector('button').onclick = async () => {
      const current = revision
      try {
        await navigator.clipboard.writeText(note.textContent)
        if (current === revision)
          status.textContent = t(
            COPY.bookingCopiedPasteIntoTheBookingNotes.nl,
            COPY.bookingCopiedPasteIntoTheBookingNotes.en
          )
      } catch {
        if (current !== revision) return
        window.getSelection()?.selectAllChildren(note)
        status.textContent = t(
          COPY.bookingCopyTheSelectedTextManually.nl,
          COPY.bookingCopyTheSelectedTextManually.en
        )
      }
    }
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('a.book-call,[data-book-inline]')
      if (!trigger || !dialog.open) return
      const estimate = trigger.closest('.estimate-panel')
      let text = trigger.dataset.callNotes
      if (estimate) {
        const amount = estimate.querySelector('[data-year]')?.textContent
        text = estimate.querySelector('h3').textContent
        if (amount)
          text +=
            ' · ' +
            t(COPY.bookingYearOne.nl, COPY.bookingYearOne.en) +
            amount +
            t(COPY.interfaceExclVAT.nl, COPY.interfaceExclVAT.en)
      } else if (trigger.matches('[data-write],.choose-call')) {
        text = document.querySelector('#project .folio-selection')?.textContent
      }
      revision++
      details.open = false
      if (flowChoice) {
        const visit = flowChoice.summary()
        if (visit) {
          const specific =
            trigger.closest('.bundle-cost') ||
            trigger.matches('[data-write]') ||
            (trigger.classList.contains('choose-call') && text)
          const keep = specific ? flowChoice.selection() : visit
          if (!trigger.matches('[data-write]') || !text)
            text = [keep, text].filter((l, i) => l && (!i || !keep.includes(l))).join(' — ')
        }
        if (flowChoice.note) text = flowChoice.note(trigger, text)
      }
      note.textContent = text || ''
      status.textContent = hint
      details.hidden = !text
    })
    const help = dialog.querySelector('.call-help')
    details.addEventListener('toggle', () => {
      if (details.open) help.open = false
    })
    help.addEventListener('toggle', () => {
      if (help.open) details.open = false
    })
  })()
}
