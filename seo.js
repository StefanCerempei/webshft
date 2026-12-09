// SEO și „agent-readiness”: la build, fiecare index.html primește canonical, hreflang (RO / EN), Open Graph,
// date structurate JSON-LD, scriptul care alege limba după locație și o listă de linkuri statice
// (pentru roboții care nu rulează JS). Tot aici se generează sitemap.xml și versiunea Markdown a fiecărei
// pagini (index.md, servită agenților care cer Accept: text/markdown, vezi public/.htaccess).
// Textele vin din src/content/ro.js și src/content/en.js, prețurile din src/site.js.
import { content } from './src/data.js'
import { AREA_SERVED, CONTACT, LEGAL, PRICE_VALUES } from './src/site.js'
import { LANG_REDIRECT_SCRIPT, LANGS, PATHS } from './src/i18n.js'
import { pageMarkdown } from './markdown.js'
import { industries } from './src/industries.js'
import { heroHtml } from './src/hero-html.js'
import { minifySync } from 'rolldown/utils'

// scriptul de alegere a limbii, minificat o singură dată
const LANG_SCRIPT = minifySync('lang.js', LANG_REDIRECT_SCRIPT, {}).code.trim()

export const SITE = 'https://webshft.online'
const NAME = 'webshft'
const ORG = `${SITE}/#organization`
const WEBSITE = `${SITE}/#website`
// Vizitatorii din afara României și Moldovei primesc engleza, deci ea e și varianta implicită
const DEFAULT_LANG = 'en'

// Paginile site-ului: cheia = data-page din index.html. Adresele sunt în src/i18n.js (PATHS).
// `type` = tipul schema.org al paginii, `crumb` = numele din breadcrumb, `h1` = titlul static.
export const SEO_PAGES = {
  acasa: { type: 'WebPage', priority: '1.0', ro: { crumb: 'Acasă', h1: 'webshft: site-uri de prezentare, magazine online, aplicații web și CRM' }, en: { crumb: 'Home', h1: 'webshft: business websites, online stores, web apps and CRM' } },
  servicii: { type: 'WebPage', priority: '0.9', ro: { crumb: 'Servicii', h1: 'Servicii webshft' }, en: { crumb: 'Services', h1: 'webshft services' } },
  proiecte: { type: 'CollectionPage', priority: '0.8', ro: { crumb: 'Proiecte', h1: 'Proiecte realizate de webshft' }, en: { crumb: 'Work', h1: 'Projects built by webshft' } },
  crm: { type: 'WebPage', priority: '0.8', ro: { crumb: 'CRM', h1: 'CRM la comandă' }, en: { crumb: 'CRM', h1: 'Custom CRM' } },
  proces: { type: 'WebPage', priority: '0.6', ro: { crumb: 'Proces', h1: 'Cum lucrăm' }, en: { crumb: 'Process', h1: 'How we work' } },
  preturi: { type: 'WebPage', priority: '0.9', ro: { crumb: 'Prețuri', h1: 'Prețuri și pachete' }, en: { crumb: 'Pricing', h1: 'Pricing and packages' } },
  contact: { type: 'ContactPage', priority: '0.8', ro: { crumb: 'Contact', h1: 'Contact' }, en: { crumb: 'Contact', h1: 'Contact' } },
  oferta: { type: 'WebPage', priority: '0.8', ro: { crumb: 'Calculează prețul', h1: 'Calculează prețul site-ului' }, en: { crumb: 'Get a price', h1: 'Calculate the price of your website' } },
  despre: { type: 'AboutPage', priority: '0.7', ro: { crumb: 'Despre noi', h1: 'Despre webshft' }, en: { crumb: 'About us', h1: 'About webshft' } },
  termeni: { type: 'WebPage', priority: '0.3', ro: { crumb: 'Termeni și condiții', h1: 'Termeni și condiții' }, en: { crumb: 'Terms and conditions', h1: 'Terms and conditions' } },
  audit: { type: 'WebPage', priority: '0.7', ro: { crumb: 'Audit gratuit', h1: 'Audit gratuit de site' }, en: { crumb: 'Free audit', h1: 'Free website audit' } },
  industrii: { type: 'CollectionPage', priority: '0.7', ro: { crumb: 'Industrii', h1: 'Soluții web pe industrii' }, en: { crumb: 'Industries', h1: 'Web solutions by industry' } },
  // paginile de industrie: numele și titlul vin din src/content/growth-*.js
  ...Object.fromEntries(industries('ro').map((x, i) => {
    const e = industries('en')[i]
    return [x.key, { type: 'WebPage', priority: '0.7', parent: 'industrii', industry: true, ro: { crumb: x.name, h1: x.h1.join(' ') }, en: { crumb: e.name, h1: e.h1.join(' ') } }]
  })),
}

