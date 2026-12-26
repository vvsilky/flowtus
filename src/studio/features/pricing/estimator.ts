// The builder, estimate link and optional call notes use exactly the same figures.
type Unit =
  | 'web'
  | 'crm'
  | 'calendar'
  | 'auto'
  | 'links'
  | 'shop'
  | 'brand'
  | 'support'
  | 'hosting'
  | 'guard'
  | 'apps'
  | 'ai'
type Rates = typeof import('../../../catalogue.json')
interface Estimate {
  href: string
  title: string
  price: string
  more: string
  extras: Unit[]
  desc: string
  summary: string
}
interface Project {
  rates: Rates
  t: (en: string, nl: string) => string
  euros: (value: number) => string
}
export function estimator({ rates, t, euros }: Project) {
  return function estimate(keys: readonly Unit[]): Estimate {
    const web = keys.includes('web')
    const automation = !web && (keys.includes('auto') || keys.includes('ai'))
    const covered: Unit[] = web ? ['web', 'hosting'] : automation ? ['auto', 'ai'] : []
    const extras = [...new Set(keys)].filter(k => !covered.includes(k))
    const labels: Record<Unit,string> = {
      web: 'website', crm: t('custom CRM','CRM op maat'), calendar: t('bookings','boekingen'),
      shop: t('shop','webshop'), auto: t('automation','automatisering'), links: t('integrations','koppelingen'),
      brand: t('brand identity','huisstijl'), support:'support', hosting:'hosting', guard:'monitoring', apps:'web apps', ai:'AI'
    }
    const href = web ? 'website' : automation ? 'intake' : 'contact'
    const title = web ? 'Business Launch' : automation ? 'AI & Automation' : t('Custom project','Maatwerk')
    const price = web ? euros(rates.launch.setup) + ' + ' + euros(rates.launch.monthly) + t('/mo','/mnd')
      : automation ? t('From ','Vanaf ') + euros(rates.automation.from) : t('On request','Op aanvraag')
    const more = extras.length ? t('Quote separately for ','Aparte offerte voor ') + extras.map(k=>labels[k]).join(', ') + '.' : ''
    const desc = web ? t('Site, hosting and basic CRM capture.','Website, hosting en aanvragen in je CRM.')
      : automation ? t('We scope one workflow together.','We brengen samen één proces in kaart.')
      : keys.includes('crm') ? t('For managed repeat orders, see Customer Growth.','Voor herhaalbestellingen met beheer, bekijk Customer Growth.')
      : t('Choose a service to discuss the scope.','Kies een dienst om het werk te bespreken.')
    return {href,title,price,more,desc,extras,
      summary: keys.length ? title + ' · ' + price + t(' · excl. VAT',' · excl. btw') + (more ? ' — '+more : '') : ''}
  }
}
export function advance(current: number, steps: number): number {
  return current + 1 >= steps ? -1 : current + 1
}
