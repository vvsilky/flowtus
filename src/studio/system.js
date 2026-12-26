import { estimator, advance } from './features/pricing/estimator'
;(() => {
  const F = flowChoice,
    { t, $, all, page, root, euros, put, pulse, route, change } = F
  if (!$('footer')) return
  const modules = ['web', 'calendar', 'shop', 'crm', 'auto', 'links']
  const names = t(
    COPY.interfaceWebsiteBookingsShopCRMAutomationIntegrations.en,
    COPY.interfaceWebsiteBookingsShopCRMAutomationIntegrations.nl
  )
  const estimate = estimator(F)
  function setup() {
    const plan = $('.project-plan'),
      stage = $('.assembly')
    put(
      plan,
      `<div class="st-run"><div class="st-switches">${modules.map((k, i) => `<button type="button" data-unit="${k}">${names[i]}</button>`).join('')}</div>
 <div class="st-sim"><button type="button" class="st-play"></button><span class="st-progress" role="status"></span></div></div>`,
      'beforebegin'
    )
    put('.letter-actions', '<div class="st-total" aria-live="polite"></div>', 'afterbegin')
    const button = $('.st-play'),
      status = $('.st-progress'),
      info = $('.st-total')
    let pos = -1
    function keys() {
      return all('.modules .instrument').map((n) => n.dataset.art)
    }
    function labels() {
      const order = keys()
      const b = F.s.business
      const story = F.crmStories[F.sector]
      const [who, task, owner, request, receipt, assign, , follow] = story
      const result = {
        web: request,
        calendar: t(
          COPY.interfaceATimeIsRequestedTheCalendarChecks.en,
          COPY.interfaceATimeIsRequestedTheCalendarChecks.nl
        ),
        shop: t(
          COPY.interfaceTheShopShowsTheBasketAndDelivery.en,
          COPY.interfaceTheShopShowsTheBasketAndDelivery.nl
        ),
        crm: assign,
        auto: follow,
        links: t(
          COPY.interfaceTheFormPassesTheDetailsToThe.en,
          COPY.interfaceTheFormPassesTheDetailsToThe.nl
        ),
        ai: t(
          COPY.interfaceTheAssistantAnswersFromApprovedInformation.en,
          COPY.interfaceTheAssistantAnswersFromApprovedInformation.nl
        ),
        brand: t(
          COPY.interfaceTheVisitorRecognisesTheBusiness.en,
          COPY.interfaceTheVisitorRecognisesTheBusiness.nl
        ),
        hosting: t(COPY.interfaceTheCustomerOpensTheWebsite.en, COPY.interfaceTheCustomerOpensTheWebsite.nl),
        support: t(
          COPY.interfaceAnIssueGoesToTheSupportQueue.en,
          COPY.interfaceAnIssueGoesToTheSupportQueue.nl
        ),
        apps: t(COPY.interfaceTheTeamCanSeeTheRequest.en, COPY.interfaceTheTeamCanSeeTheRequest.nl),
        guard: t(COPY.interfaceADeliveryCheckRuns.en, COPY.interfaceADeliveryCheckRuns.nl),
      }
      if (b == null || F.s.goal !== F.defaults[b]) {
        result.web = t(COPY.interfaceACustomerOpensYourOffer.en, COPY.interfaceACustomerOpensYourOffer.nl)
        result.auto = t(
          COPY.interfaceAnUnansweredRequestTriggersAReminder.en,
          COPY.interfaceAnUnansweredRequestTriggersAReminder.nl
        )
        result.crm = t(
          COPY.interfaceAColleagueTakesOwnershipOfTheRequest.en,
          COPY.interfaceAColleagueTakesOwnershipOfTheRequest.nl
        )
      }
      return order.map((k) => [k, result[k] || receipt])
    }
    function paint() {
      const steps = labels(),
        current = steps[pos]
      all('button', stage).forEach((el, i) => el.classList.toggle('st-active', i === pos))
      if (current) {
        const el = all('button', stage)[pos]
        if (el) pulse(el.firstElementChild, [{ scale: 1 }, { scale: 1.13 }, { scale: 1 }], 340)
        status.textContent =
          t(COPY.interfaceExample2.en, COPY.interfaceExample2.nl) +
          (pos + 1) +
          ' / ' +
          steps.length +
          ' · ' +
          current[1]
      } else
        status.textContent = !steps.length
          ? t(COPY.interfaceChooseAtLeastOneService.en, COPY.interfaceChooseAtLeastOneService.nl)
          : t(
              COPY.interfaceFictionalExampleChangeAnyServiceToTry.en,
              COPY.interfaceFictionalExampleChangeAnyServiceToTry.nl
            )
      button.disabled = !steps.length
      button.textContent =
        pos < 0
          ? t(COPY.interfaceFollowACustomer.en, COPY.interfaceFollowACustomer.nl)
          : pos + 1 === steps.length
            ? t(COPY.interfaceStartOver.en, COPY.interfaceStartOver.nl)
            : t(COPY.interfaceNextStep.en, COPY.interfaceNextStep.nl)
    }
    button.onclick = () => {
      pos = advance(pos, labels().length)
      paint()
    }
    function refresh() {
      pos = -1
      paint()
      const list = keys(),
        model = estimate(list)
      all('[data-unit]').forEach((el) =>
        el.setAttribute('aria-pressed', String(list.includes(el.dataset.unit)))
      )
      info.innerHTML = `<a href="${root + model.href}">${model.title} · ${model.price} ↗</a><small>${model.desc}${model.more ? ' ' + model.more : ''} ${t(COPY.interfaceExclVAT2.en, COPY.interfaceExclVAT2.nl)}</small>`
      if (FLOW_PAGE === 'index' && F.s.goal == null && !F.s.units)
        info.querySelector('small').prepend(t(COPY.interfaceExample3.en, COPY.interfaceExample3.nl))
    }
    all('[data-unit]').forEach(
      (el) =>
        (el.onclick = () => {
          if (!F.builder.keys.length && F.s.goal == null && !F.s.units) {
            const next = keys()
            if (next.includes(el.dataset.unit)) next.splice(next.indexOf(el.dataset.unit), 1)
            else next.push(el.dataset.unit)
            F.choose(F.s.business, F.s.goal, next, 'build')
          } else F.builder.toggle(el.dataset.unit)
        })
    )
    new MutationObserver(refresh).observe($('.modules'), { childList: true })
    refresh()
  }
  if (FLOW_LETTER && F.builder && $('.assembly')) setup()
  if (FLOW_PAGE === 'packages' || FLOW_PAGE === 'costs') {
    const pack = FLOW_PAGE === 'packages'
    const diff = t(
      'Business Launch gets you online. Customer Growth follows up on past orders. AI & Automation connects a specific workflow.',
      'Met Business Launch kom je online. Customer Growth volgt eerdere bestellingen op. AI & Automation koppelt een specifiek werkproces.'
    )
    const target = pack ? '.offer-notes h2' : '#price-detail p'
    put(
      target,
      `<details class="st-vs"><summary>${t('Which service fits?', 'Welke dienst past?')}</summary><p>${diff}</p>${route(pack ? 'costs#business' : 'packages?package=business', pack ? t('Calculate costs','Kosten berekenen') : t('Compare services','Diensten vergelijken'))}</details>`,
      'afterend'
    )
    if (pack) {
      const labels = ['Business Launch', 'Customer Growth', 'AI & Automation']
      all('.bundle-switch label').forEach((el, i) => (el.title = labels[i]))
      const strip = $('.bundle-switch')
      put(strip, '<div class="st-floating" hidden></div>', 'afterend')
      const bar = $('.st-floating')
      function amount() {
        const pan = $('.bundle-panel:not([hidden])')
        if (!pan) return
        const dest = $('.bundle-cost', pan)
        dest.id = 'sum-' + pan.dataset.bundle
        bar.innerHTML = `<a href="#${dest.id}">${$('.bundle-copy .kicker', pan).textContent} · ${t(COPY.interfaceYearOneFrom2.en, COPY.interfaceYearOneFrom2.nl)}${all('dd', dest).at(-1).textContent} ↓</a>`
      }
      function position() {
        const end = $('.offer-panels').getBoundingClientRect().bottom
        bar.hidden = !(strip.getBoundingClientRect().bottom < 68 && end > innerHeight * 0.45)
      }
      document.addEventListener('change', () => {
        amount()
        position()
      })
      let pending = false
      function requestPosition() {
        if (pending) return
        pending = true
        requestAnimationFrame(() => {
          pending = false
          position()
        })
      }
      addEventListener('scroll', requestPosition, { passive: true })
      addEventListener('resize', requestPosition)
      amount()
      position()
    }
  }
  F.note = (trigger, text) => {
    const message = [text]
    if (FLOW_LETTER && trigger.matches('[data-write]') && $('.modules') && F.builder?.keys.length)
      message.push(estimate(F.builder.keys).summary)
    if (F.brief()) message.push(F.brief())
    return message.filter(Boolean).join('\n')
  }
})()