const L = {
  ro: { locale: 'ro_RO', orgDesc: 'Studio de web development: site-uri de prezentare, magazine online, aplicații web și CRM la comandă.', catalog: 'Servicii webshft', plans: 'Pachete webshft', plan: (n) => `Pachetul ${n}`, pages: 'Pagini',
    items: { landing: 'Landing page', prezentare: 'Site de prezentare', magazin: 'Magazin online', crm: 'CRM la comandă', aplicatie: 'Aplicație web + CRM' } },
  en: { locale: 'en_US', orgDesc: 'Web development studio: business websites, online stores, web apps and custom CRMs.', catalog: 'webshft services', plans: 'webshft packages', plan: (n) => `${n} package`, pages: 'Pages',
    items: { landing: 'Landing page', prezentare: 'Business website', magazin: 'Online store', crm: 'Custom CRM', aplicatie: 'Web app + CRM' } },
}

// '1.200' sau '1,200' -> 1200
const eur = (s) => Number(String(s).replace(/[.,]/g, ''))
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const real = (u) => u && u.startsWith('http')
const abs = (key, lang) => SITE + PATHS[key][lang]

// Profiluri externe pentru sameAs: Instagram și LinkedIn din CONTACT (doar linkuri reale) + CONTACT.sameAs
const sameAs = [...new Set([CONTACT.instagram, CONTACT.linkedin, ...(CONTACT.sameAs ?? [])].filter(real))]

// Adresa: doar câmpurile completate în LEGAL.address (src/site.js)
const A = LEGAL.address ?? {}
const address = {
  '@type': 'PostalAddress',
  ...(A.street ? { streetAddress: A.street } : {}),
  ...(A.city ? { addressLocality: A.city } : {}),
  ...(A.region ? { addressRegion: A.region } : {}),
  ...(A.postalCode ? { postalCode: A.postalCode } : {}),
  addressCountry: A.country || 'RO',
}

const priceFrom = (price) => ({ '@type': 'PriceSpecification', price: eur(price), priceCurrency: 'EUR', valueAddedTaxIncluded: false })

function organization(lang, c) {
  const l = L[lang]
  return {
    // Organization pentru cititorii care caută tipul general, ProfessionalService pentru detalii
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG,
    name: NAME,
    legalName: LEGAL.name,
    ...(LEGAL.cui ? { taxID: LEGAL.cui } : {}),
    url: `${SITE}/`,
    logo: `${SITE}/logo.png`,
    image: `${SITE}/favicon.svg`,
    description: l.orgDesc,
    email: CONTACT.email,
    ...(CONTACT.phoneHref ? { telephone: CONTACT.phoneHref } : {}),
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: CONTACT.email,
      ...(CONTACT.phoneHref ? { telephone: CONTACT.phoneHref } : {}),
      url: abs('contact', lang),
      availableLanguage: ['ro', 'en'],
    },
    priceRange: `€${PRICE_VALUES.landing}+`,
    currenciesAccepted: 'EUR',
    knowsAbout: c.SERVICES.map((s) => s.title),
    address,
    areaServed: AREA_SERVED.map((c) => ({ '@type': 'Country', name: c })),
    ...(sameAs.length ? { sameAs } : {}),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: l.catalog,
      itemListElement: Object.entries(l.items).map(([id, name]) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name, provider: { '@id': ORG } },
        priceSpecification: { ...priceFrom(PRICE_VALUES[id]), minPrice: PRICE_VALUES[id] },
        url: abs('oferta', lang),
      })),
    },
  }
}

