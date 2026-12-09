// Versiunea Markdown a fiecărei pagini (română și engleză), generată la build din src/content/* (vezi seo.js).
// Agenții AI o primesc când cer Accept: text/markdown: mult mai puțin text decât HTML-ul.
import { content } from './src/data.js'
import { CONTACT } from './src/site.js'
import { PATHS } from './src/i18n.js'
import { industries as fullIndustries } from './src/industries.js'

const list = (items) => items.map((i) => `- ${i}`).join('\n')
const section = (title, body) => `## ${title}\n\n${body}`

const L = {
  ro: {
    services: 'Servicii', keywords: 'Cuvinte cheie', projects: 'Proiecte', process: 'Cum lucrăm', faq: 'Întrebări frecvente',
    prices: 'Prețuri de pornire', from: 'de la', month: 'lună', maint: 'Mentenanță',
    items: { landing: 'Landing page', prezentare: 'Site de prezentare', magazin: 'Magazin online', crm: 'CRM la comandă', aplicatie: 'Aplicație web + CRM' },
    priceNote: 'Prețurile sunt în euro, fără TVA. Oferta finală (preț, termen, plată) se trimite în scris după o discuție scurtă.',
    contact: 'Contact', phone: 'Telefon', form: 'Formular', calc: 'Calculator de preț', reply: 'Răspundem în maximum 24 de ore cu o propunere și o estimare gratuită.',
    crm: 'CRM la comandă', example: 'Exemplu', crmClients: 'Clienți cu CRM', crmFrom: 'Preț de pornire',
    plans: 'Pachete', offerIntro: 'Alegi tipul proiectului, dimensiunea și funcțiile extra, iar calculatorul arată pachetul potrivit și prețul de pornire.',
    about: 'Despre webshft', updated: 'Ultima actualizare', pages: 'Pagini', other: 'This page in English',
    intro: 'Studio de web development: site-uri de prezentare, magazine online, aplicații web și CRM la comandă.',
    titles: { acasa: 'webshft', servicii: 'Servicii', proiecte: 'Proiecte', crm: 'CRM la comandă', proces: 'Proces', preturi: 'Prețuri', contact: 'Contact', oferta: 'Calculează prețul', despre: 'Despre noi', termeni: 'Termeni și condiții', audit: 'Audit gratuit', industrii: 'Industrii' },
  },
  en: {
    services: 'Services', keywords: 'Keywords', projects: 'Projects', process: 'How we work', faq: 'Frequently asked questions',
    prices: 'Starting prices', from: 'from', month: 'month', maint: 'Maintenance',
    items: { landing: 'Landing page', prezentare: 'Business website', magazin: 'Online store', crm: 'Custom CRM', aplicatie: 'Web app + CRM' },
    priceNote: 'Prices are in euro, excluding VAT. The final offer (price, timeline, payment) is sent in writing after a short call.',
    contact: 'Contact', phone: 'Phone', form: 'Form', calc: 'Price calculator', reply: 'We reply within 24 hours with a proposal and a free estimate.',
    crm: 'Custom CRM', example: 'Example', crmClients: 'Clients with a CRM', crmFrom: 'Starting price',
    plans: 'Packages', offerIntro: 'Pick the project type, size and extra features, and the calculator shows the right package and starting price.',
    about: 'About webshft', updated: 'Last updated', pages: 'Pages', other: 'Această pagină în română',
    intro: 'Web development studio: business websites, online stores, web apps and custom CRMs.',
    titles: { acasa: 'webshft', servicii: 'Services', proiecte: 'Projects', crm: 'Custom CRM', proces: 'Process', preturi: 'Pricing', contact: 'Contact', oferta: 'Get a price', despre: 'About us', termeni: 'Terms and conditions', audit: 'Free audit', industrii: 'Industries' },
  },
}

