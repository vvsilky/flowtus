;(() => {
  const F = flowChoice,
    { t, $, all, page, root, put, pulse, route, change, euros } = F
  if (!$('footer')) return
  const watch = (el, fn) => new MutationObserver(fn).observe(el, { childList: true })
  const onChoice = (fn) => {
    fn()
    document.addEventListener('ftchoice', fn)
  }
  if (FLOW_PAGE === 'care') {
    const months = t(
      [
        ['November','Contact form','The test enquiry arrived with all required fields.','Confirmation email','The test address received a confirmation with the next step.'],
        ['December','Mobile form','A test enquiry arrived from a phone.','Email links','The link in the confirmation opened the right page.'],
        ['January','Validation','An incomplete address triggered a clear error.','Reply address','The test reply reached the right inbox.']
      ],[
        ['November','Contactformulier','De testaanvraag kwam binnen met alle verplichte velden.','Bevestigingsmail','Het testadres ontving de bevestiging met de volgende stap.'],
        ['December','Mobiel formulier','Een testaanvraag vanaf een telefoon kwam binnen.','Links in de e-mail','De link in de bevestiging opende de juiste pagina.'],
        ['Januari','Validatie','Een onvolledig adres gaf een duidelijke foutmelding.','Antwoordadres','Het testantwoord kwam in de juiste inbox.']
      ]
    )
    put(
      '.at-report .at-head',
      `<div class="st-tabs">${months.map(([name], i) => `<button type="button" aria-pressed="${i === 0}">${name}</button>`).join('')}</div>`
    )
    const report = $('.at-report>div:last-child'),
      details = all('details', report)
    all('.at-report .st-tabs button').forEach(
      (el, i, btns) =>
        (el.onclick = () => {
          const [name, check, what, title, done] = months[i]
          btns.forEach((b) => b.setAttribute('aria-pressed', el === b))
          $('.at-report .at-head p').textContent =
            t(COPY.interfaceIllustrativeReport.en, COPY.interfaceIllustrativeReport.nl) + name
          details.forEach((x) => (x.open = false))
          ;[
            [0, check, what],
            [2, title, done],
          ].forEach(([k, label, value]) => {
            $('summary', details[k]).textContent = label
            $('p', details[k]).textContent = value
          })
          details[2].open = true
          pulse(report)
        })
    )
  }
  if (FLOW_PAGE === 'booking' || FLOW_PAGE === 'webshop') {
    const booking = FLOW_PAGE === 'booking',
      btn = $('.ft-confirm>button'),
      box = $('.ft-confirm>div')
    const steps = booking
      ? t(COPY.interfaceRequestAChangeKeepTheNewTime.en, COPY.interfaceRequestAChangeKeepTheNewTime.nl)
      : t(
          COPY.interfaceReviewOrderConfirmSampleOrderPrepareOrder.en,
          COPY.interfaceReviewOrderConfirmSampleOrderPrepareOrder.nl
        )
    put(
      '.ft-confirm',
      `<div class="st-receipt" hidden><div aria-live="polite"></div><button type="button"></button><button type="button" hidden>${t(COPY.interfaceKeepOriginal.en, COPY.interfaceKeepOriginal.nl)}</button></div>`
    )
    const wrap = $('.st-receipt'),
      [action, undo] = all('button', wrap),
      status = $('div', wrap)
    let step = 0,
      start,
      alternative,
      editing = false
    function draw() {
      const output = $('.at-shop output').textContent
      const collect = +($('[name=ship]:checked')?.value || 0) === 0
      const selected = booking ? $('.at-times [aria-pressed=true]') : null
      if (step === 0 && selected) {
        start = selected
        alternative = $('.at-times button:not([disabled]):not([aria-pressed=true])')
      }
      const messages = booking
        ? t(
            [
              'Salon calendar · ' + output,
              'Move from ' +
                start.textContent +
                ' to ' +
                alternative?.textContent +
                '? The same treatment and price apply.',
              'Salon calendar updated · ' + output,
              'Sample visit cancelled. The slot is available again.',
            ],
            [
              'Salonagenda · ' + output,
              'Verplaatsen van ' +
                start.textContent +
                ' naar ' +
                alternative?.textContent +
                '? Behandeling en prijs blijven gelijk.',
              'Salonagenda bijgewerkt · ' + output,
              'Voorbeeldafspraak geannuleerd. Het tijdstip is weer vrij.',
            ]
          )
        : t(
            [
              'Check the frame size and delivery method.',
              'Order review · ' + output + ' · ' + (collect ? 'Pickup' : 'Delivery'),
              'Order V-104 received. The workshop has the frame size and model.',
              collect
                ? 'Ready for collection. The rider receives a pickup notice.'
                : 'Packed for delivery. The rider receives a tracking notice.',
            ],
            [
              'Controleer de framemaat en bezorgwijze.',
              'Bestelling controleren · ' + output + ' · ' + (collect ? 'Ophalen' : 'Bezorgen'),
              'Bestelling V-104 ontvangen. De werkplaats ziet maat en model.',
              collect
                ? 'Klaar om af te halen. De klant krijgt een afhaalbericht.'
                : 'Ingepakt voor bezorging. De klant krijgt een verzendbericht.',
            ]
          )
      status.textContent = messages[step]
      action.textContent = steps[step] + ' →'
      undo.hidden = !booking || step !== 1
      box.hidden = (step === 3 && booking) || wrap.hidden
    }
    btn.addEventListener('click', () => {
      wrap.hidden = btn.getAttribute('aria-expanded') !== 'true'
      step = 0
      draw()
    })
    action.onclick = () => {
      editing = true
      if (booking && step === 1) alternative.click()
      step = (step + 1) % 4
      draw()
      queueMicrotask(() => (editing = false))
    }
    undo.onclick = () => {
      step = 0
      draw()
      action.focus()
    }
    watch($('.at-shop output'), () => {
      if (!editing && !wrap.hidden) {
        step = 0
        draw()
      }
    })
  }
  if (FLOW_PAGE === 'solutions') {
    put(
      '.casebook',
      `<section class="st-day"><div><h2>${t(COPY.interfaceAtTheEndOfTheDay.en, COPY.interfaceAtTheEndOfTheDay.nl)}</h2><p>${t(COPY.interfaceEstimateTheTimeSpentCopyingDetailsAssigning.en, COPY.interfaceEstimateTheTimeSpentCopyingDetailsAssigning.nl)}</p></div><div><label>${t(COPY.interfaceRequestsPerDay.en, COPY.interfaceRequestsPerDay.nl)} <b></b><input type="range" min="1" max="40" value="8"></label><label>${t(COPY.interfaceMinutesSavedPerRequest.en, COPY.interfaceMinutesSavedPerRequest.nl)} <b></b><input type="range" min="0" max="15" value="3"></label><output></output><small>${t(COPY.interfaceIllustrationBasedOnYourInputsReviewAnd.en, COPY.interfaceIllustrationBasedOnYourInputsReviewAnd.nl)}</small></div></section>`
    )
    $('.casebook').after($('.st-day'))
    const controls = all('.st-day input')
    function render() {
      const [a, b] = controls.map((el) => {
        el.previousElementSibling.textContent = el.value
        return +el.value
      })
      $('.st-day output').textContent =
        a * b +
        t(COPY.interfaceMinPerDay.en, COPY.interfaceMinPerDay.nl) +
        ' · ' +
        a * b * 5 +
        t(COPY.interfaceMinInFiveDays.en, COPY.interfaceMinInFiveDays.nl)
    }
    controls.forEach((el) => (el.oninput = render))
    render()
    onChoice(() => {
      $('.flow-scene li button').textContent = F.crmStories[F.sector][1]
    })
    $('.ft-track button:last-child').addEventListener('click', () => {
      $('.flow-scene li button').textContent = F.crmStories[F.sector][1]
    })
  }
  if (FLOW_PAGE === 'installers') {
    put('#decision', `<p class="st-resolution" aria-live="polite"></p>`, 'afterend')
    function resolve() {
      const sel = $('#outcome'),
        ready = !$('#decision').hidden && !$('#received').hidden
      const msg = t(
        COPY.interfaceOpenNoRevenueConfirmedAQuestionIs.en,
        COPY.interfaceOpenNoRevenueConfirmedAQuestionIs.nl
      )
      $('.st-resolution').textContent = ready ? msg[sel.selectedIndex] : ''
    }
    $('#outcome').addEventListener('change', resolve)
    all('#quote,#reset,#simulate').forEach((el) => el.addEventListener('click', resolve))
    put(
      '.tracker>div:first-child',
      `<p>${t(COPY.interfaceWhatSStillOpen.en, COPY.interfaceWhatSStillOpen.nl)}</p><label class="st-value">${t(COPY.interfaceQuotesAwaitingAReply.en, COPY.interfaceQuotesAwaitingAReply.nl)}<input type="number" min="0" max="9999" value="4"></label><label class="st-value">${t(COPY.interfaceAverageQuote.en, COPY.interfaceAverageQuote.nl)}<input type="number" min="0" max="9999999" value="2500"></label><output class="st-exposure"></output>`
    )
    const values = all('.st-value input'),
      calc = () => {
        $('.st-exposure').textContent = values.every((e) => e.value && e.validity.valid)
          ? euros(values[0].value * values[1].value) +
            t(
              COPY.interfaceAwaitingADecisionExampleNotRevenue.en,
              COPY.interfaceAwaitingADecisionExampleNotRevenue.nl
            )
          : t(
              COPY.interfaceEnterTwoNonNegativeWholeNumbers.en,
              COPY.interfaceEnterTwoNonNegativeWholeNumbers.nl
            )
      }
    values.forEach((e) => (e.oninput = calc))
    calc()
  }
  if (FLOW_PAGE === 'connect') {
    const tools = t(
      COPY.interfaceYourWebsiteBookingFormWebshopQuoteForm.en,
      COPY.interfaceYourWebsiteBookingFormWebshopQuoteForm.nl
    )
    const targets = ['CRM', 'HubSpot', 'Pipedrive', 'Salesforce']
    const field = (label, items) =>
      `<label>${label}<select>${items.map((i) => `<option>${i}</option>`).join('')}</select></label>`
    put(
      '.at-trace',
      `<div class="st-tools">${field(t(COPY.interfaceFrom.en, COPY.interfaceFrom.nl), tools)}${field(t(COPY.interfaceTo.en, COPY.interfaceTo.nl), targets)}<small>${t(COPY.interfaceIllustrativeRouteAccessFieldsAndCompatibilityNeed.en, COPY.interfaceIllustrativeRouteAccessFieldsAndCompatibilityNeed.nl)}</small></div>`,
      'beforebegin'
    )
    const [from, to] = all('.st-tools select')
    function sync() {
      F.connections = [from.value, to.value]
      $('.at-trace').dispatchEvent(new Event('change'))
      $('.ed-log strong').textContent = F.crmStories[F.sector][0] + ' · ' + to.value
    }
    from.onchange = to.onchange = sync
    onChoice(() => {
      from.selectedIndex = [1, 2, 3, 1, 3, 0, 3][F.s.business] || 0
      sync()
    })
  }
  if (FLOW_PAGE === 'intake') {
    put(
      '.at-trace',
      `<details class="st-missed"><summary>${t(COPY.interfaceWhatIfNobodyPicksItUp.en, COPY.interfaceWhatIfNobodyPicksItUp.nl)}</summary><p></p><button type="button">${t(COPY.interfaceAssignTheRequest.en, COPY.interfaceAssignTheRequest.nl)} →</button></details>`,
      'afterend'
    )
    const missed = $('.st-missed')
    function lost() {
      const [name, task, owner] = F.crmStories[F.sector]
      $('p', missed).textContent =
        name +
        ' · ' +
        task +
        t(COPY.interfaceMonday0900NoOwnerNoCallback.en, COPY.interfaceMonday0900NoOwnerNoCallback.nl)
      $('button', missed).hidden = false
    }
    $('button', missed).onclick = (e) => {
      const [who, , owner] = F.crmStories[F.sector]
      $('p', missed).textContent =
        owner +
        t(COPY.interfaceNowHasATaskToCall.en, COPY.interfaceNowHasATaskToCall.nl) +
        who +
        t(
          COPY.interfaceTodayTheOpenRequestStaysVisibleUntil.en,
          COPY.interfaceTodayTheOpenRequestStaysVisibleUntil.nl
        )
      e.target.hidden = true
    }
    missed.ontoggle = lost
    onChoice(lost)
  }
  if (FLOW_PAGE === 'guide') {
    const opts = $('.ed-review select')
    function result() {
      const box = $('.ft-result')
      if (opts.selectedIndex < 1) return
      const count = all('.call-checklist input:checked').length
      const title =
        t(COPY.interfaceYourFormCheck.en, COPY.interfaceYourFormCheck.nl) +
        ' · ' +
        (F.businesses[F.s.business] || 'Flowtus')
      const file = $('a[download]', box)
      if (file)
        file.href =
          'data:text/plain;charset=utf-8,' +
          encodeURIComponent(
            title + '\n' + count + '/4\n' + decodeURIComponent(file.href.split(',').slice(1).join(','))
          )
      put(
        box,
        `<div class="st-diagnosis"><strong>${title}</strong><span>${count} / 4 ${t(COPY.interfaceChecked.en, COPY.interfaceChecked.nl)}</span><h3>${opts.selectedOptions[0].textContent}</h3></div>`,
        'afterbegin'
      )
    }
    opts.addEventListener('change', result)
    $('.call-checklist').addEventListener('change', result)
    document.addEventListener('ftchoice', () => change(opts))
  }
  if (FLOW_PAGE === 'crm') {
    const lead = $('.crm-lead')
    if (!F.record) {
      put(
        '.at-cross',
        `<div class="st-tour"><div><h2>${t(COPY.interfaceStartWithOneCallback.en, COPY.interfaceStartWithOneCallback.nl)}</h2><p></p></div><a class="ft-link"></a></div>`
      )
      $('.at-cross').after($('.st-tour'))
      onChoice(() => {
        const [who, task, owner] = F.crmStories[F.sector]
        $('.st-tour p').textContent =
          task +
          ' · ' +
          owner +
          t(COPY.interfaceNeedsToFollowUpWith.en, COPY.interfaceNeedsToFollowUpWith.nl) +
          who +
          t(COPY.interfaceFindTheQuoteCheckTheNotesAnd.en, COPY.interfaceFindTheQuoteCheckTheNotesAnd.nl)
        const link = $('.st-tour a')
        link.href = root + 'crm?story=' + F.sector + '#crm-preview'
        link.textContent = t(COPY.interfaceOpen.en, COPY.interfaceOpen.nl) + who + ' ↗'
      })
    }
  }
})()