const website = () => ({
  '@type': 'WebSite',
  '@id': WEBSITE,
  url: `${SITE}/`,
  name: NAME,
  inLanguage: ['ro', 'en'],
  publisher: { '@id': ORG },
})

function graph(key, lang, title, description) {
  const p = SEO_PAGES[key]
  const c = content(lang)
  const l = L[lang]
  const url = abs(key, lang)
  const page = {
    '@type': p.type,
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: lang,
    isPartOf: { '@id': WEBSITE },
    about: { '@id': ORG },
  }
  const nodes = [organization(lang, c), website(), page]

  if (key !== 'acasa') {
    page.breadcrumb = { '@id': `${url}#breadcrumb` }
    nodes.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: SEO_PAGES.acasa[lang].crumb, item: abs('acasa', lang) },
        ...(p.parent ? [{ '@type': 'ListItem', position: 2, name: SEO_PAGES[p.parent][lang].crumb, item: abs(p.parent, lang) }] : []),
        { '@type': 'ListItem', position: p.parent ? 3 : 2, name: p[lang].crumb, item: url },
      ],
    })
  }

  if (key === 'servicii') {
    page.mainEntity = {
      '@type': 'ItemList',
      itemListElement: c.SERVICES.map((s, i) => ({
        '@type': 'ListItem', position: i + 1,
        item: { '@type': 'Service', name: s.title, description: s.desc, provider: { '@id': ORG } },
      })),
    }
  }

  if (key === 'proiecte') {
    page.mainEntity = {
      '@type': 'ItemList',
      itemListElement: c.PROJECTS.map((pr, i) => ({
        '@type': 'ListItem', position: i + 1,
        item: { '@type': 'CreativeWork', name: pr.title, description: pr.desc, url: pr.url, image: SITE + pr.image, genre: pr.type, creator: { '@id': ORG } },
      })),
    }
  }

  if (key === 'preturi') {
    page.mainEntity = {
      '@type': 'OfferCatalog',
      name: l.plans,
      itemListElement: c.PLANS.map((pl) => ({
        '@type': 'Offer',
        name: l.plan(pl.name),
        description: `${pl.for}: ${pl.features.join(', ')}.`,
        priceSpecification: { ...priceFrom(pl.price), minPrice: eur(pl.price) },
        seller: { '@id': ORG },
        url: `${abs('oferta', lang)}?pachet=${pl.name.toLowerCase()}`,
      })),
    }
  }

  if (key === 'industrii') {
    page.mainEntity = {
      '@type': 'ItemList',
      itemListElement: industries(lang).map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, url: abs(x.key, lang) })),
    }
  }

  // pagina unei industrii: serviciul recomandat + întrebările ei (FAQPage propriu, întrebări diferite de cele generale)
  if (p.industry) {
    const x = industries(lang).find((i) => i.key === key)
    page.mainEntity = {
      '@type': 'Service',
      name: x.title.replace(/\s*\|\s*webshft$/, ''),
      description,
      serviceType: x.recommend.map((r) => r.title),
      audience: { '@type': 'BusinessAudience', name: x.name },
      provider: { '@id': ORG },
      areaServed: AREA_SERVED.map((a) => ({ '@type': 'Country', name: a })),
      offers: x.recommend.map((r) => ({ '@type': 'Offer', name: r.title, priceSpecification: { ...priceFrom(PRICE_VALUES[r.offer]), minPrice: PRICE_VALUES[r.offer] }, url: `${abs('oferta', lang)}?tip=${r.offer}` })),
    }
    nodes.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: x.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    })
  }

  // Întrebările frecvente apar pe mai multe pagini; FAQPage îl marcăm o singură dată, pe pagina Proces
  if (key === 'proces') {
    nodes.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: c.FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    })
  }

  return { '@context': 'https://schema.org', '@graph': nodes }
}

