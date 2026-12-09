// Datele site-ului în limba paginii curente (română la /, engleză la /en/).
// Unde schimbi ce:
//   - textele în română: src/content/ro.js
//   - textele în engleză: src/content/en.js
//   - contact, prețuri, mentenanță (comune ambelor limbi): src/site.js
//   - adresele paginilor în fiecare limbă: src/i18n.js
import { PATHS, langFromPath } from './i18n.js'
import { CONTACT, LEGAL, PAGESPEED, MAINTENANCE_VALUE, CURRENCIES, BOOKING_URL, ESTIMATE, formatNumber, prices } from './site.js'
import ro from './content/ro.js'
import en from './content/en.js'
import growthRo from './content/growth-ro.js'
import growthEn from './content/growth-en.js'
import { INDUSTRY_INDEX } from './content/industries-index.js'

const BUILDERS = { ro, en }
// secțiunile de generare de cereri și paginile de industrie (src/content/growth-*.js)
const GROWTH = { ro: growthRo, en: growthEn }

// Tot conținutul unei limbi (folosit și la build, de seo.js și markdown.js, pentru ambele limbi)
export function content(lang) {
  const href = (key) => PATHS[key][lang]
  const P = prices(lang)
  const M = formatNumber(MAINTENANCE_VALUE, lang)
  return { ...BUILDERS[lang]({ P, M, CONTACT, href }), ...GROWTH[lang]({ P, href }), INDUSTRIES: INDUSTRY_INDEX.map((x) => ({ key: x.key, icon: x.icon, ...x[lang] })), PRICES: P, MAINTENANCE_FROM: M, href }
}

export const LANG = typeof window !== 'undefined' ? langFromPath(window.location.pathname) : 'ro'
const C = content(LANG)

export { CONTACT, LEGAL, PAGESPEED, CURRENCIES, BOOKING_URL, ESTIMATE, formatNumber }
export const href = C.href
export const { NAV, SERVICES, PROJECTS, CRM, PROCESS, PLANS, FAQ, MARQUEE, OFFER, ABOUT, TERMS, T, PRICES, MAINTENANCE_FROM, G, INDUSTRIES } = C
export const OFFER_HREF = href('oferta')
export const TERMS_HREF = href('termeni')
export const ABOUT_HREF = href('despre')
// WhatsApp cu mesaj precompletat, în limba paginii
// textul complet al paginilor de industrie se încarcă doar pe ele (fișier separat, pentru un bundle mai mic)
export const loadIndustries = () => (LANG === 'en' ? import('./content/industries-en.js') : import('./content/industries-ro.js'))
  .then((m) => m.default({ P: PRICES }))
export const WA_HREF = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(T.wa.msg)}`
