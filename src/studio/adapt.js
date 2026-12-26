import { setArtwork } from './features/ui/artwork'
;(() => {
  const F = flowChoice,
    { t, root, businesses, proof, names } = F,
    $ = (s, node = document) => node.querySelector(s),
    all = (s, node = document) => Array.from(node.querySelectorAll(s))
  const page = document.body.dataset.page,
    motion = matchMedia('(prefers-reduced-motion:no-preference)'),
    q = new URLSearchParams(location.search)
  function put(el, html, pos = 'beforeend') {
    if (typeof el === 'string') el = $(el)
    if (el) el.insertAdjacentHTML(pos, html)
  }
  function pulse(
    el,
    frames = [
      { opacity: 0.42, translate: '0 6px' },
      { opacity: 1, translate: '0 0' },
    ],
    duration = 220
  ) {
    if (!el || !motion.matches) return
    el._pulse?.cancel()
    el._pulse = el.animate(frames, { duration, easing: 'cubic-bezier(.18,.68,.26,1)' })
  }
  function change(el) {
    el.dispatchEvent(new Event('change', { bubbles: true }))
  }
  const tiny = (art) => `<span class="instrument" data-art="${art}" aria-hidden="true"></span>`
  const route = (key, label) => `<a class="ft-link" href="${root + key}">${label} ↗</a>`
  Object.assign(F, { $, all, page, motion, q, put, pulse, change, tiny, route })
  if (!$('footer')) return
  const choose = t(COPY.interfaceChooseYourBusiness.en, COPY.interfaceChooseYourBusiness.nl),
    reset = t(COPY.interfaceResetChoices.en, COPY.interfaceResetChoices.nl)
  const selector = `<button class="ft-pick" aria-haspopup="dialog" type="button"><span></span><svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button>`
  put('.pitch .overline', selector, 'afterend')
  put('.footline>div:first-child', selector)
  put('.mast .actions .book-call', selector, 'beforebegin')
  const photo = ['lardod', 'veloccover', 'pump', 'noracover', 'web', 'auto', 'apex']
  put(
    document.body,
    `<dialog class="ft-choose" aria-labelledby="ft-title"><form method="dialog"><button aria-label="${t(COPY.interfaceClose.en, COPY.interfaceClose.nl)}">×</button></form>
<h2 id="ft-title">${t(COPY.interfaceWhatDoYouDo.en, COPY.interfaceWhatDoYouDo.nl)}</h2>
<p>${t(COPY.interfacePickABusinessToTailorTheExamples.en, COPY.interfacePickABusinessToTailorTheExamples.nl)}</p>
<div>${[0, 1, 3, 2, 6, 4, 5].map((i) => `<button type="button" data-sector="${i}"><img width="58" height="52" loading="lazy" src="/art/${photo[i]}.${i === 2 ? 'svg' : 'webp'}" alt="">${businesses[i]}<span></span></button>`).join('')}</div>
<button type="button" class="ft-clear">${reset} ↺</button></dialog>`
  )
  const modal = $('.ft-choose')
  all('.ft-pick').forEach(
    (b) =>
      (b.onclick = () => {
        modal.showModal()
        pulse(modal)
        $('.ft-choose [aria-pressed=true]')?.focus()
      })
  )
  modal.addEventListener('click', (e) => {
    const el = e.target.closest('[data-sector],.ft-clear')
    if (!el) return
    modal.close()
    const i = el.dataset.sector
    if (i === undefined || F.s.business !== +i) F.choose(i === undefined ? null : +i)
    if (i === undefined) {
      if (['costs', 'packages'].includes(page)) history.replaceState(null, '', location.pathname)
    }
    if (!F.saved)
      all('.ft-pick').forEach(
        (b) =>
          (b.title = t(
            COPY.interfaceThisPageOnlyTabStorageIsOff.en,
            COPY.interfaceThisPageOnlyTabStorageIsOff.nl
          ))
      )
  })
  function labels() {
    const b = businesses[F.s.business]
    document.body.classList.toggle('ft-tailored', !!b)
    all('.ft-pick').forEach((btn) => {
      $('span', btn).textContent = btn.dataset.change
        ? t(COPY.interfaceChangeChoices.en, COPY.interfaceChangeChoices.nl)
        : b || choose
      btn.setAttribute(
        'aria-label',
        b ? b + ' · ' + t(COPY.interfaceChangeOrReset.en, COPY.interfaceChangeOrReset.nl) : choose
      )
      btn.hidden = !!btn.closest('.mast') && !F.summary()
    })
    all('[data-sector]').forEach((x) => {
      const active = +x.dataset.sector === F.s.business
      x.setAttribute('aria-pressed', active)
      $('span', x).textContent = active ? '✓' : '↗'
    })
  }
  const pageAdvice = {
    website: t(
      COPY.interfaceWhatShouldVisitorsDoFirstBringA.en,
      COPY.interfaceWhatShouldVisitorsDoFirstBringA.nl
    ),
    webshop: t(COPY.interfaceWhatDoYouSellBringOneProduct.en, COPY.interfaceWhatDoYouSellBringOneProduct.nl),
    booking: t(COPY.interfaceHowDoYouPlanAVisitBring.en, COPY.interfaceHowDoYouPlanAVisitBring.nl),
    costs: t(
      COPY.interfaceWhatBelongsInThePriceBringYour.en,
      COPY.interfaceWhatBelongsInThePriceBringYour.nl
    ),
    installers: t(COPY.interfaceWhoFollowsUpAQuoteBringA.en, COPY.interfaceWhoFollowsUpAQuoteBringA.nl),
    haarlem: t(
      COPY.interfaceWhereDoYourCustomersFindYouShare.en,
      COPY.interfaceWhereDoYourCustomersFindYouShare.nl
    ),
  }
  if (pageAdvice[page] && $('#brief-heading')) {
    $('#brief-heading').textContent = pageAdvice[page][0]
    $('.brief-intro p').textContent = pageAdvice[page][1]
  }
  const jobs = t(COPY.interfaceGiveGuestsAMenuWithPricesAnd.en, COPY.interfaceGiveGuestsAMenuWithPricesAnd.nl)
  const pitchCopy = $('.pitch [data-pitch-copy]')
  const exampleLink = $('.pitch a[href="#example"]')
  const original = pitchCopy?.textContent
  const initialLink = $('.pitch .buttons a')?.getAttribute('href')
  const service = $('.service-picker')
  function selectProof(n) {
    all('.ed-pick button')[n]?.click()
  }
  if (service)
    service.addEventListener('ftorbit', (e) => {
      const v = [0, 1, 2, 3, 3, 3, 2, 1][e.detail]
      selectProof(v)
      const goal = $('[name=outcome]')
      if (goal) {
        goal.value = ['link', 'shop', 'booking', 'repeat', 'form', 'crm', 'form', 'other'][e.detail]
        change(goal)
      }
    })
  const work = all('.project-spreads-row'),
    jumps = all('.project-spreads-jump a')
  function apply(src) {
    const { business: b, goal: g } = F.s,
      k = F.project ?? 0,
      id = proof[k]
    labels()
    if (src === 'choose' || src === 'letter') {
      const stale = $('.folio-selection')
      if (stale) {
        stale.textContent = ''
        stale.hidden = true
      }
      if (src === 'choose' && $('.ft-pick:focus') === null) {
        const trigger = $('.actions .ft-pick:not([hidden]),.pitch .ft-pick:not([hidden]),.footline .ft-pick')
        trigger?.focus({ preventScroll: true })
      }
    }
    if (original) {
      pitchCopy.textContent = jobs[b] || original
      // Only the default and shop introductions describe repeat orders.
      exampleLink.hidden = b != null && b !== 1
      const intro = $('.pitch .buttons a')
      intro.href = initialLink

      $('.wideScene [data-place="' + id + '"]')?.click()
      if (src === 'choose') pulse($('.pitch p'))
    }
    if (service) {
      const n = [2, 3, 2, 1, 4, 0][g] ?? 0
      const initialGoal = $('[name=outcome]')?.value
      service.dispatchEvent(new CustomEvent('ftservice', { detail: n }))
      const field = $('[name=outcome]')
      if (field && q.has('outcome') && src === 'init') {
        field.value = initialGoal
        change(field)
      } else if (field) {
        field.value = ['booking', 'crm', 'booking', 'shop', 'form', 'link'][g] || 'link'
        change(field)
      }
    }
    if (FLOW_PAGE === 'intake') {
      const option = all('[name=path]')[[1, 2, 0, 1, 0, 2, 0][b] ?? 0]
      if (option) {
        option.checked = true
        change(option)
      }
    }
    if (FLOW_PAGE === 'website') {
      const card = $('.web-scene .ed-object'),
        link = $('a.ed-stage', card)
      link.href = '/samples' + root + id + '.html'
      link.dataset.openSite = id
      link.setAttribute(
        'aria-label',
        t(COPY.interfaceOpenExample.en, COPY.interfaceOpenExample.nl) + ' · ' + names[k]
      )
      all('img', card).forEach((el, i) =>
        setArtwork(el, '/art/' + id + (i ? 'phone' : 'desktop') + document.documentElement.lang + '.webp')
      )
      $('.ed-caption a', card).href = root + 'work#' + id
      $('.ed-caption span', card).textContent = names[k] + ' · Concept'
    }
    selectProof(F.project ?? (FLOW_PAGE === 'website' ? 1 : 0))
    if (work.length) {
      const order = [k, ...[0, 1, 2, 3].filter((x) => x !== k)]
      order.forEach((i) => {
        jumps[i].parentNode.append(jumps[i])
        work[i].parentNode.append(work[i])
      })
    }
  }
  apply('init')
  document.addEventListener('ftchoice', (e) => apply(e.detail))
  if (FLOW_PAGE === 'contact') put('.appointment p', '<div class="ft-recap"></div>', 'afterend')
  function recap() {
    const el = $('.ft-recap')
    if (!el) return
    el.hidden = !F.summary()
    el.textContent = F.summary()
    if (!el.hidden) {
      put(el, selector)
      $('.ft-pick', el).dataset.change = 'yes'
    }
    labels()
  }
  recap()
  document.addEventListener('ftchoice', recap)
  $('.appointment')?.addEventListener('click', (e) => {
    if (e.target.closest('.ft-recap .ft-pick')) modal.showModal()
  })
  if (FLOW_PAGE === 'costs' || FLOW_PAGE === 'packages') {
    const price = FLOW_PAGE === 'costs',
      on = () => $(price ? '[name=site-choice]:checked' : '[name=bundle]:checked')
    const pitch = t(
      ['A site that collects enquiries.', 'Follow up with existing customers.', 'Connect a routine task across tools.'],
      ['Een site die aanvragen opvangt.', 'Volg bestaande klanten op.', 'Koppel een terugkerende taak tussen systemen.']
    )
    const plans = ['minimum', 'business', 'complete']
    put(
      price ? '.estimate-tool>div:first-child' : '.ed-layers',
      '<div class="ft-match"></div>',
      price ? 'beforeend' : 'beforebegin'
    )
    const map = $('.ft-match'),
      care = $('.estimate-tool input[type=checkbox]'),
      desc = $('#price-detail p')
    const before = desc?.textContent
    const term = () => $('[name=term]:checked')
    let loading = false
    function update(save = false) {
      if (loading) return
      const s = F.s,
        i = s.business,
        plan = on().value
      if (save) {
        if (price) {
          Object.assign(s, {
            last: 'site',
            site: plan,
            care: care.checked,
            months: term().value,
            cost: Number($('.glass-estimate output').textContent.replace(/[^0-9]/g, '')),
          })
        } else {
          const panel = $('[data-bundle="' + plan + '"]')
          Object.assign(s, {
            last: 'pack',
            pack: plan,
            bundleCost: Number($('dl:last-of-type dd', panel).textContent.replace(/[^0-9]/g, '')),
          })
        }
        F.write()
        labels()
        document.dispatchEvent(new Event('stprice'))
      }
      const link = price
        ? route('packages', t(COPY.interfaceComparePackages.en, COPY.interfaceComparePackages.nl))
        : route('costs', t('Estimate costs','Kosten berekenen'))
      const from = price ? F.bundleSummary() : F.priceSummary()
      map.innerHTML =
        (price ? '' : '<strong>' + pitch[plans.indexOf(plan)] + '</strong>') +
        (from ? '<p class="ft-reference"></p>' : '') +
        link
      if (from)
        $('.ft-reference', map).textContent =
          t(COPY.interfaceAlsoConsidered.en, COPY.interfaceAlsoConsidered.nl) + ' · ' + from
      if (price) {
        desc.textContent =
          save || s.site || i != null || location.hash
            ? on().dataset.name +
              ' · ' +
              $('.glass-estimate dd').textContent +
              (all('.glass-estimate dl dd')[1].parentNode.hidden
                ? t(COPY.interfaceOnce.en, COPY.interfaceOnce.nl)
                : t(COPY.interfaceSetupPlus.en, COPY.interfaceSetupPlus.nl) +
                  all('.glass-estimate dl dt')[1].textContent +
                  ' = ' +
                  $('.glass-estimate output').textContent) +
              t(
                COPY.interfaceExcludingVATDomainAndExtraSoftwareAre.en,
                COPY.interfaceExcludingVATDomainAndExtraSoftwareAre.nl
              )
            : before
      }
    }
    function restore(src) {
      loading = true
      const s = F.s,
        custom = [2, 6, 5].includes(s.business),
        key = price ? 'site-choice' : 'bundle'
      const deep = price
        ? ['Landing', 'Business', 'Website'].find((n) => location.hash === '#' + n.toLowerCase())
        : plans.find((n) => n === q.get('package'))
      const desired =
        (src === 'init' && deep) ||
        (price
          ? s.site || (custom ? 'Website' : s.business === 0 ? 'Landing' : 'Business')
          : s.pack || 'business')
      const radio = all('[name=' + key + ']').find((x) => x.value === desired)
      if (price) {
        radio.checked = true
        care.checked = false
        $('[name=term][value="' + (s.months === '24' ? '24' : '12') + '"]').checked = true
        change(radio)
      } else {
        if (!radio.checked) {
          radio.checked = true
          change(radio)
        }
      }
      loading = false
      update(!!(src === 'init' && deep))
    }
    $('#main').addEventListener('change', (e) => {
      if (e.target.closest('.estimate-tool,.bundle-switch,.support-choice')) update(true)
    })
    restore('init')
    document.addEventListener('ftchoice', (e) => restore(e.detail))
    if (price)
      addEventListener('hashchange', () => {
        if (['#landing', '#business', '#website'].includes(location.hash)) update(true)
      })
  }
})()