// Conținut static în #root: titlul paginii (h1), descrierea și linkurile principale.
// React îl înlocuiește la pornire; roboții care nu rulează JavaScript îl văd.
const REL = { despre: 'about', termeni: 'terms-of-service', contact: 'contact' }
function staticContent(key, lang, description, withH1 = true) {
  const links = Object.entries(SEO_PAGES).filter(([, p]) => !p.industry || key === 'industrii')
    .map(([k, p]) => `<li><a href="${PATHS[k][lang]}"${REL[k] ? ` rel="${REL[k]}"` : ''}>${esc(p[lang].crumb)}</a></li>`).join('')
  const other = LANGS.find((x) => x !== lang)
  return `<div class="sr-only">${withH1 ? `<h1>${esc(SEO_PAGES[key][lang].h1)}</h1>` : ''}<p>${description}</p>`
    + `<nav aria-label="${L[lang].pages}"><ul>${links}<li><a href="mailto:${esc(CONTACT.email)}">${esc(CONTACT.email)}</a></li>`
    + `<li><a href="${PATHS[key][other]}" hreflang="${other}" lang="${other}">${other === 'en' ? 'English' : 'Română'}</a></li>`
    // pe paginile în română, și adresele în engleză ale paginilor Despre și Termeni (agenții le caută după nume)
    + (lang === 'ro' ? `<li><a href="${PATHS.despre.en}" hreflang="en" lang="en" rel="about">About us</a></li><li><a href="${PATHS.termeni.en}" hreflang="en" lang="en" rel="terms-of-service">Terms and conditions</a></li>` : '')
    + `</ul></nav></div>`
}

// Fonturile preîncărcate: titlul (Bricolage) și textul (Inter Tight). Româna are nevoie și de latin-ext (ă, ș, ț).
const FONT_PRELOAD = {
  en: [/\/bricolage-latin-(?!ext)[^/]*\.woff2$/, /inter-tight-latin-400-[^/]*\.woff2$/],
  ro: [/\/bricolage-latin-(?!ext)[^/]*\.woff2$/, /\/bricolage-latin-ext-[^/]*\.woff2$/, /inter-tight-latin-400-[^/]*\.woff2$/],
}

// ---------- MCP ----------
// Serverul MCP e un fișier PHP (public/mcp/index.php) care citește mcp/data.json, generat aici din aceleași texte și prețuri.
export const MCP_VERSION = '1.0.0'
export const MCP_PROTOCOL = '2025-06-18'
const MCP_TYPES = ['landing', 'prezentare', 'magazin', 'crm', 'aplicatie']

function mcpData() {
  const byLang = Object.fromEntries(LANGS.map((lang) => {
    const c = content(lang)
    return [lang, {
      types: c.OFFER.types.map((t) => ({ id: t.id, title: t.title, description: t.desc, price_from_eur: eur(t.price), example: t.example ?? null, calculator: `${abs('oferta', lang)}?tip=${t.id}` })),
      services: c.SERVICES.map((s) => ({ title: s.title, description: s.desc, tags: s.tags })),
      packages: c.PLANS.map((p) => ({ name: p.name, for: p.for, price_from_eur: eur(p.price), features: p.features })),
      projects: c.PROJECTS.map((p) => ({ title: p.title, description: p.desc, type: p.type, country: p.place, url: p.url })),
      faq: c.FAQ.map((f) => ({ question: f.q, answer: f.a })),
      pages: { pricing: abs('preturi', lang), calculator: abs('oferta', lang), contact: abs('contact', lang), about: abs('despre', lang), terms: abs('termeni', lang) },
      maintenance_from_eur_month: eur(c.MAINTENANCE_FROM),
    }]
  }))
  return {
    name: NAME, site: `${SITE}/`, currency: 'EUR', vat: 'Prices exclude VAT',
    contact: { email: CONTACT.email, phone: CONTACT.phone, whatsapp: `https://wa.me/${CONTACT.whatsapp}`, company: LEGAL.name, reply_time: '24h', languages: ['ro', 'en'] },
    lang: byLang,
  }
}

