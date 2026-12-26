import { setArtwork } from './features/ui/artwork'
;(() => {
  const F = flowChoice,
    { t, root, $, all, page, put, pulse, change, route } = F
  if (!$('footer')) return
  const headlines = t(
    COPY.interfaceGiveEveryGuestASeatFromFirst.en,
    COPY.interfaceGiveEveryGuestASeatFromFirst.nl
  )
  const focus = t(
    COPY.interfaceReservationsOnlineOrdersQuoteFollowUpSalon.en,
    COPY.interfaceReservationsOnlineOrdersQuoteFollowUpSalon.nl
  )
  const questions = t(
    COPY.interfaceHowDoYouHandleATableRequest.en,
    COPY.interfaceHowDoYouHandleATableRequest.nl
  )
  F.focus = focus
  F.brief = () => questions[F.s.business] || ''
  const pitch = $('.signature .pitch h1'),
    initial = pitch?.innerHTML
  const contact = $('#brief-heading'),
    initialContact = contact?.innerHTML,
    body = $('.brief-intro p'),
    originalBody = body?.innerHTML
  const h = $('.at-compare .at-head'),
    old = $('.ed-old')
  const projects =
    FLOW_PAGE === 'website'
      ? t(COPY.interfaceFromACallToATableRestaurant.en, COPY.interfaceFromACallToATableRestaurant.nl)
      : null
  function comparison(i) {
    const k = F.project ?? 0,
      id = F.proof[k],
      brand = F.names[k],
      row = projects[i ?? [0, 1, 3, 6][k]]
    const lang = document.documentElement.lang
    const img = '/art/' + id
    $('h2', h).textContent = row[0]
    $('p', h).textContent = t(COPY.interfaceConceptComparison.en, COPY.interfaceConceptComparison.nl) + row[3]
    const example = [2, 4, 5].includes(i)
    $('strong', old).textContent = example ? F.businesses[i] : brand
    $('strong:last-of-type', old).textContent = t(COPY.interfaceWelcome.en, COPY.interfaceWelcome.nl)
    $('span', old).textContent = row[1]
    $('small', old).textContent = row[2]
    $('b', old).textContent = t(COPY.interfaceHomeServicesContact.en, COPY.interfaceHomeServicesContact.nl)
    setArtwork(
      $('img', old),
      example ? '/art/' + { 2: 'pump.svg', 4: 'web.webp', 5: 'mini.webp' }[i] : img + 'cover.webp'
    )
    $('.at-after source').srcset = img + 'phone' + lang + '.webp'
    $('.at-after img').src = img + 'desktop' + lang + '.webp'
    $('.at-after img').alt = brand + ' · ' + row[3]
    all('.ed-detail img').forEach((el, j) => setArtwork(el, img + (j ? 'phone' : 'desktop') + lang + '.webp'))
    const articles = all('.ed-craft article')
    $('h3', articles[0]).textContent = row[4]
    articles.forEach(
      (a, j) =>
        ($('p', a).textContent =
          row[j + 5] ||
          t(
            COPY.interfaceThePhonePreviewUsesASmallerImage.en,
            COPY.interfaceThePhonePreviewUsesASmallerImage.nl
          ))
    )
    $('h3', articles[2]).textContent = t(COPY.interfaceOneClearNextStep.en, COPY.interfaceOneClearNextStep.nl)
    const range = $('.at-view input')
    range.value = 50
    range.oninput()
  }
  if (FLOW_PAGE === 'services') {
    const planner = $('.service-picker')
    put(planner, '<div class="st-choice" hidden></div>')
  }
  if (FLOW_PAGE === 'website') {
    put(
      '.ed-scope',
      `<details class="st-handover"><summary>${t(COPY.interfaceWhatYouTakeAway.en, COPY.interfaceWhatYouTakeAway.nl)}</summary><p>${t(COPY.interfaceForAStandaloneSiteYouKeepThe.en, COPY.interfaceForAStandaloneSiteYouKeepThe.nl)}</p><a download="Flowtus-handover.txt" class="ft-link">${t(COPY.interfaceSaveTheHandoverChecklist.en, COPY.interfaceSaveTheHandoverChecklist.nl)} ↓</a></details>`,
      'afterbegin'
    )
    $('.st-handover a').href =
      'data:text/plain;charset=utf-8,' +
      encodeURIComponent(
        t(
          COPY.interfaceFlowtusStandaloneSiteReviewMobileAndDesktop.en,
          COPY.interfaceFlowtusStandaloneSiteReviewMobileAndDesktop.nl
        )
      )
  }
  function apply() {
    const i = F.s.business
    if (pitch) {
      const copy = headlines[i]
      pitch.innerHTML = copy ? `${copy[0]}<br><em>${copy[1]}</em><br><span>${copy[2]}</span>` : initial
      pulse(pitch)
    }
    if (FLOW_PAGE === 'website') comparison(i)
    if (contact && body && FLOW_PAGE === 'contact') {
      contact.textContent =
        i == null ? '' : t(COPY.interfaceLetSTalkAbout.en, COPY.interfaceLetSTalkAbout.nl) + focus[i]
      if (i == null) contact.innerHTML = initialContact
      body.textContent =
        i == null
          ? ''
          : questions[i] +
            ' ' +
            t(COPY.interfaceBringOneExampleAndWeLlTrace.en, COPY.interfaceBringOneExampleAndWeLlTrace.nl)
      if (i == null) body.innerHTML = originalBody
    }
    if (FLOW_PAGE === 'services') {
      const el = $('.st-choice')
      el.hidden = i == null
      if (i != null)
        el.innerHTML = `<span>${t(COPY.interfaceForYourBusiness.en, COPY.interfaceForYourBusiness.nl)} · ${F.businesses[i]}</span>${route(['booking', 'webshop', 'installers', 'booking', 'website', 'intake', 'solutions'][i], t(COPY.interfaceStartWith.en, COPY.interfaceStartWith.nl) + focus[i])}`
    }
    if (FLOW_PAGE === 'faq') {
      const groups = all('.ed-group'),
        faq = groups[0].parentNode
      const topics = all('.ed-group details')
      if (!F.faqStart) F.faqStart = groups.map((g) => all('details', g))
      F.faqStart.forEach((list, k) => {
        const a = [...list]
        if (i != null && a.length > 1)
          a.unshift(
            ...a.splice(
              (k === 0 ? [2, 3, 1, 2, 3, 1, 1][i] : k === 1 ? [1, 1, 0, 2, 2, 0, 0][i] : 1) % a.length,
              1
            )
          )
        a.forEach((item) => groups[k].append(item))
      })
    }
  }
  apply()
  document.addEventListener('ftchoice', apply)
})()
;(function () {
  const F = flowChoice,
    { t, $, all, page, pulse } = F
  if (FLOW_PAGE !== 'assist') return
  const data = t(COPY.interfaceLardoCanWeEatFor42Each.en, COPY.interfaceLardoCanWeEatFor42Each.nl)
  function apply() {
    const i = F.s.business ?? 3,
      copy = data[i],
      owner = F.crmStories[[3, 4, 0, 1, 2, 2, 5][i]][2]
    $('.at-chat h2').textContent = t(COPY.interfaceAsk.en, COPY.interfaceAsk.nl) + copy[0]
    $('.at-chat .at-head p').textContent = t(
      COPY.interfaceScriptedExampleTryAPriceOrTiming.en,
      COPY.interfaceScriptedExampleTryAPriceOrTiming.nl
    )
    $('.ft-assist span').textContent = copy[0] + t(COPY.interfaceExample.en, COPY.interfaceExample.nl)
    $('.ft-assist strong').textContent = copy[3]
    const btns = all('.at-talk [data-ask]')
    all('.at-talk article').forEach((a, j) => {
      btns[j].textContent = copy[1 + j * 2]
      $('strong', a).textContent = copy[0]
      const [answer, reason] = all('dd', a)
      answer.textContent = copy[2 + j * 2]
      reason.textContent = t(
        [
          'Sample service information.',
          'No live calendar or stock access.',
          'The assistant cannot authorise this.',
        ][j],
        [
          'Voorbeeldinformatie over de dienst.',
          'Geen live toegang tot agenda of voorraad.',
          'De assistent kan dit niet goedkeuren.',
        ][j]
      )
    })
    const staff = $('.ft-staff'),
      handover = $('.ft-pass')
    handover.setAttribute('aria-expanded', 'false')
    staff.hidden = true
    handover.onclick = () => {
      staff.hidden = !staff.hidden
      handover.setAttribute('aria-expanded', !staff.hidden)
      staff.textContent =
        t(COPY.interfaceSampleInboxAssignedTo.en, COPY.interfaceSampleInboxAssignedTo.nl) +
        owner +
        ' — “' +
        copy[5] +
        '” ' +
        copy[6]
      pulse(staff)
    }
    btns[0].click()
  }
  apply()
  document.addEventListener('ftchoice', apply)
})()
