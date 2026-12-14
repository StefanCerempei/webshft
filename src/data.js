// Datele site-ului în limba paginii curente (română la /, engleză la /en/).
// Unde schimbi ce:
//   - textele în română: src/content/ro.js
//   - textele în engleză: src/content/en.js
//   - contact, prețuri, mentenanță (comune ambelor limbi): src/site.js
//   - adresele paginilor în fiecare limbă: src/i18n.js
import { PATHS, langFromPath } from './i18n.js'
import { CONTACT, LEGAL, GOOGLE_REVIEWS, PAGESPEED, MAINTENANCE_VALUE, CURRENCIES, formatNumber, prices } from './site.js'
import ro from './content/ro.js'
import en from './content/en.js'

const BUILDERS = { ro, en }

// Tot conținutul unei limbi (folosit și la build, de seo.js și markdown.js, pentru ambele limbi)
export function content(lang) {
  const href = (key) => PATHS[key][lang]
  const P = prices(lang)
  const M = formatNumber(MAINTENANCE_VALUE, lang)
  return { ...BUILDERS[lang]({ P, M, CONTACT, href }), PRICES: P, MAINTENANCE_FROM: M, href }
}

export const LANG = typeof window !== 'undefined' ? langFromPath(window.location.pathname) : 'ro'
const C = content(LANG)

export { CONTACT, LEGAL, GOOGLE_REVIEWS, PAGESPEED, CURRENCIES, formatNumber }
export const href = C.href
export const { NAV, SERVICES, PROJECTS, CRM, PROCESS, PLANS, FAQ, MARQUEE, OFFER, ABOUT, TERMS, PLAYGROUND, T, PRICES, MAINTENANCE_FROM } = C
export const OFFER_HREF = href('oferta')
export const TERMS_HREF = href('termeni')
export const ABOUT_HREF = href('despre')
// WhatsApp cu mesaj precompletat, în limba paginii
export const WA_HREF = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(T.wa.msg)}`
export const PLAYGROUND_HREF = href('playground')
