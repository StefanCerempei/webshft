// SEO și „agent-readiness”: la build, fiecare index.html primește canonical, Open Graph,
// date structurate JSON-LD și o listă de linkuri statice (pentru roboți care nu rulează JS).
// Tot aici se generează sitemap.xml și versiunea Markdown a fiecărei pagini (index.md, servită
// agenților care cer Accept: text/markdown, vezi public/.htaccess). Datele vin din src/data.js.
import { CONTACT, FAQ, PLANS, PRICES, PROJECTS, SERVICES } from './src/data.js'
import { pageMarkdown } from './markdown.js'

export const SITE = 'https://webshft.online'
const NAME = 'webshft'
const ORG = `${SITE}/#organization`
const WEBSITE = `${SITE}/#website`

// Paginile site-ului: cheia = data-page din index.html.
// `type` = tipul schema.org al paginii, `crumb` = numele din breadcrumb.
export const SEO_PAGES = {
  acasa: { path: '/', type: 'WebPage', crumb: 'Acasă', priority: '1.0', h1: 'webshft: site-uri de prezentare, magazine online, aplicații web și CRM' },
  servicii: { path: '/servicii/', type: 'WebPage', crumb: 'Servicii', priority: '0.9', h1: 'Servicii webshft' },
  proiecte: { path: '/proiecte/', type: 'CollectionPage', crumb: 'Proiecte', priority: '0.8', h1: 'Proiecte realizate de webshft' },
  crm: { path: '/crm/', type: 'WebPage', crumb: 'CRM', priority: '0.8', h1: 'CRM la comandă' },
  proces: { path: '/proces/', type: 'WebPage', crumb: 'Proces', priority: '0.6', h1: 'Cum lucrăm' },
  preturi: { path: '/preturi/', type: 'WebPage', crumb: 'Prețuri', priority: '0.9', h1: 'Prețuri și pachete' },
  contact: { path: '/contact/', type: 'ContactPage', crumb: 'Contact', priority: '0.8', h1: 'Contact' },
  oferta: { path: '/oferta/', type: 'WebPage', crumb: 'Calculează prețul', priority: '0.8', h1: 'Calculează prețul site-ului' },
  despre: { path: '/despre/', type: 'AboutPage', crumb: 'Despre noi', priority: '0.7', h1: 'Despre webshft' },
  termeni: { path: '/termeni/', type: 'WebPage', crumb: 'Termeni și condiții', priority: '0.3', h1: 'Termeni și condiții' },
}

// '1.200' -> 1200
const eur = (s) => Number(String(s).replace(/\./g, ''))
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const real = (u) => u && u.startsWith('http')

// Profiluri externe (Instagram, LinkedIn etc.) pentru sameAs: doar cele confirmate, din CONTACT.sameAs
const sameAs = (CONTACT.sameAs ?? []).filter(real)

const priceFrom = (price) => ({ '@type': 'PriceSpecification', price: eur(price), priceCurrency: 'EUR', valueAddedTaxIncluded: false })

// Ce oferim, cu prețul de pornire („de la”) din PRICES
const CATALOG = [
  { name: 'Landing page', price: PRICES.landing },
  { name: 'Site de prezentare', price: PRICES.prezentare },
  { name: 'Magazin online', price: PRICES.magazin },
  { name: 'CRM la comandă', price: PRICES.crm },
  { name: 'Aplicație web + CRM', price: PRICES.aplicatie },
]

function organization() {
  return {
    // Organization pentru cititorii care caută tipul general, ProfessionalService pentru detalii
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG,
    name: NAME,
    url: `${SITE}/`,
    logo: `${SITE}/favicon.svg`,
    image: `${SITE}/favicon.svg`,
    description: 'Studio de web development: site-uri de prezentare, magazine online, aplicații web și CRM la comandă.',
    email: CONTACT.email,
    ...(CONTACT.phoneHref ? { telephone: CONTACT.phoneHref } : {}),
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: CONTACT.email,
      ...(CONTACT.phoneHref ? { telephone: CONTACT.phoneHref } : {}),
      url: `${SITE}/contact/`,
      availableLanguage: ['ro', 'en'],
    },
    priceRange: `€${PRICES.landing}+`,
    currenciesAccepted: 'EUR',
    knowsAbout: SERVICES.map((s) => s.title),
    ...(sameAs.length ? { sameAs } : {}),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicii webshft',
      itemListElement: CATALOG.map((c) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: c.name, provider: { '@id': ORG } },
        priceSpecification: { ...priceFrom(c.price), minPrice: eur(c.price) },
        url: `${SITE}/oferta/`,
      })),
    },
  }
}

const website = () => ({
  '@type': 'WebSite',
  '@id': WEBSITE,
  url: `${SITE}/`,
  name: NAME,
  inLanguage: 'ro',
  publisher: { '@id': ORG },
})

