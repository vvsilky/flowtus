import { total as projectTotal } from '../features/pricing/catalogue'
function mountShowroom(nl, offline) {
  const t = (dutch, english) => (nl ? dutch : english)
  const euro = (n) => '€' + n.toLocaleString(nl ? 'nl-NL' : 'en-GB')
  if (FLOW_PAGE === 'services') {
    const picker = document.querySelector('.service-picker')
    if (picker) {
      const wheel = picker.querySelector('.orbit')
      const links = [...wheel.querySelectorAll('.orbit-link')]
      const panels = picker.querySelectorAll('.orbit-panel')
      const dialog = picker.querySelector('dialog')
      const focus = picker.querySelector('.orbit-focus')
      const nav = picker.querySelector('.orbit-nav')
      let index = 0,
        turn = 0
      function select(next) {
        const n = links.length
        const delta = next - index
        turn += Math.abs(delta) > n / 2 ? delta - Math.sign(delta) * n : delta
        index = (next + n) % n
        picker.dispatchEvent(new CustomEvent('ftorbit', { detail: index }))
        wheel.style.setProperty('--turn', (-turn * 360) / n + 'deg')
        links.forEach((link, i) => {
          if (i === index) link.setAttribute('aria-current', 'true')
          else link.removeAttribute('aria-current')
          panels[i].hidden = i !== index
        })
        focus.replaceChildren(links[index].firstElementChild.cloneNode(true))
        focus.setAttribute(
          'aria-label',
          t(COPY.interfaceDetailsFor.nl, COPY.interfaceDetailsFor.en) + links[index].textContent
        )
      }
      function open(index) {
        select(index)
        const content = panels[index].querySelector('template').content.cloneNode(true)
        dialog.querySelector('div').replaceChildren(focus.firstElementChild.cloneNode(true), content)
        dialog.setAttribute('aria-labelledby','detail-title')
        dialog.showModal()
      }
      if (typeof dialog.showModal === 'function') {
        links.forEach((link, i) => {
          link.setAttribute('aria-haspopup', 'dialog')
          link.addEventListener('click', (e) => {
            if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
            e.preventDefault()
            link.focus({ preventScroll: true })
            open(i)
          })
        })
        dialog.querySelector('button').onclick = () => dialog.close()
        dialog.onclick = (e) => {
          if (e.target === dialog) dialog.close()
        }
        nav.hidden = focus.hidden = false
        nav.firstElementChild.onclick = () => select(index - 1)
        nav.lastElementChild.onclick = () => select(index + 1)
        focus.onclick = () => open(index)
        wheel.addEventListener('keydown', (e) => {
          if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return
          e.preventDefault()
          select(index + (e.key === 'ArrowRight' ? 1 : -1))
          links[index].focus({ preventScroll: true })
        })
        let start
        wheel.addEventListener(
          'touchstart',
          (e) => {
            start = e.touches.length === 1 ? e.touches[0] : null
          },
          { passive: true }
        )
        wheel.addEventListener(
          'touchend',
          (e) => {
            if (!start) return
            const end = e.changedTouches[0],
              dx = end.clientX - start.clientX
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(end.clientY - start.clientY) * 1.5)
              select(index + (dx < 0 ? 1 : -1))
            start = null
          },
          { passive: true }
        )
        picker.addEventListener('ftservice', (e) => select(e.detail))
        select(0)
      }
    }
  }
  if (FLOW_PAGE === 'packages') {
    function glassLayers(labels, key) {
      const depth = labels.length
      const face =
        'M-214 -14 L-25 -108 Q0 -120 25 -108 L214 -14 Q239 0 214 14 L25 108 Q0 120 -25 108 L-214 14 Q-239 0 -214 -14Z'
      const side =
        'M-226 0 Q-226 8 -214 14 L-25 108 Q0 120 25 108 L214 14 Q226 8 226 0 V24 Q226 32 214 38 L25 132 Q0 144 -25 132 L-214 38 Q-226 32 -226 24Z'
      return `<svg class="glass-layers" viewBox="0 0 670 550" aria-hidden="true"><defs>
 <linearGradient id="glass" x1="0" x2=".95" y1=".1" y2=".84"><stop stop-color="#32295d"/><stop offset=".2" stop-color="#c5bafa"/><stop offset=".34" stop-color="#69589f"/><stop offset=".62" stop-color="#493a81"/><stop offset=".85" stop-color="#a991f5"/><stop offset="1" stop-color="#eeeaff"/></linearGradient>
 <linearGradient id="rim"><stop stop-color="#7766c3"/><stop offset=".02" stop-color="white"/><stop offset=".05" stop-color="#7250bc"/><stop offset=".34" stop-color="#382468"/><stop offset=".46" stop-color="#b39dff"/><stop offset=".496" stop-color="#321c5e"/><stop offset=".52" stop-color="#9c7dff"/><stop offset=".59" stop-color="#392575"/><stop offset=".91" stop-color="#775cdc"/><stop offset=".982" stop-color="#f8eeff"/><stop offset="1" stop-color="#694ca8"/></linearGradient>
 <radialGradient id="aura"><stop stop-color="#9165ff" stop-opacity=".85"/><stop offset="1" stop-color="#422885" stop-opacity="0"/></radialGradient>
 <filter id="light" x="-35%" y="-90%" width="170%" height="290%"><feGaussianBlur stdDeviation="10"/></filter>
 </defs><ellipse cx="288" cy="320" rx="310" ry="229" fill="url(#aura)"/>
 ${labels
   .map((v, k) => {
     const y = 390 - k * (231 / (depth - 1))
     return `<g transform="translate(270 ${y})">
 <path d="${face}" fill="#9d6bfd" filter="url(#light)" transform="translate(0 26)"/>
 <path d="${side}" fill="url(#rim)" stroke="#d6bfff" stroke-width="1.5"/>
 <path d="${face}" fill="url(#glass)" stroke="#eeeaff" stroke-width="2.1"/>
 <path d="${face}" fill="#221952" opacity=".38" stroke="#fff" transform="scale(.96)"/>
 <path d="${face}" fill="none" stroke="#f7edff" opacity=".6" transform="translate(0 21)"/>
 ${k === depth - 1 ? `<g transform="matrix(1.97 1 -2 1 4 -46)" fill="#f3edff"><rect x="14" y="3" width="28" height="14" rx="6"/><rect x="8" y="20" width="14" height="22" rx="6"/><path d="M24 20h8v4q0 8-8 8z"/></g>` : ''}
 <circle cx="211" cy="29" r="4" fill="white"/><path d="M211 29h44l18 -18h25" fill="none" stroke="#d1bcff"/><text x="309" y="17" font-size="21" fill="white">${v}</text></g>`
   })
   .join('')}</svg>`.replace(/(id="|url\(#)(glass|rim|aura|light)/g, '$1ft-' + key + '-$2')
    }
    const layers = {
      minimum: ['Website', 'CRM', 'Hosting'],
      business: [t('Orders','Orders'), t('Groepen','Groups'), 'Email', t('Rapport','Report')],
      complete: ['Workflow', 'API', 'AI', 'Test', 'Training'],
    }
    for (const panel of document.querySelectorAll('.bundle-panel[data-bundle]')) {
      const key = panel.dataset.bundle
      if (Object.hasOwn(layers, key)) panel.insertAdjacentHTML('beforeend', glassLayers(layers[key], key))
    }
  }
  if (FLOW_PAGE === 'costs') {
    function ripples() {
      return `<svg class="guilloche" viewBox="0 0 560 100" preserveAspectRatio="none" aria-hidden="true">${Array.from({ length: 54 }, (_, i) => `<path fill="none" stroke="currentColor" stroke-width=".72" opacity=".47" d="M-20 ${i * 2} C120 ${150 - i * 3} 210 ${-105 + 4 * i} 340 ${54 + i * 0.64} S500 ${60 - i * 2} 600 ${20 + 1.6 * i}"/>`).join('')}</svg>`
    }
    const estimate = document.querySelector('.estimate-tool')
    if (estimate) {
      const card = estimate.querySelector('.glass-estimate')
      const care = estimate.querySelector('[role=switch]')
      const rows = card.querySelectorAll('dd')
      const save = card.querySelector('.save-cost')
      const period = estimate.querySelector('.receipt-term')
      const choice = () => estimate.querySelector('[name=site-choice]:checked')
      card.querySelector('.receipt-wave').innerHTML = ripples()
      function applyPackage() {
        const jump = offline ? location.hash.split('#')[2] : location.hash.slice(1)
        const plan = [...estimate.querySelectorAll('[name=site-choice]')].find(
          (input) => input.value.toLowerCase() === jump
        )
        if (plan) {
          plan.checked = true
          care.checked = false
          render()
        }
      }
      function render() {
        const selected = choice().dataset
        const months = Number(period.querySelector(':checked').value)
        const setup = Number(selected.fee)
        const included = Number(selected.monthly)
        care.closest('label').hidden = true
        care.checked = false
        const monthly = included || (care.checked ? Number(care.dataset.fee) : 0)
        const label = months + t(COPY.interfaceMonths.nl, COPY.interfaceMonths.en)
        const total = euro(projectTotal(setup, monthly, months))
        const description =
          selected.name +
          (!included && care.checked ? t(COPY.interfaceWithCare.nl, COPY.interfaceWithCare.en) : '')
        rows[0].previousElementSibling.textContent = monthly ? t('Eenmalig','One-time fee') : t('Project vanaf','Project from')
        rows[0].textContent = euro(setup)
        rows[1].parentNode.hidden = !monthly
        rows[1].previousElementSibling.textContent = months + ' × ' + euro(monthly)
        rows[1].textContent = euro(months * monthly)
        card.querySelector('.total-label').textContent =
          t(COPY.interfaceTotalOver.nl, COPY.interfaceTotalOver.en) + label
        card.querySelector('output').textContent = total
        card.querySelector('p').textContent = monthly
          ? euro(monthly) + t(COPY.interfacePerMonthThereafter.nl, COPY.interfacePerMonthThereafter.en)
          : t(COPY.interfaceNoMonthlyFeeFromFlowtus.nl, COPY.interfaceNoMonthlyFeeFromFlowtus.en)
        const summary =
          description + ' · ' + total + ' / ' + label + t(COPY.interfaceExclVAT.nl, COPY.interfaceExclVAT.en)
        const text = [
          'Flowtus',
          summary,
          t(COPY.interfaceSetup.nl, COPY.interfaceSetup.en) + euro(setup),
          monthly ? months + ' × ' + euro(monthly) : '',
          card.querySelector('p').textContent,
          t(
            COPY.interfaceEstimateOnlyDomainAndExtraLicencesExcluded.nl,
            COPY.interfaceEstimateOnlyDomainAndExtraLicencesExcluded.en
          ),
        ].join('\n')
        save.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(text)
        card.querySelector('button').onclick = () => {
          const project = document.getElementById('project')
          if (project)
            project.dispatchEvent(
              new CustomEvent('startbrief', { detail: { interest: 'website', text: summary } })
            )
          else {
            const path =
              '/' +
              document.documentElement.lang +
              '/contact?plan=' +
              choice().value +
              (!included && care.checked ? '&extra=care' : '')
            location.href = (offline ? '#' : '') + path
          }
        }
      }
      estimate.addEventListener('change', render)
      if (!offline) {
        window.addEventListener('pageshow', render)
        window.addEventListener('hashchange', applyPackage)
      }
      applyPackage()
      render()
      estimate.hidden = false
    }
  }
}
function plannerChoices(planner) {
  for (const select of planner.querySelectorAll('.questions select')) {
    const field = document.createElement('fieldset')
    field.className = 'choice-grid'
    const legend = document.createElement('legend')
    legend.textContent = select.parentNode.firstChild.textContent
    field.append(legend)
    const choices = []
    for (const option of select.options) {
      const label = document.createElement('label')
      const radio = document.createElement('input')
      radio.type = 'radio'
      radio.name = 'choice-' + select.name
      radio.value = option.value
      radio.onchange = () => {
        select.value = radio.value
      }
      choices.push(radio)
      const span = document.createElement('span')
      span.textContent = option.text
      label.append(radio, span)
      field.append(label)
    }
    select.parentNode.hidden = true
    select.parentNode.after(field)
    const sync = () => choices.forEach((input) => (input.checked = input.value === select.value))
    select.addEventListener('change', sync)
    sync()
  }
}

function mountPlans(q, offline = false) {
  const nl = document.documentElement.lang === 'nl',
    t = (a, b) => (nl ? a : b)
  function selectionLink(anchor, plan, items) {
    // A booking link must never carry an estimate or change provider.
    if (anchor.matches('.book-call') || anchor.origin !== location.origin) return
    const [path, params] = anchor.getAttribute('href').split('?')
    const search = new URLSearchParams(params)
    search.set('plan', plan)
    search.delete('extra')
    for (const item of items) search.append('extra', item)
    anchor.setAttribute('href', path + '?' + search)
  }
  const language = document.querySelector('.actions [hreflang]:not([aria-current])')
  if (FLOW_PAGE === 'services') {
    const planner = document.querySelector('.planner')
    if (planner) {
      const embedded = !!planner.parentElement.querySelector('.service-picker')
      const first = planner.querySelector('[name=starting]'),
        goal = planner.querySelector('[name=outcome]')
      const upkeep = planner.querySelector('.plan-care'),
        care = upkeep.querySelector('input')
      const request = planner.querySelector('.plan-request'),
        guide = planner.querySelector('.plan-guide')
      const download = planner.querySelector('.plan-actions button')
      planner.querySelector('.print-plan').onclick = () => window.print()
      const price = (n) => '€' + n.toLocaleString(nl ? 'nl-NL' : 'en-GB')
      for (const field of [first, goal]) {
        if ([...field.options].some((item) => item.value === q.get(field.name)))
          field.value = q.get(field.name)
      }
      care.checked = q.get('extra') === 'care'
      function decide() {
        const route = first.value + '/' + goal.value
        const key =
          {
            'keep/link': 'Keep',
            'keep/form': 'Intake',
            'keep/repeat': 'Connect',
            'one/link': 'Landing',
            'site/link': 'Business',
            'one/form': 'Website',
            'one/crm': 'Website',
            'site/form': 'Business',
            'other/repeat': 'Connect',
          }[route] || 'Custom'
        upkeep.hidden = true
        if (upkeep.hidden) care.checked = false
        const items = care.checked ? ['care'] : []
        if (key === 'Custom') {
          if (['booking', 'shop'].includes(goal.value)) items.push(goal.value)
          else if (goal.value === 'crm') items.push('integration')
        }
        for (const block of planner.querySelectorAll('[data-result]'))
          block.hidden = block.dataset.result !== key
        const card = planner.querySelector('[data-result]:not([hidden])')
        for (const sheet of planner.querySelectorAll('[data-sheet]'))
          sheet.hidden = sheet.dataset.sheet !== key
        const worksheet = planner.querySelector('[data-sheet]:not([hidden])')
        for (const tip of card.querySelectorAll('[data-tip]')) tip.hidden = tip.dataset.tip !== goal.value
        const fees = card.querySelector('dl')
        if (fees) {
          const setup = Number(fees.dataset.setup),
            monthly = care.checked ? Number(care.dataset.cost) : Number(fees.dataset.monthly)
          fees.querySelector('[data-fee]').textContent = price(setup)
          fees.querySelector('[data-month]').textContent = price(monthly)
          fees.querySelector('[data-year]').textContent = price(projectTotal(setup, monthly, 12))
        }
        card.querySelector('.care-check')?.remove()
        if (care.checked) {
          const task = document.createElement('li')
          task.className = 'care-check'
          task.textContent = care.dataset.note
          card.querySelector('ol').append(task)
        }
        guide.hidden = key !== 'Keep'
        request.hidden = key === 'Keep'
        if (!request.hidden && !request.hasAttribute('data-book-inline')) selectionLink(request, key, items)
        if (request.hasAttribute('data-book-inline'))
          request.dataset.callNotes = card.querySelector('h2').textContent + (fees
            ? ' · ' + fees.innerText.replace(/\s+/g,' ') + t(' excl. btw',' excl. VAT') : '')
        for (const link of [language, request].filter(
          (a) => a && !a.hidden && !a.hasAttribute('data-book-inline')
        )) {
          if (
            link === language &&
            embedded &&
            location.hash !== '#plan' &&
            !planner.contains(document.activeElement)
          )
            continue
          const [path, params] = link.getAttribute('href').split('#')[0].split('?')
          const search = new URLSearchParams(params)
          for (const field of [first, goal]) search.set(field.name, field.value)
          if (link === language) {
            search.delete('extra')
            if (care.checked) search.set('extra', 'care')
          }
          link.setAttribute('href', path + '?' + search + (link === language && embedded ? '#plan' : ''))
        }
        const answers = [first.selectedOptions[0].text, goal.selectedOptions[0].text]
        if (care.checked)
          answers.push(
            upkeep.querySelector('span').firstChild.textContent.trim(),
            upkeep.querySelector('small').textContent
          )
        planner.querySelector('.print-choices').textContent = answers.join(' · ')
        download.onclick = () => {
          const lines = [
            'Flowtus · ' + t(COPY.interfaceProjectPlan.nl, COPY.interfaceProjectPlan.en),
            ...answers,
          ]
          for (const section of card.querySelectorAll('h2,p,dl,small,h3,li')) {
            if (section.hidden) continue
            if (section.matches('dl')) {
              for (const row of section.children)
                lines.push(row.firstElementChild.textContent + ' — ' + row.lastElementChild.textContent)
            } else lines.push((section.matches('li') ? '[ ] ' : '') + section.textContent)
          }
          lines.push(planner.querySelector('.print-foot').textContent)
          lines.push('—', worksheet.querySelector('summary').textContent)
          for (const prompt of worksheet.querySelectorAll('p')) lines.push(prompt.textContent)
          const a = document.createElement('a')
          a.download = nl ? 'Flowtus-projectplan.txt' : 'Flowtus-project-plan.txt'
          a.href = URL.createObjectURL(
            new Blob([lines.join('\n\n') + '\n'], { type: 'text/plain;charset=utf-8' })
          )
          document.body.append(a)
          a.click()
          a.remove()
          setTimeout(() => URL.revokeObjectURL(a.href), 10000)
        }
        if (embedded) return
        for (const action of document.querySelectorAll('.mast .pill,.mobile-start')) {
          if (action.matches('.book-call')) continue
          // A no-purchase recommendation leaves the independent project link available.
          if (!action.dataset.defaultHref) action.dataset.defaultHref = action.getAttribute('href')
          action.setAttribute(
            'href',
            request.hidden ? action.dataset.defaultHref : request.getAttribute('href')
          )
        }
      }
      if (typeof plannerChoices === 'function') plannerChoices(planner)
      planner.addEventListener('change', decide)
      if (embedded && !offline) window.addEventListener('hashchange', decide)
      decide()
      planner.hidden = false
    }
  }
  if (FLOW_PAGE === 'packages') {
    const bundles = document.querySelector('.bundle-switch')
    if (bundles) {
      const switches = [...bundles.querySelectorAll('input')]
      const panels = [...document.querySelectorAll('[data-bundle]')]
      const initial = switches.find((el) => el.value === q.get('package'))
      if (initial) initial.checked = true
      const choose = () => {
        const value = switches.find((el) => el.checked).value
        for (const panel of panels) panel.hidden = panel.dataset.bundle !== value
        if (language) {
          const [path, params] = language.getAttribute('href').split('?')
          const search = new URLSearchParams(params)
          search.set('package', value)
          language.setAttribute('href', path + '?' + search)
        }
        for (const link of document.querySelectorAll('.mast .pill,.mobile-start'))
          selectionLink(link, 'Custom', [value])
      }
      bundles.addEventListener('change', () => {
        choose()
        if (!offline) {
          const address = new URL(location.href)
          address.searchParams.set('package', switches.find((el) => el.checked).value)
          history.replaceState(history.state, '', address)
        }
      })
      choose()
      bundles.hidden = false
    }
  }
  // History navigation can restore native inputs after the deferred script
  // ran, without dispatching change. Reconcile the visible panel and links.
  function restoreSelection(update) {
    if (!offline) window.addEventListener('pageshow', () => setTimeout(update, 0))
  }
  const money = (n) => '€' + n.toLocaleString(nl ? 'nl-NL' : 'en-GB')
  if (typeof mountShowroom === 'function') mountShowroom(nl, offline)
  if (FLOW_PAGE === 'index') {
    const goals = document.querySelector('.goals')
    if (goals) {
      const panels = [...document.querySelectorAll('.estimate-panel')]
      const options = [...goals.querySelectorAll('input')]
      const requested = options.find((option) => option.value === q.get('plan'))
      if (requested) requested.checked = true
      const estimates = document.querySelector('.estimates')
      // Only keep the alternative in the open page. Prices come from the same
      // catalogue as the proposal. A custom scope never gets a numerical delta.
      const compare = document.querySelector('.price-match'),
        hold = compare.querySelector('.hold-price')
      const matched = compare.querySelector('.matched'),
        swap = compare.querySelector('.swap-price')
      let saved = null
      function selection() {
        const panel = panels.find((x) => !x.hidden),
          plan = panel.dataset.plan
        const care = !!panel.querySelector('input:checked')
        const [setup, monthly] = panel.dataset.costs.split(',').map(Number)
        return {
          plan,
          care,
          title: panel.querySelector('h3').textContent,
          scope: panel.querySelector('.estimate-body p').textContent,
          setup,
          monthly: care ? Number(panel.dataset.upkeep) : monthly,
          year: panel.dataset.costs
            ? projectTotal(setup, care ? Number(panel.dataset.upkeep) : monthly, 12)
            : null,
        }
      }
      function node(parent, tag, text) {
        const element = document.createElement(tag)
        element.textContent = text
        parent.append(element)
        return element
      }
      function showMatch() {
        const current = selection()
        compare.hidden = false
        matched.hidden = !saved
        hold.hidden = !!saved
        if (!saved) return
        const same = current.plan === saved.plan && current.care === saved.care
        const summary = matched.querySelector('.matched-summary')
        summary.replaceChildren()
        node(
          summary,
          'strong',
          saved.title +
            (saved.care ? t(COPY.interfaceWithMaintenance.nl, COPY.interfaceWithMaintenance.en) : '') +
            ' · ' +
            (saved.year === null
              ? t(COPY.interfaceByQuote.nl, COPY.interfaceByQuote.en)
              : money(saved.year) + t(COPY.interfaceFirstYearExclVAT.nl, COPY.interfaceFirstYearExclVAT.en))
        )
        node(summary, 'p', saved.scope)
        let text = t('Kies een andere dienst om te vergelijken.', 'Choose another service to compare.')
        if (!same) {
          if (current.year === null || saved.year === null)
            text = t(
              COPY.interfaceAQuoteIsNeededToCompareCosts.nl,
              COPY.interfaceAQuoteIsNeededToCompareCosts.en
            )
          else {
            const delta = current.year - saved.year
            text = !delta
              ? t(COPY.interfaceSameFirstYearPrice.nl, COPY.interfaceSameFirstYearPrice.en)
              : current.title +
                ' · ' +
                money(Math.abs(delta)) +
                (delta > 0
                  ? t(COPY.interfaceMore.nl, COPY.interfaceMore.en)
                  : t(COPY.interfaceLess.nl, COPY.interfaceLess.en)) +
                t(COPY.interfaceInYearOneExclVAT.nl, COPY.interfaceInYearOneExclVAT.en)
          }
        }
        if (!same && document.querySelector('.estimate-advice')) {
          const table = node(summary, 'table', '')
          node(table, 'caption', t(COPY.interfaceCostsExclVAT.nl, COPY.interfaceCostsExclVAT.en))
          const headings = node(table, 'tr', '')
          for (const title of [
            '',
            t(COPY.interfaceSaved.nl, COPY.interfaceSaved.en),
            t(COPY.interfaceCurrent.nl, COPY.interfaceCurrent.en),
          ])
            node(headings, 'th', title).scope = 'col'
          for (const [key, title] of [
            ['title', t(COPY.interfaceService2.nl, COPY.interfaceService2.en)],
            ['setup', t(COPY.interfaceSetup2.nl, COPY.interfaceSetup2.en)],
            ['monthly', t(COPY.interfaceMonthly.nl, COPY.interfaceMonthly.en)],
            ['year', t(COPY.interfaceYearOne.nl, COPY.interfaceYearOne.en)],
          ]) {
            const row = node(table, 'tr', '')
            node(row, 'th', title).scope = 'row'
            for (const item of [saved, current])
              node(
                row,
                'td',
                key === 'title'
                  ? item.title
                  : item.year === null
                    ? t(COPY.interfaceQuote.nl, COPY.interfaceQuote.en)
                    : money(item[key])
              )
          }
        }
        node(summary, 'p', text)
        swap.hidden = same
      }
      hold.onclick = () => {
        saved = selection()
        showMatch()
        compare.querySelector('.clear-price').focus({ preventScroll: true })
      }
      swap.onclick = () => {
        const before = selection()
        options.find((option) => option.value === saved.plan).checked = true
        const box = panels.find((p) => p.dataset.plan === saved.plan).querySelector('input')
        if (box) box.checked = saved.care
        saved = before
        choose()
        estimates.querySelector('.estimate-panel:not([hidden]) a').focus()
      }
      compare.querySelector('.clear-price').onclick = () => {
        saved = null
        showMatch()
        hold.focus()
      }
      function choose() {
        const plan = options.find((option) => option.checked).value
        for (const panel of panels) panel.hidden = panel.dataset.plan !== plan
        const panel = panels.find((panel) => !panel.hidden)
        const care = panel.querySelector('input')?.checked
        const monthly = panel.querySelector('[data-base]')
        if (monthly) {
          monthly.textContent = care ? monthly.dataset.care : monthly.dataset.base
          const [setup, base] = panel.dataset.costs.split(',').map(Number)
          const charge = care ? Number(panel.dataset.upkeep) : base
          const cost = options
            .find((option) => option.checked)
            .closest('label')
            .querySelector('.service-fee')
          cost.textContent =
            money(setup) +
            (charge ? ' + ' + money(charge) + t(COPY.interfaceMo2.nl, COPY.interfaceMo2.en) : '')
        }
        const year = panel.querySelector('[data-year]')
        if (year) year.textContent = care ? year.dataset.care : year.dataset.year
        showMatch()
        selectionLink(panel.querySelector('a'), plan, care ? ['care'] : [])
        if (language) selectionLink(language, plan, care ? ['care'] : [])
        for (const link of document.querySelectorAll('.mast .pill,.mobile-start,.closing .pill')) {
          if (!link.getAttribute('href').startsWith('#')) selectionLink(link, plan, care ? ['care'] : [])
        }
      }
      for (const label of estimates.querySelectorAll('.upkeep')) {
        label.hidden = false
        if (requested)
          label.querySelector('input').checked =
            label.closest('[data-plan]').dataset.plan === requested.value &&
            q.getAll('extra').includes('care')
      }
      goals.addEventListener('change', choose)
      estimates.addEventListener('change', choose)
      choose()
      restoreSelection(choose)
      goals.hidden = false
    }
  }
}
mountPlans(new URLSearchParams(location.search))
