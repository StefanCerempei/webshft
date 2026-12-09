// Textul complet al paginilor de industrie, pentru build (seo.js, markdown.js). În browser se încarcă
// separat, doar pe paginile de industrie (loadIndustries din src/data.js).
import ro from './content/industries-ro.js'
import en from './content/industries-en.js'
import { prices } from './site.js'

export const industries = (lang) => (lang === 'en' ? en : ro)({ P: prices(lang) })