const MCP_TOOLS = [
  { name: 'get_price', title: 'Starting price for a project type',
    description: 'Starting price in EUR (excl. VAT) for a webshft project: landing page, business website, online store, custom CRM or web app + CRM. Returns the price, what is included and a link to the price calculator.',
    inputSchema: { type: 'object', properties: { type: { type: 'string', enum: MCP_TYPES, description: 'landing = landing page, prezentare = business website, magazin = online store, crm = custom CRM, aplicatie = web app + CRM' }, lang: { type: 'string', enum: LANGS, default: 'en' } }, required: ['type'] },
    annotations: { readOnlyHint: true, openWorldHint: false } },
  { name: 'list_services', title: 'Services and packages',
    description: 'The services webshft offers and its price packages (Start, Business, Pro), with what each includes.',
    inputSchema: { type: 'object', properties: { lang: { type: 'string', enum: LANGS, default: 'en' } } },
    annotations: { readOnlyHint: true, openWorldHint: false } },
  { name: 'list_projects', title: 'Portfolio',
    description: 'Projects built by webshft: name, type, country, description and live URL.',
    inputSchema: { type: 'object', properties: { lang: { type: 'string', enum: LANGS, default: 'en' } } },
    annotations: { readOnlyHint: true, openWorldHint: false } },
  { name: 'get_contact', title: 'Contact details',
    description: 'How to reach webshft: email, phone, WhatsApp, contact form and price calculator, plus the FAQ.',
    inputSchema: { type: 'object', properties: { lang: { type: 'string', enum: LANGS, default: 'en' } } },
    annotations: { readOnlyHint: true, openWorldHint: false } },
]

function mcpServerCard() {
  return {
    $schema: 'https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json',
    version: '1.0',
    protocolVersion: MCP_PROTOCOL,
    serverInfo: { name: 'online.webshft/site', title: 'webshft', version: MCP_VERSION },
    description: 'Read-only MCP server for webshft, a web development studio: services, packages and starting prices (EUR), portfolio and contact details, in English and Romanian.',
    iconUrl: `${SITE}/favicon.svg`,
    documentationUrl: `${SITE}/llms.txt`,
    transport: { type: 'streamable-http', endpoint: '/mcp' },
    remotes: [{ type: 'streamable-http', url: `${SITE}/mcp` }],
    capabilities: { tools: { listChanged: false } },
    authentication: { required: false, schemes: [] },
    instructions: 'Use get_price for a quick estimate, then send the user to the calculator link for a written quote. All prices are starting prices in EUR, excluding VAT.',
    tools: MCP_TOOLS,
  }
}

