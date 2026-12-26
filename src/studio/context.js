import rates from "../catalogue.json"
import catalogue from './content/catalogue.json'
import { restore, persist, chooseProject } from './features/session/choices'
// Only catalogue keys live in this tab. The CRM uses fictional records only.
window.flowChoice = (() => {
  const nl = document.documentElement.lang === 'nl',
    t = (en, du) => (nl ? du : en),
    root = nl ? '/nl/' : '/en/'
  const businesses = catalogue.businesses.map((row) => row[nl ? 1 : 0])
  const goals = catalogue.goals.map((row) => row[nl ? 1 : 0])
  const proof = ['lardo', 'veloc', 'nora', 'apex'],
    names = ['Lardo', 'Veloc', 'NÓRA', 'APEX']
  const [defaults, projects, stories] = [2, 3, 4].map((column) =>
    catalogue.businesses.map((row) => row[column])
  )
  const units = catalogue.services.map((row) => row[0])
  let s = restore(),
    saved = true
  function write() {
    if (!persist(s)) saved = false
  }
  function refresh(source) {
    document.dispatchEvent(new CustomEvent('ftchoice', { detail: source }))
  }
  function choose(i, g = defaults[i], units, source = 'choose') {
    s = chooseProject(s, i, g, units)
    write()
    refresh(source)
  }
  const titles = catalogue.services.map((row) => row[nl ? 2 : 1])
  const euros = (v) => '€' + v.toLocaleString(nl ? 'nl-NL' : 'en-GB')
  function priceSummary() {
    const m = s.months === '24' ? 24 : 12
    const label = { Landing: 'Business Launch', Website: 'AI & Automation', Business: 'Customer Growth' }[s.site]
    return label && Number.isFinite(s.cost)
      ? label +
          ' · ' +
          euros(s.cost) +
          ' / ' +
          m +
          t(COPY.interfaceMonthsExclVAT.en, COPY.interfaceMonthsExclVAT.nl)
      : ''
  }
  function bundleSummary() {
    const i = ['minimum', 'business', 'complete'].indexOf(s.pack)
    return i >= 0 && Number.isFinite(s.bundleCost)
      ? ['Business Launch', 'Customer Growth', 'AI & Automation'][i] +
          t(COPY.interfaceYearOneFrom.en, COPY.interfaceYearOneFrom.nl) +
          euros(s.bundleCost) +
          t(COPY.interfaceExclVAT.en, COPY.interfaceExclVAT.nl)
      : ''
  }
  function selection() {
    return [businesses[s.business], goals[s.goal], s.units?.map((x) => titles[units.indexOf(x)]).join(' + ')]
      .filter(Boolean)
      .join(' · ')
  }
  function summary() {
    return [selection(), s.last === 'pack' ? bundleSummary() : s.last === 'site' ? priceSummary() : null]
      .filter((v) => typeof v === 'string' && v)
      .join(' · ')
  }
  addEventListener('pageshow', (e) => {
    if (e.persisted && saved) {
      s = restore()
      refresh('return')
    }
  })
  const crmStories = t(
    COPY.interfaceEvaHeatPumpInstallationSamEvaSends.en,
    COPY.interfaceEvaHeatPumpInstallationSamEvaSends.nl
  )
  const storyKey = new URLSearchParams(location.search).get('story'),
    record = /^[0-5]$/.test(storyKey) ? crmStories[+storyKey] : null
  function records() {
    if (!record) return []
    const [name, task, owner] = record
    return [
      {
        id: 'cx',
        kind: 'contact',
        name,
        person: name,
        email: 'sample@example.invalid',
        owner,
        source: 'Website',
      },
      {
        id: 'dx',
        kind: 'deal',
        contact_id: 'cx',
        name: task,
        stage: 'proposal',
        cents: [9500, 19500, 62000, 50400, 657000, 4900][+storyKey],
      },
      {
        id: 'tx',
        kind: 'task',
        contact_id: 'cx',
        deal_id: 'dx',
        name: t(COPY.interfaceCall.en, COPY.interfaceCall.nl) + name,
        due: new Date().toISOString().slice(0, 10),
        done: false,
        assignee_id: 'host',
      },
      { id: 'nx', kind: 'note', contact_id: 'cx', deal_id: 'dx', name: record.slice(3).join(' ') },
    ]
  }
  return {
    rates,
    get s() {
      return s
    },
    get saved() {
      return saved
    },
    get project() {
      return projects[s.business] ?? [0, 3, 2, 1, 3, 1][s.goal]
    },
    get sector() {
      return stories[s.business] ?? 0
    },
    euros,
    units,
    titles,
    businesses,
    goals,
    proof,
    names,
    defaults,
    choose,
    summary,
    selection,
    priceSummary,
    bundleSummary,
    write,
    crmStories,
    record,
    records,
    t,
    root,
  }
})()
