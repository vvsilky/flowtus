function initialiseLinks(q, offline = false) {
  const src = ['partner', 'referral', 'linkedin', 'directory', 'organic'].includes(q.get('utm_source'))
    ? q.get('utm_source')
    : 'unknown'
  if (src !== 'unknown' && !offline)
    for (const a of document.querySelectorAll('a[href^="/"]')) {
      const u = new URL(a.href)
      u.searchParams.set('utm_source', src)
      a.href = u
    }
  const language = document.querySelector('.actions [hreflang]:not([aria-current])')
  const example = q.get('example')
  if (
    language &&
    document.querySelector('#crm-preview') &&
    ['quote-linden', 'quote-northline', 'linden', 'northline', 'workflows', 'canvas'].includes(example)
  ) {
    const [path, params] = language.getAttribute('href').split('?')
    const search = new URLSearchParams(params)
    search.set('example', example)
    language.setAttribute('href', path + '?' + search + '#crm-preview')
  }
}
initialiseLinks(new URLSearchParams(location.search))