function graph(key, title, description) {
  const p = SEO_PAGES[key]
  const url = SITE + p.path
  const page = {
    '@type': p.type,
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: 'ro',
    isPartOf: { '@id': WEBSITE },
    about: { '@id': ORG },
  }
  const nodes = [organization(), website(), page]

  if (key !== 'acasa') {
    page.breadcrumb = { '@id': `${url}#breadcrumb` }
    nodes.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Acasă', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: p.crumb, item: url },
      ],
    })
  }

  if (key === 'servicii') {
    page.mainEntity = {
      '@type': 'ItemList',
      itemListElement: SERVICES.map((s, i) => ({
        '@type': 'ListItem', position: i + 1,
        item: { '@type': 'Service', name: s.title, description: s.desc, provider: { '@id': ORG } },
      })),
    }
  }

  if (key === 'proiecte') {
    page.mainEntity = {
      '@type': 'ItemList',
      itemListElement: PROJECTS.map((pr, i) => ({
        '@type': 'ListItem', position: i + 1,
        item: { '@type': 'CreativeWork', name: pr.title, description: pr.desc, url: pr.url, image: SITE + pr.image, genre: pr.type, creator: { '@id': ORG } },
      })),
    }
  }

  if (key === 'preturi') {
    page.mainEntity = {
      '@type': 'OfferCatalog',
      name: 'Pachete webshft',
      itemListElement: PLANS.map((pl) => ({
        '@type': 'Offer',
        name: `Pachetul ${pl.name}`,
        description: `${pl.for}: ${pl.features.join(', ')}.`,
        priceSpecification: { ...priceFrom(pl.price), minPrice: eur(pl.price) },
        seller: { '@id': ORG },
        url: `${SITE}/oferta/?pachet=${pl.name.toLowerCase()}`,
      })),
    }
  }

  // Întrebările frecvente apar pe mai multe pagini; FAQPage îl marcăm o singură dată, pe /proces/
  if (key === 'proces') {
    nodes.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    })
  }

  return { '@context': 'https://schema.org', '@graph': nodes }
}

// Conținut static în #root: titlul paginii (h1), descrierea și linkurile principale.
// React îl înlocuiește la pornire; roboții care nu rulează JavaScript îl văd.
const REL = { despre: 'about', termeni: 'terms-of-service', contact: 'contact' }
function staticContent(key, description) {
  const links = Object.entries(SEO_PAGES)
    .map(([k, p]) => `<li><a href="${p.path}"${REL[k] ? ` rel="${REL[k]}"` : ''}>${esc(p.crumb)}</a></li>`).join('')
  return `<div class="sr-only"><h1>${esc(SEO_PAGES[key].h1)}</h1><p>${description}</p>`
    + `<nav aria-label="Pagini"><ul>${links}<li><a href="mailto:${esc(CONTACT.email)}">${esc(CONTACT.email)}</a></li></ul></nav></div>`
}

export function seo() {
  return {
    name: 'webshft-seo',
    transformIndexHtml(html) {
      const key = html.match(/data-page="([^"]+)"/)?.[1]
      const p = SEO_PAGES[key]
      if (!p) return html
      const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? NAME
      const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? ''
      const url = SITE + p.path
      const head = [
        `<link rel="canonical" href="${url}" />`,
        `<link rel="alternate" type="text/plain" title="llms.txt" href="/llms.txt" />`,
        `<link rel="sitemap" type="application/xml" href="/sitemap.xml" />`,
        `<link rel="alternate" type="text/markdown" href="${p.path}index.md" />`,
        `<link rel="about" href="/despre/" />`,
        `<link rel="terms-of-service" href="/termeni/" />`,
        `<meta property="og:type" content="website" />`,
        `<meta property="og:site_name" content="${NAME}" />`,
        `<meta property="og:locale" content="ro_RO" />`,
        `<meta property="og:title" content="${title}" />`,
        `<meta property="og:description" content="${description}" />`,
        `<meta property="og:url" content="${url}" />`,
        `<script type="application/ld+json">${JSON.stringify(graph(key, title, description)).replace(/</g, '\\u003c')}</script>`,
      ].join('\n    ')
      return html
        .replace(/\s*<\/head>/, `\n    ${head}\n  </head>`)
        .replace(/(<div id="root"[^>]*>)(<\/div>)/, `$1${staticContent(key, description)}$2`)
    },
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10)
      const urls = Object.values(SEO_PAGES)
        .map((p) => `  <url>\n    <loc>${SITE}${p.path}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${p.priority}</priority>\n  </url>`)
        .join('\n')
      for (const [key, p] of Object.entries(SEO_PAGES)) {
        this.emitFile({ type: 'asset', fileName: `${p.path.slice(1)}index.md`, source: pageMarkdown(key, SITE) })
      }
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
    },
  }
}
