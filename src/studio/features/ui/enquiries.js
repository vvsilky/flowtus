;(() => {
  const nl = document.documentElement.lang === 'nl',
    t = (a, b) => (nl ? a : b)
  const $ = (sel) => document.querySelector(sel)
  const jump = (el) => {
    el.focus({ preventScroll: true })
    el.scrollIntoView({ block: 'center' })
  }
  const nav = $('#navigation')
  nav?.addEventListener('click', (e) => {
    if (!e.target.closest('a,button')) return
    if (nav.classList.contains('open')) $('.toggle').click()
    else nav.querySelectorAll('details[open]').forEach((menu) => (menu.open = false))
  })
  if (FLOW_PAGE === 'installers') {
    // This demonstration has no form submission, storage or outbound calls.
    if ($('#simulate')) {
      const job = $('#job'),
        when = $('#when'),
        send = $('#simulate')
      const office = $('.office-body'),
        quote = $('#quote'),
        reset = $('#reset')
      const owners = ['Sam Bos', 'Max Smit', 'Noor Vos']
      const rows = [...job.options].map((option, i) => {
        const row = document.createElement('div')
        row.append(document.createElement('dt'), document.createElement('dd'))
        row.firstChild.textContent = option.text
        row.lastChild.textContent = owners[i]
        $('#assignments').append(row)
        return row
      })
      job.onchange = () => rows.forEach((row, i) => row.classList.toggle('assigned', i === job.selectedIndex))
      job.onchange()
      const decision = $('#decision'),
        outcome = $('#outcome'),
        reassign = $('#reassign')
      let owner = 0,
        quoted = false
      const amounts = ['€8.400', '€1.450', '€5.200']
      function renderTask() {
        const status = quoted ? outcome.value : 'new'
        const [label, task, due, note] = {
          new: [
            t(COPY.interfaceNewRequest.nl, COPY.interfaceNewRequest.en),
            t(COPY.interfaceCallEva.nl, COPY.interfaceCallEva.en),
            when.value,
            t(
              COPY.interfacePropertyTypeMissingAskEvaBeforePreparing.nl,
              COPY.interfacePropertyTypeMissingAskEvaBeforePreparing.en
            ),
          ],
          pending: [
            t(COPY.interfaceOpenQuote.nl, COPY.interfaceOpenQuote.en),
            t(COPY.interfaceCheckQuoteDecision.nl, COPY.interfaceCheckQuoteDecision.en),
            t(COPY.interfaceIn2WorkingDays1000.nl, COPY.interfaceIn2WorkingDays1000.en),
            t(COPY.interfaceCheckForAReplyFromEvaBefore.nl, COPY.interfaceCheckForAReplyFromEvaBefore.en),
          ],
          reply: [
            t(COPY.interfaceQuestionReceived.nl, COPY.interfaceQuestionReceived.en),
            t(COPY.interfaceAnswerQuestion.nl, COPY.interfaceAnswerQuestion.en),
            t(COPY.interfaceToday.nl, COPY.interfaceToday.en),
            t(
              COPY.interfaceReminderStoppedAnswerTheQuestionAndAgree.nl,
              COPY.interfaceReminderStoppedAnswerTheQuestionAndAgree.en
            ),
          ],
          accept: [
            t(COPY.interfaceAccepted.nl, COPY.interfaceAccepted.en),
            t(COPY.interfaceScheduleInstallation.nl, COPY.interfaceScheduleInstallation.en),
            t(COPY.interfaceToday.nl, COPY.interfaceToday.en),
            t(
              COPY.interfaceReminderStoppedConfirmTheSchedule.nl,
              COPY.interfaceReminderStoppedConfirmTheSchedule.en
            ),
          ],
          decline: [
            t(COPY.interfaceDeclined.nl, COPY.interfaceDeclined.en),
            t(COPY.interfaceClosed.nl, COPY.interfaceClosed.en),
            '—',
            t(
              COPY.interfaceReminderStoppedNoFurtherAction.nl,
              COPY.interfaceReminderStoppedNoFurtherAction.en
            ),
          ],
        }[status]
        $('#job-status').textContent = job.value + ' · ' + label
        $('#assignee').textContent = owners[owner]
        $('#task').textContent = task
        $('#due').textContent = due
        $('#quote-note').textContent =
          (quoted
            ? t(COPY.interfaceSampleQuote.nl, COPY.interfaceSampleQuote.en) +
              (nl ? amounts[job.selectedIndex] : amounts[job.selectedIndex].replace('.', ',')) +
              ' · '
            : '') + note
        decision.hidden = !quoted
        reassign.disabled = status === 'decline'
        quote.hidden = quoted
      }
      send.onclick = () => {
        if (send.disabled) return
        job.disabled = when.disabled = send.disabled = true
        owner = job.selectedIndex
        send.firstChild.nodeValue = t(COPY.interfaceSampleReceived.nl, COPY.interfaceSampleReceived.en)
        $('#rule-note').hidden = $('#waiting').hidden = true
        $('#received').hidden = reset.hidden = false
        renderTask()
        jump(office)
      }
      reassign.onclick = () => {
        owner = (owner + 1) % owners.length
        renderTask()
      }
      quote.onclick = () => {
        quoted = true
        renderTask()
        jump(outcome)
      }
      outcome.onchange = renderTask
      reset.onclick = () => {
        job.disabled = when.disabled = send.disabled = false
        send.firstChild.nodeValue = t(COPY.interfaceSendSampleRequest.nl, COPY.interfaceSendSampleRequest.en)
        $('#rule-note').hidden = $('#waiting').hidden = false
        $('#received').hidden = reset.hidden = quote.hidden = true
        outcome.value = 'pending'
        quoted = false
        jump(job)
      }
      const download = $('#tracker-download')
      download.hidden = false
      download.onclick = () => {
        const header = t(
          COPY.interfaceQuoteIDRequestDateInstallationPropertyType.nl,
          COPY.interfaceQuoteIDRequestDateInstallationPropertyType.en
        )
        const url = URL.createObjectURL(
          new Blob(['\uFEFF' + header + '\r\n'], { type: 'text/csv;charset=utf-8' })
        )
        const link = document.createElement('a')
        link.href = url
        link.download = t(COPY.interfaceQuoteTrackerCsv.nl, COPY.interfaceQuoteTrackerCsv.en)
        document.body.append(link)
        link.click()
        link.remove()
        setTimeout(() => URL.revokeObjectURL(url), 30000)
      }
    }
  }
  if (FLOW_PAGE === 'costs') {
    const comparison = $('.cost-compare')
    if (comparison) {
      const chosen = $('#chosen'),
        alternative = $('#alternative'),
        period = $('#months')
      const format = new Intl.NumberFormat(nl ? 'nl-NL' : 'en-GB', { maximumFractionDigits: 0 })
      const euro = (n) => '€' + format.format(n)
      const scope = {
        Landing: t('Website, hosting en CRM.', 'Website, hosting and CRM.'),
        Business: t('Maandelijkse e-mails en opvolging.', 'Monthly campaigns and follow-up.'),
        Website: t('Vanafprijs voor één werkproces.', 'Starting price for one workflow.'),
      }
      chosen.value = 'Landing'
      alternative.value = 'Business'
      function price(select) {
        const option = select.selectedOptions[0]
        const setup = Number(option.dataset.setup),
          monthly = Number(option.dataset.monthly)
        const total = setup + Number(period.value) * monthly
        return {
          total,
          name: option.textContent,
          formula: euro(setup) + ' + ' + period.value + ' × ' + euro(monthly) + ' = ' + euro(total),
        }
      }
      function compare() {
        if (chosen.value === alternative.value) {
          const other = this === alternative ? chosen : alternative
          other.value = other.value === 'Business' ? 'Landing' : 'Business'
        }
        const a = price(chosen),
          b = price(alternative)
        const output = comparison.querySelector('output')
        output.replaceChildren()
        for (const row of [a, b]) {
          const line = document.createElement('div'),
            label = document.createElement('strong')
          label.textContent = row.name
          line.append(label, document.createTextNode(row.formula))
          output.append(line)
        }
        const difference = document.createElement('p')
        difference.textContent =
          t(COPY.interfaceDifferenceExclVAT.nl, COPY.interfaceDifferenceExclVAT.en) +
          ' · ' +
          euro(Math.abs(a.total - b.total))
        output.append(difference)
        comparison.querySelector('.plan-scope').textContent =
          a.name + ' — ' + scope[chosen.value] + ' ' + b.name + ' — ' + scope[alternative.value]
      }
      for (const input of [chosen, alternative, period]) input.addEventListener('change', compare)
      compare()
      comparison.querySelector('button').onclick = () => {
        const a = price(chosen)
        $('#project').dispatchEvent(
          new CustomEvent('startbrief', {
            detail: {
              interest: 'website',
              text:
                t(COPY.interfaceIDLikeToDiscuss.nl, COPY.interfaceIDLikeToDiscuss.en) +
                a.name +
                ' (' +
                period.selectedOptions[0].textContent +
                ', ' +
                euro(a.total) +
                t(COPY.interfaceExclVAT3.nl, COPY.interfaceExclVAT3.en),
            },
          })
        )
      }
      comparison.hidden = false
    }
  }
  // Carry only a coarse source and public route. No cookies or raw referrer storage.
  const params = new URLSearchParams(location.search)
  const source = (() => {
    const tag = params.get('utm_source')
    if (['gclid', 'gbraid', 'wbraid', 'msclkid', 'dclid', 'fbclid'].some((key) => params.has(key)))
      return 'unknown'
    if (
      params.has('utm_medium') &&
      /^(cpc|ppc|cpm|paid.*|display|retargeting)$/i.test(params.get('utm_medium'))
    )
      return 'unknown'
    if (tag !== null)
      return ['partner', 'referral', 'linkedin', 'directory', 'organic'].includes(tag) ? tag : 'unknown'
    if ([...params.keys()].some((key) => key.startsWith('utm_'))) return 'unknown'
    try {
      const from = new URL(document.referrer)
      const engines = [
        'google.com',
        'google.nl',
        'google.hu',
        'google.co.uk',
        'google.de',
        'google.be',
        'bing.com',
        'duckduckgo.com',
        'search.yahoo.com',
        'ecosia.org',
        'search.brave.com',
      ]
      if (from.protocol === 'https:' && engines.includes(from.hostname.replace(/^www\./, '')))
        return 'organic'
    } catch {
      /* Missing referrers stay unknown. */
    }
    return 'unknown'
  })()
  const origins = [
    'home',
    'installers',
    'website',
    'webshop',
    'booking',
    'costs',
    'haarlem',
    'brief',
    'contact',
    'start',
    'services',
    'care',
    'solutions',
    'connect',
    'assist',
    'intake',
    'work',
    'products',
    'guide',
    'other',
  ]
  const route = location.pathname.split('/')[2] || 'home'
  const entry = [params.get('entry'), route, 'other'].find((key) => origins.includes(key))
  // Keep the link graph canonical. Attach attribution only during a real navigation.
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]')
    if (
      !link ||
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      link.target
    )
      return
    if (link.getAttribute('href').startsWith('#') || link.hasAttribute('download')) return
    const url = new URL(link.href)
    if (url.origin !== location.origin || !/^\/(en|nl)\//.test(url.pathname)) return
    url.searchParams.set('entry', entry)
    if (source !== 'unknown') url.searchParams.set('utm_source', source)
    else url.searchParams.delete('utm_source')
    event.preventDefault()
    location.assign(url.href)
  })
  const prices = $('.estimates')
  if (prices && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    prices.addEventListener('change', (event) => {
      for (const value of event.target
        .closest('.estimate-panel')
        .querySelectorAll('[data-year],[data-base]')) {
        value.animate(
          [
            { opacity: 0.55, transform: 'translateY(3px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 220, easing: 'ease-out' }
        )
      }
    })
  }
})()