function builders(lang, site) {
  const c = content(lang)
  const l = L[lang]
  const url = (key) => site + PATHS[key][lang]
  const services = () => section(l.services, c.SERVICES.map((s) => `### ${s.title}\n\n${s.desc}\n\n${l.keywords}: ${s.tags.join(', ')}.`).join('\n\n'))
  const projects = (limit) => section(l.projects, c.PROJECTS.slice(0, limit).map((p) => `### [${p.title}](${p.url})\n\n${p.type} · ${p.place}\n\n${p.desc}`).join('\n\n'))
  const process = () => section(l.process, c.PROCESS.map((p, i) => `${i + 1}. **${p.title}**: ${p.desc}`).join('\n'))
  const faq = () => section(l.faq, c.FAQ.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n'))
  const prices = () => section(l.prices, list([
    ...Object.entries(l.items).map(([id, name]) => `${name}: ${l.from} €${c.PRICES[id]}`),
    `${l.maint}: ${l.from} €${c.MAINTENANCE_FROM}/${l.month}`,
  ]) + `\n\n${l.priceNote}`)
  const contact = () => section(l.contact, list([
    `Email: ${CONTACT.email}`, `${l.phone}: ${CONTACT.phone}`, `${l.form}: ${url('contact')}`, `${l.calc}: ${url('oferta')}`,
  ]) + `\n\n${l.reply}`)
  const crm = () => section(l.crm, c.CRM.features.map((f) => `- **${f.title}**: ${f.desc}`).join('\n')
    + `\n\n${l.example}: [${c.CRM.showcase.name}](${c.CRM.showcase.url}). ${l.crmClients}: ${c.CRM.clients.map((x) => `[${x.name}](${x.url})`).join(', ')}. ${l.crmFrom}: €${c.PRICES.crm}.`)
  const plans = () => section(l.plans, c.PLANS.map((p) => `### ${p.name}: ${l.from} €${p.price}\n\n${p.for}.\n\n${list(p.features)}`).join('\n\n'))
  const offer = () => section(l.calc, `${l.offerIntro}\n\n`
    + c.OFFER.types.map((t) => `- **${t.title}** (${l.from} €${t.price}): ${t.desc} Link: ${url('oferta')}?tip=${t.id}`).join('\n'))
  const about = () => section(l.about, [c.ABOUT.lead, ...c.ABOUT.paragraphs].join('\n\n'))
  const terms = () => `_${l.updated}: ${c.TERMS.updated}_\n\n` + c.TERMS.sections
    .map((s) => section(s.title, [...(s.text ?? []), ...(s.list ? [list(s.list)] : [])].join('\n\n'))).join('\n\n')

  const G = c.G
  const IND = fullIndustries(lang)
  const audit = () => section(G.audit.label, `${G.audit.title.join(' ')}\n\n${G.audit.lead}\n\n`
    + list(G.audit.checks.map(([t, d]) => `**${t}**: ${d}`)) + `\n\n${url('audit')}`)
    + '\n\n' + section(l.faq, G.audit.faq.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n'))
  const industries = () => section(G.industries.label, `${G.industries.lead}\n\n`
    + IND.map((x) => `- [${x.name}](${url(x.key)}): ${x.h1.join(' ')}`).join('\n'))
  const industry = (x) => () => [
    `${x.h1.join(' ')}\n\n${x.lead}`,
    section(G.industries.problems, list(x.problems.map(([t, d]) => `**${t}**: ${d}`))),
    section(G.industries.solutions, list(x.solutions.map(([t, d]) => `**${t}**: ${d}`))),
    section(G.industries.recommended, list(x.recommend.map((r) => `**${r.title}** (${l.from} €${c.PRICES[r.offer]}): ${r.desc} ${url('oferta')}?tip=${r.offer}`))),
    section(G.industries.example, `${x.project}: ${x.projectNote}`),
    section(l.faq, x.faq.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')),
    contact(),
  ]

  return {
    ...Object.fromEntries(IND.map((x) => [x.key, industry(x)])),
    audit: () => [audit(), contact()],
    industrii: () => [industries(), process()],
    acasa: () => [services(), projects(3), prices(), contact()],
    servicii: () => [services(), process()],
    proiecte: () => [projects()],
    crm: () => [crm()],
    proces: () => [process(), faq()],
    preturi: () => [plans(), prices(), faq()],
    contact: () => [contact(), faq()],
    oferta: () => [offer(), prices(), faq()],
    despre: () => [about(), process(), contact()],
    termeni: () => [terms()],
  }
}

export function pageMarkdown(key, site, lang = 'ro') {
  const l = L[lang]
  const other = lang === 'ro' ? 'en' : 'ro'
  const body = builders(lang, site)[key]()
  const nav = section(l.pages, list([
    ...Object.keys(l.titles).map((k) => `[${k === 'acasa' ? (lang === 'ro' ? 'Acasă' : 'Home') : l.titles[k]}](${site}${PATHS[k][lang]})`),
    `[${l.other}](${site}${PATHS[key][other]})`,
  ]))
  const title = l.titles[key] ?? content(lang).INDUSTRIES.find((x) => x.key === key)?.name
  return [`# ${title}`, key === 'acasa' && `> ${l.intro}`, ...body, nav].filter(Boolean).join('\n\n') + '\n'
}