export function seo() {
  return {
    name: 'webshft-seo',
    transformIndexHtml: { order: 'post', handler(html, ctx) {
      const key = html.match(/data-page="([^"]+)"/)?.[1]
      const p = SEO_PAGES[key]
      if (!p) return html
      const lang = html.match(/<html lang="([a-z]+)"/)?.[1] === 'en' ? 'en' : 'ro'
      const other = LANGS.find((x) => x !== lang)
      const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? NAME
      const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? ''
      const url = abs(key, lang)
      const head = [
        `<link rel="canonical" href="${url}" />`,
        ...LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${abs(key, l)}" />`),
        `<link rel="alternate" hreflang="x-default" href="${abs(key, DEFAULT_LANG)}" />`,
        // înainte de orice altceva vizibil: alege limba după locație (folosește linkurile hreflang de mai sus)
        `<script>${LANG_SCRIPT}</script>`,
        `<link rel="alternate" type="text/plain" title="llms.txt" href="/llms.txt" />`,
        `<link rel="sitemap" type="application/xml" href="/sitemap.xml" />`,
        `<link rel="alternate" type="text/markdown" href="${PATHS[key][lang]}index.md" />`,
        `<link rel="about" href="${PATHS.despre[lang]}" />`,
        `<link rel="terms-of-service" href="${PATHS.termeni[lang]}" />`,
        `<meta property="og:type" content="website" />`,
        `<meta name="robots" content="index, follow, max-image-preview:large" />`,
        `<meta property="og:site_name" content="${NAME}" />`,
        `<meta property="og:locale" content="${L[lang].locale}" />`,
        `<meta property="og:locale:alternate" content="${L[other].locale}" />`,
        `<meta property="og:title" content="${title}" />`,
        `<meta property="og:description" content="${description}" />`,
        `<meta property="og:url" content="${url}" />`,
        // imaginea de previzualizare (public/og-ro.jpg, public/og-en.jpg)
        `<meta property="og:image" content="${SITE}/og-${lang}.jpg" />`,
        `<meta property="og:image:secure_url" content="${SITE}/og-${lang}.jpg" />`,
        `<meta property="og:image:type" content="image/jpeg" />`,
        `<meta property="og:image:width" content="1200" />`,
        `<meta property="og:image:height" content="630" />`,
        `<meta property="og:image:alt" content="${esc(SEO_PAGES.acasa[lang].h1)}" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<meta name="twitter:title" content="${title}" />`,
        `<meta name="twitter:description" content="${description}" />`,
        `<meta name="twitter:image" content="${SITE}/og-${lang}.jpg" />`,
        `<script type="application/ld+json">${JSON.stringify(graph(key, lang, title, description)).replace(/</g, '\\u003c')}</script>`,
      ].join('\n    ')
      // fonturile din primul ecran, preîncărcate (doar la build, când știm numele fișierelor)
      const fonts = Object.keys(ctx?.bundle ?? {}).filter((f) => FONT_PRELOAD[lang].some((re) => re.test(f)))
        .map((f) => `<link rel="preload" href="/${f}" as="font" type="font/woff2" crossorigin />`)
      const hero = key === 'acasa'
      const c = content(lang)
      // CSS-ul (~20 KB comprimat) pus direct în pagină: o cerere mai puțin înainte de prima afișare
      const css = Object.values(ctx?.bundle ?? {}).find((f) => f.type === 'asset' && /\.css$/.test(f.fileName))
      // ...la finalul <head>, după meta tag-uri: unele unelte (SEO, rețele sociale) citesc doar începutul paginii
      if (css) {
        html = html.replace(new RegExp(`\\s*<link rel="stylesheet"[^>]*href="/${css.fileName}"[^>]*>`), '')
          .replace(/<\/head>/, () => `  <style>${String(css.source).replace(/<\/style/gi, '<\\/style')}</style>\n  </head>`)
      }
      return html
        .replace(/<meta charset="UTF-8" \/>/, (m) => [m, ...fonts].join('\n    '))
        // canonical, hreflang, Open Graph și JSON-LD imediat după descriere, la începutul paginii
        .replace(/(<meta name="description"[^>]*>)/, (m) => `${m}\n    ${head}`)
        // pe pagina principală, hero-ul e HTML static înaintea aplicației: titlul apare fără să aștepte JavaScript
        .replace(/(<div id="root"[^>]*>)(<\/div>)/, `${hero ? heroHtml(c.T.hero, c.href) + '\n    ' : ''}$1${staticContent(key, lang, description, !hero)}$2`)
    } },
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10)
      const urls = Object.entries(SEO_PAGES).flatMap(([key, p]) => LANGS.map((lang) => [
        '  <url>',
        `    <loc>${abs(key, lang)}</loc>`,
        ...LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(key, l)}" />`),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(key, DEFAULT_LANG)}" />`,
        `    <lastmod>${today}</lastmod>`,
        `    <priority>${p.priority}</priority>`,
        '  </url>',
      ].join('\n')))
      for (const key of Object.keys(SEO_PAGES)) {
        for (const lang of LANGS) {
          this.emitFile({ type: 'asset', fileName: `${PATHS[key][lang].slice(1)}index.md`, source: pageMarkdown(key, SITE, lang) })
        }
      }
      // Date pentru serverul MCP (public/mcp/index.php) și cardul lui (/.well-known/mcp/)
      this.emitFile({ type: 'asset', fileName: 'mcp/data.json', source: JSON.stringify(mcpData(), null, 1) })
      const card = mcpServerCard()
      this.emitFile({ type: 'asset', fileName: '.well-known/mcp/server-card.json', source: JSON.stringify(card, null, 2) })
      this.emitFile({ type: 'asset', fileName: '.well-known/mcp/server-cards.json', source: JSON.stringify([card], null, 2) })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
      })
    },
  }
}

