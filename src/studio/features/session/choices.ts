import catalogue from '../../content/catalogue.json'
export type Site = 'Landing' | 'Business' | 'Website'
export type Bundle = 'minimum' | 'business' | 'complete'
export interface Selection {
  tariff?: number
  business?: number
  goal?: number
  units?: string[]
  site?: Site
  pack?: Bundle
  last?: 'site' | 'pack'
  cost?: number
  bundleCost?: number
  care?: boolean
  support?: boolean
  months?: '12' | '24'
}
const key = 'flowtus.visit.1'
export function restore(): Selection {
  try {
    const state: Selection = JSON.parse(sessionStorage.getItem(key) || '{}')
    if (!state || typeof state !== 'object' || Array.isArray(state)) return {}
    if (!Number.isInteger(state.business) || !catalogue.businesses[state.business ?? -1])
      delete state.business
    if (!Number.isInteger(state.goal) || !catalogue.goals[state.goal ?? -1]) delete state.goal
    if (!Array.isArray(state.units) || !state.units.every((k) => catalogue.services.some(([id]) => id === k)))
      delete state.units
    if (!['Landing', 'Business', 'Website'].includes(state.site || '')) delete state.site
    if (!['minimum', 'business', 'complete'].includes(state.pack || '')) delete state.pack
    if (!['site', 'pack'].includes(state.last || '')) delete state.last
    // Retain project selections, but invalidate estimates from older catalogues.
    if (state.tariff !== 2) {
      for (const field of ['cost','bundleCost','support','care','last'] as const) delete state[field]
    }
    return state
  } catch {
    return {}
  }
}
export function persist(state: Selection): boolean {
  try {
    if (Object.keys(state).length) sessionStorage.setItem(key, JSON.stringify({...state,tariff:2}))
    else sessionStorage.removeItem(key)
    return true
  } catch {
    return false
  }
}
export function chooseProject(
  previous: Selection,
  business?: number,
  goal?: number,
  units?: string[]
): Selection {
  if (business == null && goal == null && !units) return {}
  const same =
    business === previous.business &&
    goal === previous.goal &&
    JSON.stringify(units) === JSON.stringify(previous.units)
  return { ...(same ? previous : {}), business: business ?? undefined, goal: goal ?? undefined, units }
}
