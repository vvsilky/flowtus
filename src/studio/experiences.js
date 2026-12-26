;(() => {
  const F = flowChoice,
    { t, root, $, all, page, motion, q, put, pulse, change, tiny, route } = F
  if (!$('footer')) return
  const schedule = t(
    COPY.interfaceInstallerSalonStudioRestaurantShopGarage.en,
    COPY.interfaceInstallerSalonStudioRestaurantShopGarage.nl
  )
  function swipe(zone, fn) {
    let start
    zone.style.touchAction = 'pan-y pinch-zoom'
    zone.addEventListener('pointerdown', (e) => {
      if (e.isPrimary && e.pointerType !== 'mouse') start = e
    })
    zone.addEventListener('pointercancel', () => (start = null))
    zone.addEventListener('pointerup', (e) => {
      if (start && start.pointerId === e.pointerId) {
        const x = start.clientX - e.clientX,
          y = start.clientY - e.clientY
        if (Math.abs(x) > 46 && Math.abs(x) > Math.abs(y) * 1.6) fn(Math.sign(x))
        start = null
      }
    })
  }
  if (FLOW_PAGE === 'products') {
    const rail = $('.at-rail'),
      record = $('.at-record'),
      steps = all('.at-timeline article'),
      [prev, next] = all('.at-state button')
    let step = 0,
      scene = F.sector
    for (let i = 3; i < 6; i++)
      put(
        '.at-rail .at-options',
        `<label><input type="radio" name="scenario" value="${i}"><span>${schedule[i]}</span></label>`
      )
    const actions = t(
      COPY.interfaceSendAReceiptAssignTheEnquiryPrepare.en,
      COPY.interfaceSendAReceiptAssignTheEnquiryPrepare.nl
    )

    record.setAttribute('aria-live', 'polite')
    $('.ed-console h2').innerHTML = t(COPY.interfaceNowItSYourTurn.en, COPY.interfaceNowItSYourTurn.nl)
    const clock = steps.map((a) => $('time', a).textContent)
    steps.forEach((a, i) => {
      const title = $('h3', a)
      const label = title.textContent
      title.innerHTML = `<button type="button" aria-expanded="false">${label}</button>`
      $('button', a).onclick = () => show(i)
    })
    function show(i) {
      if (i < 0 || i > 4) return
      step = i
      const [name, task, owner, ...details] = F.crmStories[scene]
      $('[name=scenario][value="' + scene + '"]').checked = true
      $('strong', record).textContent = name + ' · ' + task
      $('p', record).textContent = [
        t(COPY.interfaceNewEnquiry.en, COPY.interfaceNewEnquiry.nl),
        t(COPY.interfaceReceiptSent.en, COPY.interfaceReceiptSent.nl),
        t(COPY.interfaceAssignedTo.en, COPY.interfaceAssignedTo.nl) + owner,
        t(COPY.interfaceQuoteSentBy.en, COPY.interfaceQuoteSentBy.nl) + owner,
        owner + t(COPY.interfaceCallBackToday.en, COPY.interfaceCallBackToday.nl),
      ][i]
      $('output', record).textContent = clock[i]
      $('.instrument', record).dataset.art = ['quote', 'quote', 'crm', 'auto', 'calendar'][i]
      $('.at-owner', record).textContent =
        [
          t(COPY.interfaceWebsiteForm.en, COPY.interfaceWebsiteForm.nl),
          t(COPY.interfaceEmail.en, COPY.interfaceEmail.nl),
          owner,
          owner,
          owner,
        ][i] +
        ' · ' +
        [
          t(COPY.interfaceInbox.en, COPY.interfaceInbox.nl),
          t(COPY.interfaceAcknowledged.en, COPY.interfaceAcknowledged.nl),
          t(COPY.interfaceInProgress.en, COPY.interfaceInProgress.nl),
          t(COPY.interfaceAwaitingReply.en, COPY.interfaceAwaitingReply.nl),
          t(COPY.interfaceDueToday.en, COPY.interfaceDueToday.nl),
        ][i]
      $('.at-progress', record).style.setProperty('--pos', (i + 1) * 20 + '%')
      steps.forEach((a, j) => {
        a.classList.toggle('now', j === i)
        $('p', a).textContent = details[j]
        $('button', a).setAttribute('aria-expanded', i === j)
      })
      $('.ed-next').textContent = actions[i] + (i === 4 ? name : '')
      prev.disabled = i === 0
      next.disabled = i === 4
      const href = root + 'crm?story=' + scene + '#crm-preview'
      all('.ed-console>a,.ed-console .at-cross a:first-child').forEach((x) => (x.href = href))
      $('.ed-console .at-cross a').textContent =
        t(COPY.interfaceOpenTheRecordFor.en, COPY.interfaceOpenTheRecordFor.nl) + name + ' ↗'
      $('.ed-console p').textContent =
        t(COPY.interfacePickUpTheConversationWith.en, COPY.interfacePickUpTheConversationWith.nl) +
        name +
        t(COPY.interfaceOpenTheSampleQuoteCheckTheNotes.en, COPY.interfaceOpenTheSampleQuoteCheckTheNotes.nl)
      pulse($('.ed-record-body'), undefined, 240)
    }
    prev.onclick = () => show(step - 1)
    next.onclick = () => show(step + 1)
    rail.addEventListener('change', (e) => {
      if (e.target.name === 'scenario') {
        scene = +e.target.value
        show(0)
      }
    })
    swipe(record, (x) => show(step + x))
    document.addEventListener('ftchoice', () => {
      scene = F.sector
      show(0)
    })
    show(0)
  }
  if (FLOW_PAGE === 'crm') {
    const lead = $('.crm-lead')
    if (F.record) {
      const [who, what, owner] = F.record
      $('h1', lead).textContent = who + ' · ' + what
      $('.crm-lead p').textContent =
        owner +
        t(COPY.interfaceSentTheQuoteCheckTheNotesOpen.en, COPY.interfaceSentTheQuoteCheckTheNotesOpen.nl)
      const lang = $('.actions [hreflang]:not([aria-current])')
      if (lang) lang.href = lang.pathname + '?story=' + q.get('story') + '#crm-preview'
    }
    const notes = all('.story dl.notes>div')
    notes.forEach((item) => {
      const el = document.createElement('details')
      el.innerHTML =
        '<summary>' + $('dt', item).textContent + '</summary><p>' + $('dd', item).textContent + '</p>'
      item.replaceWith(el)
    })
    const list = $('.story dl.notes')
    if (list) {
      const el = document.createElement('div')
      el.className = 'ft-manual'
      el.append(...list.children)
      list.replaceWith(el)
    }
    const links = all('.at-cross a')
    put(
      links[0],
      route(
        'crm?story=' + F.sector + '#crm-preview',
        t(COPY.interfaceTryACallback.en, COPY.interfaceTryACallback.nl)
      ),
      'afterend'
    )
    if (!F.record)
      document.addEventListener('ftchoice', () => {
        links[0].nextElementSibling.href = root + 'crm?story=' + F.sector + '#crm-preview'
      })
    if (F.record) links[0].nextElementSibling.remove()
  }
  if (FLOW_PAGE === 'work') {
    all('.ed-mini').forEach((el) => {
      const a = $('a', el)
      a.textContent = t(COPY.pagesPhonePreview.en, COPY.pagesPhonePreview.nl) + ' ↗'
      $('.live-actions', el.closest('section')).append(el)
      $('img', el).remove()
    })
    const img = (id) => $('#' + id + ' .project-spreads-photo img')
    const menu = all('.at-menu>div')
    menu.forEach((row, i) => {
      const b = document.createElement('button')
      b.type = 'button'
      b.innerHTML = row.innerHTML
      b.setAttribute('aria-pressed', 'false')
      row.replaceChildren(b)
      b.onclick = () => {
        const selected = b.getAttribute('aria-pressed') === 'true'
        menu.forEach((r) => $('button', r).setAttribute('aria-pressed', r === row && !selected))
        img('lardo').src = '/art/lardo' + (selected ? '' : 'abc'[i]) + '.webp'
        pulse(
          img('lardo'),
          [
            { scale: 1.07, opacity: 0.6 },
            { scale: 1, opacity: 1 },
          ],
          420
        )
      }
    })
    let dish = -1
    swipe($('#lardo .project-spreads-photo'), (n) => {
      dish = (dish + n + 3) % 3
      $('button', menu[dish]).click()
    })
    put('#lardo .project-spreads-photo', '<span class="ft-table"></span>')
    const guests = () =>
      ($('.ft-table').textContent =
        t(COPY.interfaceTableFor.en, COPY.interfaceTableFor.nl) +
        $('#people').value +
        '   ·   ' +
        $('#lardo output').textContent)
    $('#people').addEventListener('change', guests)
    guests()
    put('#veloc .project-spreads-photo', '<span class="ft-ride"></span>')
    function bike() {
      const id = +$('[name=bike]:checked').value
      $('.ft-ride').textContent =
        t(COPY.interfaceRoadAllRoadAero.en, COPY.interfaceRoadAllRoadAero.nl)[id] +
        '  /  ' +
        $('#frame').value
      if (!img('veloc').src.includes('veloccover')) $('#veloc').dataset.model = id
    }
    $('#veloc .at-sample').addEventListener('ftwork', bike)
    bike()
    put('#nora .at-sample', '<div class="ft-clock"></div>')
    function time() {
      const m =
        570 +
        [60, 90, 30][+($('#nora .open-photo').dataset.optionsKey?.match(/pick=(\d)/)?.[1] || 0)] +
        15 * Number($('#massage').checked)
      $('.ft-clock').textContent =
        t(COPY.interfaceStart0930ReadyAt.en, COPY.interfaceStart0930ReadyAt.nl) +
        Math.floor(m / 60) +
        ':' +
        String(m % 60).padStart(2, '0')
    }
    $('#nora .at-sample').addEventListener('ftwork', time)
    time()
    put('#apex .project-spreads-photo', '<span class="ft-approval"></span>')
    const inspect = () => {
      const [a, b] = all('[name=repairChoice]').map((x) => x.checked)
      $('.ft-approval').textContent =
        (b
          ? t(COPY.interfaceService.en, COPY.interfaceService.nl)
          : a
            ? t(COPY.interfaceDiagnostics.en, COPY.interfaceDiagnostics.nl)
            : t(COPY.interfaceInspection.en, COPY.interfaceInspection.nl)) +
        '   /   ' +
        $('#apex output').textContent
      if (a || b)
        pulse(
          img('apex'),
          [
            { clipPath: 'polygon(0 0,25% 0,0 100%,0 100%)' },
            { clipPath: 'polygon(0 0,125% 0,100% 100%,0 100%)' },
          ],
          420
        )
    }
    $('#apex .at-sample').addEventListener('ftwork', inspect)
    inspect()
  }
  if (FLOW_PAGE === 'solutions') {
    const lis = all('.flow-scene li')
    const original = lis.map((el) => [$('button', el).textContent, $('p', el).textContent])
    put(
      '.flow-scene ol',
      `<div class="ft-track"><button type="button">${t(COPY.interfaceByHand.en, COPY.interfaceByHand.nl)}</button><button type="button">${t(COPY.interfaceWithFlowtus.en, COPY.interfaceWithFlowtus.nl)}</button></div>`,
      'beforebegin'
    )
    const controls = all('.ft-track button')
    function mode(manual) {
      const [name, task, owner, request, , assign, , follow] = F.crmStories[F.sector]
      const salon = F.s.business === 3
      const note = $('.casebook figcaption')
      $('strong', note).textContent = name + ' · ' + task
      note.lastChild.textContent =
        owner + t(COPY.interfaceToCallTomorrowAt1000.en, COPY.interfaceToCallTomorrowAt1000.nl)
      const auto = [
        [original[0][0], request],
        [t(COPY.interfaceAssignedTo2.en, COPY.interfaceAssignedTo2.nl) + owner, assign],
        [
          salon ? t(COPY.interfaceVisitReminder.en, COPY.interfaceVisitReminder.nl) : original[2][0],
          salon
            ? t(
                COPY.interfaceAfterConfirmationNoorGetsAReminderWith.en,
                COPY.interfaceAfterConfirmationNoorGetsAReminderWith.nl
              )
            : follow,
        ],
      ]

      const hand = t(
        [
          ['Read the inbox', request],
          [
            'Forward the details',
            'Someone forwards the message to ' + owner + ' and copies the request into a list.',
          ],
          ['Check the list', owner + ' checks for a reply and sets a reminder by hand.'],
        ],
        [
          ['Inbox lezen', request],
          [
            'Gegevens doorsturen',
            'Een collega stuurt het bericht naar ' + owner + ' en zet de aanvraag op de lijst.',
          ],
          ['Lijst nakijken', owner + ' kijkt of er antwoord is en maakt een herinnering.'],
        ]
      )
      $('.flow-caption button').click()
      controls.forEach((b, i) => b.setAttribute('aria-pressed', manual === !i))
      lis.forEach((el, i) => {
        const [h, p] = (manual ? hand : auto)[i]
        $('button', el).textContent = h
        $('p', el).textContent = p
      })
      pulse($('.flow-scene ol'))
    }
    controls.forEach((b, i) => (b.onclick = () => mode(!i)))
    document.addEventListener('ftchoice', () => mode(false))
    mode(false)
  }
  if (FLOW_PAGE === 'booking' || FLOW_PAGE === 'webshop') {
    const booking = FLOW_PAGE === 'booking',
      shop = $('.at-shop'),
      panel = $('.at-shopbody>div')
    put(
      'main>.discover-story',
      `<div class="ft-confirm"><button type="button" aria-expanded="false">${booking ? t(COPY.interfacePreviewAppointmentConfirmation.en, COPY.interfacePreviewAppointmentConfirmation.nl) : t(COPY.interfacePreviewBasket.en, COPY.interfacePreviewBasket.nl)} ↓</button><div hidden></div></div>`,
      'beforebegin'
    )
    const result = $('.ft-confirm>div'),
      btn = $('.ft-confirm button')
    function update() {
      const chosen = $('[name=model]:checked').parentNode.textContent
      const parts = booking
        ? [
            $('.at-day [aria-pressed=true]').textContent,
            chosen,
            $('#extra-time').checked ? t(COPY.interfaceScalpMassage.en, COPY.interfaceScalpMassage.nl) : '',
          ]
        : [chosen, $('#frame').value, $('[name=ship]:checked').parentNode.textContent]
      result.innerHTML = `<strong>${parts.filter(Boolean).join(' · ')}</strong><span>${$('output', shop).textContent}</span><small>${t(COPY.interfaceFictionalExampleNothingHasBeenBookedOr.en, COPY.interfaceFictionalExampleNothingHasBeenBookedOr.nl)}</small>`
      pulse(result)
    }
    btn.onclick = () => {
      result.hidden = !result.hidden
      btn.setAttribute('aria-expanded', !result.hidden)
      if (!result.hidden) update()
    }
    new MutationObserver(() => {
      if (!result.hidden) update()
    }).observe($('output', shop), { childList: true })
    swipe($('.at-shopbody img'), (n) => {
      const opts = all('[name=model]')
      opts[(opts.findIndex((x) => x.checked) + n + 3) % 3].click()
    })
  }
  if (FLOW_PAGE === 'website') {
    const taps = all('.ed-craft-tabs button')
    swipe($('.ed-detail'), (x) =>
      taps[(taps.findIndex((a) => a.getAttribute('aria-pressed') === 'true') + x + 4) % 4].click()
    )
    put('.ed-detail', '<span class="ft-focus" aria-hidden="true"></span>')
  }

  if (['intake', 'connect', 'assist'].includes(page)) {
    const crm = FLOW_PAGE === 'connect',
      chat = FLOW_PAGE === 'assist',
      old = $(chat ? 'img.plate' : '.spread>.quote')
    const art = document.createElement('div')
    art.className = 'ft-art ft-' + page
    old.before(art)
    if (!chat) {
      const block = document.createElement('details')
      block.className = 'ft-fees'
      block.innerHTML =
        '<summary>' +
        (crm ? 'Customer Growth · ' + $('dd', old).textContent + t('/month','/maand') : 'AI & Automation · ' + $('dd', old).textContent) +
        '</summary>'
      $('.' + 'spread' + '>div:first-child').append(block)
      block.append(old)
    } else old.remove()
    if (crm) {
      const strand = (y) =>
        Array.from(
          { length: 14 },
          (_, j) =>
            `<path d="M75 ${y + j} C210 ${y + j * 3 - 14} 165 ${190 - j * 2} 303 ${190 + j} S410 ${385 - y - j * 3} 530 ${385 - y - j}" opacity="${0.34 + j * 0.024}"/>`
        ).join('')
      art.innerHTML = `<svg viewBox="0 0 600 400" aria-hidden="true" fill="none" stroke="#c6a9ff"><g>${strand(85) + strand(286)}</g><path class="ft-signal" stroke="#fff" stroke-width="4" d="M75 85C210 85 165 190 303 190S410 300 530 300"/></svg>
  ${['web', 'quote', 'crm', 'auto', 'calendar'].map((a, i) => `<div>${tiny(a)}<span>${t(COPY.interfaceWebsiteInboxCRMTeamReminder.en, COPY.interfaceWebsiteInboxCRMTeamReminder.nl)[i]}</span></div>`).join('')}`
    } else if (chat) {
      art.innerHTML = `<img src="/art/ai.webp" alt=""><div><span>NÓRA · ${t(COPY.interfaceExample4.en, COPY.interfaceExample4.nl)}</span><strong>${t(COPY.interfaceCanIComeInTomorrow.en, COPY.interfaceCanIComeInTomorrow.nl)}</strong><a href="#conversation">${t(COPY.interfaceSeeWhoAnswers.en, COPY.interfaceSeeWhoAnswers.nl)} ↓</a></div>`
      $('.at-chat').id = 'conversation'
      const last = $('.at-talk article:last-child')
      put(
        last,
        `<button class="ft-pass" type="button" aria-expanded="false">${t(COPY.interfacePreviewHandover.en, COPY.interfacePreviewHandover.nl)} ↗</button><div class="ft-staff" hidden></div>`
      )
      $('.ft-pass').onclick = (e) => {
        const box = $('.ft-staff')
        box.hidden = !box.hidden
        e.currentTarget.setAttribute('aria-expanded', !box.hidden)
        box.textContent = t(
          COPY.interfaceSalonInboxDepositQuestionLivChecksThe.en,
          COPY.interfaceSalonInboxDepositQuestionLivChecksThe.nl
        )
        pulse(box)
      }
      all('.at-talk button[data-ask]').forEach((x) =>
        x.addEventListener('click', () => pulse($('.at-talk article:not([hidden])')))
      )
    } else {
      art.innerHTML = `<div class="ft-letter"><div><span>${t(COPY.interfaceNewEnquiry.en, COPY.interfaceNewEnquiry.nl)} <time>17:42</time></span><strong>${t(COPY.interfaceCouldYouSendAQuote.en, COPY.interfaceCouldYouSendAQuote.nl)}</strong></div><div><span>${t(COPY.interfaceReceived.en, COPY.interfaceReceived.nl)} <time>17:43</time></span><strong>${t(COPY.interfaceWeLlCallOnMonday.en, COPY.interfaceWeLlCallOnMonday.nl)}</strong></div>${tiny('quote')}</div>`
    }
  }
  if (FLOW_PAGE === 'care') {
    const calls = all('.story a.book-call')
    calls.forEach((a) => {
      if (a.previousElementSibling?.matches('a.book-call')) a.remove()
    })
  }
  if (FLOW_PAGE === 'guide') {
    const options = $('.ed-review select')
    put('.ed-review', '<div class="ft-result"></div>')
    const update = () => {
      const idx = options.selectedIndex - 1,
        box = $('.ft-result'),
        checks = all('.call-checklist input')
      box.replaceChildren()
      if (idx < 0) return
      const routes = ['website', 'intake', 'connect', 'solutions', 'care']
      const actions = t(
        COPY.interfaceCheckTheMobileRouteExploreFormDesign.en,
        COPY.interfaceCheckTheMobileRouteExploreFormDesign.nl
      )
      const todo = checks.filter((c) => !c.checked).map((c) => c.nextElementSibling.textContent)
      box.innerHTML =
        (todo.length
          ? '<small>' +
            t(COPY.interfaceStillToCheck.en, COPY.interfaceStillToCheck.nl) +
            ' · ' +
            todo.join(' / ') +
            '</small>'
          : '') +
        route(routes[idx], actions[idx]) +
        '<a class="ft-link" download="Flowtus.txt">' +
        t(COPY.interfaceSaveActionPlan.en, COPY.interfaceSaveActionPlan.nl) +
        ' ↓</a>'
      box.lastElementChild.href =
        'data:text/plain;charset=utf-8,' +
        encodeURIComponent(
          [
            'Flowtus',
            options.selectedOptions[0].textContent,
            $('.ed-review p').textContent,
            ...checks.map((c) => (c.checked ? '✓ ' : '□ ') + c.parentElement.textContent),
          ].join('\n')
        )
    }
    options.addEventListener('change', update)
    $('.call-checklist').addEventListener('change', update)
  }
  if (FLOW_PAGE === 'faq') {
    const keys = ['products','website','connect','intake','costs','contact','connect#example','website']
    const titles = t(
      ['Try Flowtus CRM','Business Launch','Customer Growth','AI & Automation','Calculate costs','Free growth review','Sample report','Your first website'],
      ['Probeer Flowtus CRM','Business Launch','Customer Growth','AI & Automation','Kosten berekenen','Gratis groeiscan','Voorbeeldrapport','Je eerste website']
    )
    all('.ed-group details').forEach((el, i) => put(el, route(keys[i], titles[i])))
  }
  if (FLOW_PAGE === 'privacy') {
    const links = all('.privacy-page section').map((el, i) => {
      if (!el.id) el.id = 'topic-' + i
      return `<a href="#${el.id}">${$('h2', el).textContent}</a>`
    })
    put('.privacy-page .lead', '<nav class="ft-contents">' + links.join('') + '</nav>')
  }
  if (FLOW_PAGE === 'contact')
    put(
      '.appointment .call-details',
      `<details class="ft-agenda"><summary>${t(COPY.interfaceWhatWillWeCover.en, COPY.interfaceWhatWillWeCover.nl)}</summary><p>${t(COPY.interfaceWeLlTraceOneEnquirySeeWhere.en, COPY.interfaceWeLlTraceOneEnquirySeeWhere.nl)}</p></details>`,
      'afterend'
    )
})()
;(function () {
  const card = document.querySelector('.calling .turn')
  if (!card) return
  card.addEventListener('click', () => {
    const flipped = card.getAttribute('aria-pressed') !== 'true'
    card.setAttribute('aria-pressed', String(flipped))
    card.querySelector('.reverse').setAttribute('aria-hidden', String(!flipped))
    card.querySelector('.face').setAttribute('aria-hidden', String(flipped))
  })
})()
