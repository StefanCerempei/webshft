// Versiunea Markdown a fiecărei pagini, generată la build din src/data.js (vezi seo.js).
// Agenții AI o primesc când cer Accept: text/markdown: mult mai puțin text decât HTML-ul.
import { ABOUT, CONTACT, CRM, FAQ, MAINTENANCE_FROM, OFFER, PLANS, PRICES, PROCESS, PROJECTS, SERVICES, TERMS } from './src/data.js'

const list = (items) => items.map((i) => `- ${i}`).join('\n')
const section = (title, body) => `## ${title}\n\n${body}`

const services = () => section('Servicii', SERVICES.map((s) => `### ${s.title}\n\n${s.desc}\n\nCuvinte cheie: ${s.tags.join(', ')}.`).join('\n\n'))
const projects = (limit) => section('Proiecte', PROJECTS.slice(0, limit).map((p) => `### [${p.title}](${p.url})\n\n${p.type} · ${p.place}\n\n${p.desc}`).join('\n\n'))
const process = () => section('Cum lucrăm', PROCESS.map((p, i) => `${i + 1}. **${p.title}**: ${p.desc}`).join('\n'))
const faq = () => section('Întrebări frecvente', FAQ.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n'))
const prices = () => section('Prețuri de pornire', list([
  `Landing page: de la €${PRICES.landing}`,
  `Site de prezentare: de la €${PRICES.prezentare}`,
  `Magazin online: de la €${PRICES.magazin}`,
  `CRM la comandă: de la €${PRICES.crm}`,
  `Aplicație web + CRM: de la €${PRICES.aplicatie}`,
  `Mentenanță: de la €${MAINTENANCE_FROM}/lună`,
]) + '\n\nPrețurile sunt în euro, fără TVA. Oferta finală (preț, termen, plată) se trimite în scris după o discuție scurtă.')
const contact = (site) => section('Contact', list([
  `Email: ${CONTACT.email}`,
  `Telefon: ${CONTACT.phone}`,
  `Formular: ${site}/contact/`,
  `Calculator de preț: ${site}/oferta/`,
]) + '\n\nRăspundem în maximum 24 de ore cu o propunere și o estimare gratuită.')
const crm = () => section('CRM la comandă', CRM.features.map((f) => `- **${f.title}**: ${f.desc}`).join('\n')
  + `\n\nExemplu: [${CRM.showcase.name}](${CRM.showcase.url}). Clienți cu CRM: ${CRM.clients.map((c) => `[${c.name}](${c.url})`).join(', ')}. Preț de pornire: €${PRICES.crm}.`)
const plans = () => section('Pachete', PLANS.map((p) => `### ${p.name}: de la €${p.price}\n\n${p.for}.\n\n${list(p.features)}`).join('\n\n'))
const offer = (site) => section('Calculator de preț', 'Alegi tipul proiectului, dimensiunea și funcțiile extra, iar calculatorul arată pachetul potrivit și prețul de pornire.\n\n'
  + OFFER.types.map((t) => `- **${t.title}** (de la €${t.price}): ${t.desc} Link: ${site}/oferta/?tip=${t.id}`).join('\n'))
const about = () => section('Despre webshft', [ABOUT.lead, ...ABOUT.paragraphs].join('\n\n'))
const terms = () => `_Ultima actualizare: ${TERMS.updated}_\n\n` + TERMS.sections
  .map((s) => section(s.title, [...(s.text ?? []), ...(s.list ? [list(s.list)] : [])].join('\n\n'))).join('\n\n')

const PAGES = {
  acasa: { title: 'webshft', intro: 'Studio de web development: site-uri de prezentare, magazine online, aplicații web și CRM la comandă.', body: (s) => [services(), projects(3), prices(), contact(s)] },
  servicii: { title: 'Servicii', body: () => [services(), process()] },
  proiecte: { title: 'Proiecte', body: () => [projects()] },
  crm: { title: 'CRM la comandă', body: () => [crm()] },
  proces: { title: 'Proces', body: () => [process(), faq()] },
  preturi: { title: 'Prețuri', body: () => [plans(), prices(), faq()] },
  contact: { title: 'Contact', body: (s) => [contact(s), faq()] },
  oferta: { title: 'Calculează prețul', body: (s) => [offer(s), prices(), faq()] },
  despre: { title: 'Despre noi', body: (s) => [about(), process(), contact(s)] },
  termeni: { title: 'Termeni și condiții', body: () => [terms()] },
}

const NAV = [
  ['Acasă', '/'], ['Servicii', '/servicii/'], ['Proiecte', '/proiecte/'], ['CRM', '/crm/'], ['Proces', '/proces/'],
  ['Prețuri', '/preturi/'], ['Calculează prețul', '/oferta/'], ['Contact', '/contact/'], ['Despre noi', '/despre/'], ['Termeni și condiții', '/termeni/'],
]

export function pageMarkdown(key, site) {
  const p = PAGES[key]
  const nav = section('Pagini', list(NAV.map(([label, path]) => `[${label}](${site}${path})`)))
  return [`# ${p.title}`, p.intro && `> ${p.intro}`, ...p.body(site), nav].filter(Boolean).join('\n\n') + '\n'
}
