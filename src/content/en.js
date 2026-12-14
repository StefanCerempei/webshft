// All site copy in English. Same structure as ro.js: when you change something there, change it here too.
// P = formatted prices ('1,200'), M = maintenance "from" price, href('oferta') = the page's English URL.
export default function en({ P, M, CONTACT, href }) {
  const NAV = [
    { href: href('servicii'), label: 'Services' },
    { href: href('proiecte'), label: 'Work' },
    { href: href('crm'), label: 'CRM' },
    { href: href('proces'), label: 'Process' },
    { href: href('preturi'), label: 'Pricing' },
    { href: href('playground'), label: 'Playground' },
    { href: href('contact'), label: 'Contact' },
  ]

  const SERVICES = [
    { title: 'Business websites', desc: 'Fast, polished and easy to manage. They explain clearly what you do and turn visitors into customers.', tags: ['Custom design', 'CMS', 'Multilingual'], color: '#c6ff3d' },
    { title: 'Online stores', desc: 'High-performing e-commerce with online payments integrated through Stripe (card, Apple Pay, Google Pay) or PayPal, shipping and invoicing. Ready to sell from day one.', tags: ['Stripe payments', 'WooCommerce', 'Shopify'], color: '#7b5cff' },
    { title: 'Web apps & CRM', desc: 'Custom platforms, CRMs and dashboards that manage your customers and orders and save you hours every week. With online payments, invoices and automated emails.', tags: ['Custom CRM', 'React', 'Node.js'], color: '#ff5c39' },
    { title: 'Landing pages', desc: 'Campaign pages built for conversion, so every dollar of ad spend counts.', tags: ['CRO', 'A/B testing', 'Analytics'], color: '#3dd9ff' },
    { title: 'SEO & performance', desc: 'Technical audits, speed and Core Web Vitals, so you show up where your customers are searching.', tags: ['Core Web Vitals', 'Schema', 'Audit'], color: '#ffd23d' },
    { title: 'Maintenance & hosting', desc: 'Updates, backups, security and fast support. You run the business, we run the website.', tags: ['Daily backups', 'SSL', 'Support'], color: '#ff3d9a' },
  ]

  const PROJECTS = [
    { title: 'RELOQ', desc: 'Moving booking platform with a route on the map and an instant price, plus its own CRM for managing orders and customers.', url: 'https://app.reloqmove.com/', image: '/proiecte/reloq.webp', tech: ['React', 'Node.js', 'Stripe', 'MySQL'], speed: { scores: [100, 100, 100, 100], url: 'https://pagespeed.web.dev/analysis/https-app-reloqmove-com/fxmcg0uu2hilgdlfc7hgty?form_factor=mobile' }, type: 'Web app + CRM', place: 'USA' },
    { title: 'Boston Movers', desc: 'Local moving website built as a genuinely useful resource: permit guides, neighborhood tips and quote requests.', url: 'https://callbostonmovers.com/', image: '/proiecte/boston-movers.webp', speed: { scores: [98, 98, 100, 100], url: 'https://pagespeed.web.dev/analysis/https-callbostonmovers-com/gtfu6jkbape4w8ahe6tate?form_factor=mobile' }, type: 'Website + SEO', place: 'USA' },
    { title: 'AME Renovation', desc: 'Website for turnkey interior renovations, in 4 languages (FR / EN / RO / RU), with a budget simulator.', url: 'https://ame-renovation.com/en', image: '/proiecte/ame-renovation.webp', highlights: [['4 languages', 'FR · EN · RO · RU'], ['97/100', 'mobile speed, Google PageSpeed'], ['Simulator', 'renovation budget tool']], type: 'Multilingual website', place: 'France' },
    { title: 'Acupuncturist', desc: 'Website for an acupuncture practice: services, media features, patient reviews and online booking.', url: 'https://acupuncturist.md/', image: '/proiecte/acupuncturist.webp', type: 'Clinic + booking', place: 'Moldova' },
    { title: 'Top Climat', desc: 'Air conditioner store with product filters, installation and service, plus a CRM for managing orders and customers.', url: 'https://topclimat.md/', image: '/proiecte/topclimat.webp', type: 'Online store + CRM', place: 'Moldova' },
    { title: 'Stigmat', desc: 'Website for “Stigmat”, a poetry collection by Lungu Adelina: book presentation and online ordering, in a delicate design that matches the poetry.', url: 'https://stigmat.shop/', image: '/proiecte/stigmat.webp', type: 'Book website + orders', place: 'Moldova' },
  ]

  const CRM = {
    showcase: {
      name: 'RELOQ Dispatch',
      url: 'https://app.reloqmove.com/',
      shots: [
        { label: 'Revenue', src: '/crm/venituri.webp', alt: 'RELOQ CRM: revenue report by day, by vehicle and by driver' },
        { label: 'New order', src: '/crm/comanda-noua.webp', alt: 'RELOQ CRM: new order form taken over the phone' },
      ],
      about: 'RELOQ is a moving company in the USA. We built the whole platform: customers book a move online, see the route on the map and get the price instantly, and every booking lands straight in RELOQ Dispatch, the CRM the team uses every day for orders, schedule, drivers and payments.',
      facts: [['Client', 'RELOQ, moving company'], ['Market', 'USA'], ['Built', 'Booking site + CRM'], ['Status', 'Live, in daily use'], ['Google PageSpeed · mobile', '100 · 100 · 100 · 100', 'https://pagespeed.web.dev/analysis/https-app-reloqmove-com/fxmcg0uu2hilgdlfc7hgty?form_factor=mobile']],
      modules: ['Overview', 'New order', 'Tasks', 'Schedule', 'Orders', 'Drivers', 'Revenue', 'Pricing', 'Discounts', 'Customers', 'Leads', 'Team'],
      results: ['Phone and online orders in one place', 'Revenue by day, vehicle and driver', 'Prices and discounts set from the admin, no code changes', 'Leads tracked until they become orders'],
      stack: [
        ['Frontend', ['React 18', 'Vite', 'React Router', 'Code splitting', 'Leaflet + OpenStreetMap', 'Mobile-first', 'WCAG AA']],
        ['Backend', ['Node.js', 'Express 5', 'MySQL / MariaDB', 'JWT in secure cookies', 'bcrypt', 'Zod', 'Helmet + CSP', 'Rate limiting']],
        ['Payments', ['Stripe', 'Apple Pay', 'Google Pay', 'Refunds', 'Payment links', 'PayPal']],
        ['Maps & routes', ['US Census Geocoder', 'Photon (OSM)', 'OSRM: distance and duration']],
        ['Automation', ['PDF invoices & receipts (PDFKit)', 'Automated emails (Nodemailer)', 'Trustpilot & Google review requests']],
        ['SEO & marketing', ['Server-side rendering', 'schema.org JSON-LD', 'Sitemap', 'Google Ads + conversions', 'Global Privacy Control']],
        ['Dashboards', ['Customer account', 'Admin / dispatcher', 'Driver app: jobs, photos, signature']],
        ['Hosting', ['Hostinger (Node.js)', 'GitHub']],
      ],
    },
    features: [
      { title: 'Customers and orders in one place', desc: 'The full history of every customer, orders, statuses and notes, with no scattered spreadsheets.' },
      { title: 'Built around your process', desc: 'The stages, fields and roles come from your business, not from a generic program.' },
      { title: 'Connected to your website', desc: 'Requests and orders from your website go straight into the CRM, with no copy-pasting.' },
      { title: 'Team and permissions', desc: 'Everyone sees what they need: sales, operations or admin.' },
      { title: 'Clear reports', desc: 'See orders, payments and today’s to-dos at a glance.' },
      { title: 'Yours, with no per-user fees', desc: 'You own the code and the data. Add people to the team with no monthly cost per account.' },
    ],
    clients: [
      { name: 'RELOQ', url: 'https://app.reloqmove.com/' },
      { name: 'Top Climat', url: 'https://topclimat.md/' },
    ],
  }

  const PROCESS = [
    { title: 'Discovery', desc: 'We talk through your goals, audience and competition. You get a clear proposal with a timeline and a budget.' },
    { title: 'Design', desc: 'We create the structure and visual identity, and iterate together until it looks exactly right.' },
    { title: 'Development', desc: 'Clean, fast and secure code. You follow the progress live on a staging link, every step of the way.' },
    { title: 'Launch & growth', desc: 'We put the site live, set up analytics and stay with you to keep improving it.' },
  ]

  const PLANS = [
    { name: 'Start', for: 'Freelancers and small businesses', price: P.prezentare, features: ['One-page or up to 4 pages', 'Custom responsive design', 'Contact form', 'Basic SEO & Analytics', 'Delivered in ~2 weeks'] },
    { name: 'Business', for: 'Companies ready to grow', price: P.business, hot: true, features: ['Up to 10 pages + blog', 'Easy-to-use CMS', 'Multilingual (RO / EN)', 'Technical SEO & speed optimization', '3 months of maintenance included'] },
    { name: 'Pro', for: 'E-commerce and custom apps', price: P.magazin, features: ['Online store or web app', 'Payments, shipping, invoicing', 'API integrations & automations', 'CRM / admin dashboard', 'Priority support'] },
  ]

  const FAQ = [
    { q: 'How long does a website take?', a: 'A business website usually takes 2–4 weeks, and an online store or app 4 to 10 weeks, depending on complexity and on how quickly we get the content.' },
    { q: 'Can I edit the content myself?', a: 'Yes. We deliver a simple admin panel and a short walkthrough, so you can update text, images and products without any technical knowledge.' },
    { q: 'Do you handle the domain and hosting too?', a: 'Yes: domain, hosting, professional email and SSL. If you already have these, we work with what you have.' },
    { q: 'How does payment work?', a: 'Usually 50% upfront and 50% at launch. For larger projects we can split the payment into milestones.' },
    { q: 'Is the calculator price final?', a: 'It is the starting price of the package that fits what you chose. After a short call we send you the final quote, with a clear timeline and budget, free and with no obligation.' },
    { q: 'What happens after launch?', a: 'We stay with you: monitoring, updates, backups and ongoing improvements, through our maintenance plans.' },
  ]

  const MARQUEE = ['Business websites', 'Online stores', 'Web apps', 'CRM', 'Stripe payments', 'Landing pages', 'Technical SEO', 'UI / UX', 'Maintenance']

  const OFFER = {
    types: [
      { id: 'landing', title: 'Landing page', desc: 'A single page for a campaign or a service, built to bring in leads.', price: P.landing },
      { id: 'prezentare', title: 'Business website', desc: 'A complete website for your company: services, projects, contact. Fast and ready for Google.', price: P.prezentare, upgrade: 'Business' },
      { id: 'magazin', title: 'Online store', desc: 'Catalog, cart, card payments, shipping and invoicing.', price: P.magazin },
      { id: 'crm', title: 'CRM', desc: 'A custom CRM for customers, orders and your team. It can connect to the website you already have.', price: P.crm, example: 'Top Climat' },
      { id: 'aplicatie', title: 'Web app + CRM', desc: 'A complete platform: a website or app for your customers, plus a CRM for your team.', price: P.aplicatie, example: 'RELOQ' },
    ],
    sizes: {
      landing: { q: 'How many sections?', options: [{ label: 'Short page', hint: 'up to 5 sections' }, { label: 'Long page', hint: '6 sections or more' }] },
      prezentare: { q: 'How many pages?', options: [{ label: 'Up to 4 pages', hint: 'one-page or small site' }, { label: '5–10 pages', hint: 'company with several services', up: true }, { label: 'Over 10 pages', hint: 'large site, with a blog', up: true }] },
      magazin: { q: 'How many products?', options: [{ label: 'Under 50', hint: 'small catalog' }, { label: '50–500', hint: 'medium catalog' }, { label: 'Over 500', hint: 'import from file / ERP' }] },
      crm: { q: 'How many people will use it?', options: [{ label: 'Just me', hint: '1–2 users' }, { label: 'A small team', hint: '3–10 users' }, { label: 'A large team', hint: 'over 10, with roles' }] },
      aplicatie: { q: 'How many people will use it?', options: [{ label: 'Just me', hint: '1–2 users' }, { label: 'A small team', hint: '3–10 users' }, { label: 'A large team', hint: 'over 10, with roles' }] },
    },
    extras: {
      landing: [{ label: 'Quote request form' }, { label: 'WhatsApp / quick call button' }, { label: 'Google Ads / Meta Pixel integration' }, { label: 'A/B test variant' }, { label: 'Extra language' }],
      prezentare: [{ label: 'Extra language', up: true }, { label: 'Blog / articles', up: true }, { label: 'Admin panel (CMS)', up: true }, { label: 'Online booking' }, { label: 'Quote request form' }, { label: 'WhatsApp / quick call button' }, { label: 'Google Business profile' }, { label: 'Animations & premium design' }],
      magazin: [{ label: 'Card payments' }, { label: 'Shipping integration' }, { label: 'Automatic invoicing' }, { label: 'Extra language / currency' }, { label: 'Advanced product filters' }, { label: 'CRM for orders and customers' }, { label: 'Product import from file / ERP' }],
      crm: [{ label: 'Customers and orders' }, { label: 'Booking / calendar' }, { label: 'Roles and permissions' }, { label: 'Reports and payments' }, { label: 'Connected to your existing site' }, { label: 'Email / SMS notifications' }, { label: 'Import from Excel' }],
      aplicatie: [{ label: 'Customers and orders' }, { label: 'Booking / calendar' }, { label: 'Roles and permissions' }, { label: 'Reports and payments' }, { label: 'Connected to the site (requests come in directly)' }, { label: 'Email / SMS notifications' }, { label: 'Map and routes' }, { label: 'Mobile app (PWA)' }],
    },
    content: ['I have a logo and visual identity', 'I have the copy ready', 'I have photos of products / the team'],
    maintenance: [
      { label: 'None', hint: 'Just the launch; you already have hosting or pay for it separately.' },
      { label: 'With maintenance', hint: 'Hosting, backups, updates and small monthly changes.', monthly: true },
    ],
  }

  const ABOUT = {
    lead: 'webshft is a web development studio. We build business websites, online stores, web apps and custom CRMs that are fast and designed to bring in customers.',
    paragraphs: [
      'We write the code from scratch, with no templates, and build every project around how your business works: what you sell, how requests come in and who handles them.',
      'We have delivered projects for clients in Moldova, France and the USA, from multilingual business websites to booking platforms with their own CRM.',
      'We answer every request within 24 hours, with a proposal and a free estimate.',
    ],
  }

  const TERMS = {
    updated: 'December 1, 2026',
    sections: [
      { title: 'About this website', text: ['webshft.online presents the services of the webshft studio: business websites, online stores, web apps and custom CRMs. By using the website, you agree to the terms below.'] },
      { title: 'Prices and quotes', list: [
        'Prices shown are starting prices ("from"), in euros, excluding VAT.',
        `The price calculator on ${href('oferta')} gives an indicative estimate, not a binding offer.`,
        'The final price, delivery time and payment terms are set in the written quote you receive after a call, and for accepted projects, in the contract.',
        `Monthly maintenance starts at €${M} and is optional.`,
      ] },
      { title: 'The data you send us', text: [
        'The contact form does not store any data on the website: it opens your email app with the message filled in, and you decide whether to send it. We use the data in the messages we receive (name, email, project details) only to reply and prepare the quote.',
        'Fonts are hosted on our own server, so your browser does not connect to third-party servers (such as Google Fonts) when you open the page.',
      ] },
      { title: 'Portfolio projects', text: ['The projects shown were built by webshft for its clients. The names, logos and screenshots belong to those clients and are shown as examples of our work. Links lead to external websites whose content we are not responsible for.'] },
      { title: 'Website content', text: ['The copy, design and code of this website belong to webshft. You may quote or share them with a link to the source, but you may not copy them in full to another website.'] },
      { title: 'Contact', text: [`For any question about these terms, write to us at ${CONTACT.email} or use the ${href('contact')} page.`] },
    ],
  }

  const T = {
    lang: { name: 'English', switchTo: 'Schimbă în română', label: 'Language' },
    nav: { offer: 'Get a price', talk: 'Let’s talk', open: 'Open menu', close: 'Close menu', menu: 'Menu', home: 'Home', offerHint: 'Ballpark price in 1 minute' },
    hero: { pill: 'Available for new projects', t1: 'We make the ', t2: 'shift', t3: ' to a web that ', t4: 'sells.', lead: 'Business websites, online stores and web apps that are fast, memorable and built to turn visitors into customers.', offer: 'Get a price', work: 'See our work' },
    stats: [['<1s', 'target load time'], ['95+', 'Lighthouse score'], ['100%', 'custom code, no templates'], ['24h', 'reply to every request']],
    reviews: {
      label: 'Google reviews', title: ['What clients say'], rate: 'Leave a review', all: 'All reviews on Google',
      count: (n) => `${n} ${n === 1 ? 'review' : 'reviews'} on Google`, more: 'Read more', less: 'Show less',
      empty: 'Worked with us? Tell us how it went: a Google review helps us a lot.', from: 'Review on Google',
    },
    speed: { label: 'Tested with Google PageSpeed · mobile', note: 'This site’s own score. We build client sites the same way.', live: 'See the full report', metrics: ['Performance', 'Accessibility', 'Best practices', 'SEO'] },
    work: { glance: 'At a glance', speed: 'Google PageSpeed · mobile', label: 'Selected projects', title: ['Recent work'], open: 'Open', shot: 'Screenshot of', all: () => 'See more projects', more: (n) => `+${n} more projects` },
    crm: {
      more: 'See project details', less: 'Show less',
      label: 'Custom CRM', title: ['A CRM built', 'around your business.'],
      lead: 'You don’t bend to a generic program. We build the CRM around the way you work: customers, orders, team and reports, all in one place.',
      separate: 'Standalone CRM', separateDesc: 'For the business you already run, connected to your website.',
      combo: 'Website / web app + CRM', comboDesc: 'Everything from scratch: what customers see and what your team uses.',
      shots: 'Screenshots', live: 'in daily use', seeMore: 'What a CRM can do for you', usedBy: 'Already in use at', want: 'I want a CRM',
      project: 'About the project', modules: 'Modules', results: 'What it solves', stack: 'Tech stack', open: 'Open RELOQ',
    },
    services: { label: 'Services', title: ['Everything you need', 'to stand out.'], seeMore: 'More about our services and how we work' },
    process: { label: 'Process', title: ['Simple.', 'Transparent.', 'No surprises.'], lead: 'You always know what stage we’re at, what comes next and what it costs.' },
    pricing: {
      label: 'Pricing', title: ['Clear packages,', 'for every stage.'], popular: 'Most popular', choose: 'Choose',
      byType: 'Starting prices by project type', calcQ: 'Not sure which package fits?',
      calcText: 'Pick what you need and see the price in under a minute.', calc: 'Get a price',
      note: `Starting prices, excluding VAT. Monthly maintenance from €${M}/month.`,
    },
    from: 'from',
    faq: { title: ['Frequently asked', 'questions.'] },
    cta: { t1: 'Your project could be ', t2: 'next.', offer: 'Get a price', talk: 'Let’s talk' },
    contact: {
      title: ['Let’s build', 'something '], em: 'memorable.',
      lead: 'Tell us briefly what you need. We’ll get back to you within 24 hours with a proposal and a free estimate.',
      calc: 'Want a ballpark price first?', calcB: 'Calculate it here →',
      types: ['Business website', 'Online store', 'Web app', 'CRM', 'Redesign', 'SEO / Maintenance'],
      budgets: ['< €500', '€500–1,500', '€1,500–3,000', '€3,000+'],
      need: 'What do you need?', budget: 'Estimated budget', name: 'Name', email: 'Email', about: 'About the project', send: 'Send message',
      err: 'Please enter your name, a valid email and your phone number.', thanks: 'Thank you! We got your request and will reply within 24 hours.', sending: 'Sending…', rate: 'You have already sent several requests. Please email us or message us on WhatsApp.', fallback: 'We couldn’t send the request. Your email app is opening.',
      subject: (name) => `New project – ${name}`,
      body: { name: 'Name', email: 'Email', services: 'Services', budget: 'Budget' },
      tool: 'Send a quote request to webshft. Opens the user’s email app with the message filled in; the user decides whether to send it.',
      toolName: 'Name of the person requesting the quote', toolEmail: 'Email address webshft should reply to', toolMsg: 'Project description: type of website or app, features, timeline, budget',
    },
    wa: { label: 'Message us on WhatsApp', short: 'WhatsApp', msg: 'Hi! I saw the webshft website and I’d like a website. ' },
    footer: { tagline: 'Web development studio. Business websites, online stores, web apps and custom CRMs, built from scratch.', services: 'Services', reply: 'Reply within 24 hours', where: 'Romania · working with clients worldwide', company: 'Company', cui: 'Tax ID', reg: 'Trade Reg. No.', rights: 'All rights reserved.', nav: 'Navigation', contact: 'Contact', social: 'Social', offer: 'Get a price', about: 'About us', reviews: 'Reviews', terms: 'Terms and conditions', top: '↑ Back to top' },
    about: { label: 'About us', title: 'About webshft' },
    terms: { label: 'Legal', title: 'Terms and conditions', updated: 'Last updated' },
    offer: {
      label: 'Project configurator', t1: 'How much does ', t2: 'your project cost?',
      lead: 'Pick what you need and instantly see the right package and its starting price. Send us your setup and we’ll reply within 24 hours with the final quote, free and with no obligation.',
      how: ['Pick the type and features', 'See the package and price', 'Get the quote within 24h'],
      aria: 'Configurator', s1: 'What are we building?', ex: 'E.g.:', s3: 'Extra features', s3hint: 'pick any', s4: 'What do you already have?', s4hint: 'optional', s5: 'Maintenance after launch',
      perMonth: '/month', package: 'package', yours: 'Your estimate', once: 'one-time payment, excl. VAT', plusMaint: '+ maintenance from',
      sum: { project: 'Project', extras: 'Extra features', have: 'I already have', maint: 'Maintenance' },
      note: 'This is the package’s starting price. We agree on the extra features and details together, and you get the final quote after a short call.',
      empty: 'Pick a project type to see the right package and its starting price.',
      name: 'Name', email: 'Email', phone: 'Phone', msg: 'Details (optional)', currency: 'Currency', errPhone: 'Please enter a valid phone number, so we can call you about the quote.', send: 'Send request', copy: 'Copy setup', ask: 'Get a quote',
      errType: 'Please pick a project type first.', err: 'Please enter your name, a valid email and your phone number.', thanks: 'Thank you! We got your request and will reply within 24 hours.', sending: 'Sending…', rate: 'You have already sent several requests. Please email us or message us on WhatsApp.', fallback: 'We couldn’t send the request. Your email app is opening.',
      copied: 'Setup copied.', copyFail: 'Couldn’t copy. Please send the request by email.',
      estimate: (name, price) => `Estimate: ${name}, from ${price}`,
      subject: (type, name) => `Quote request – ${type} – ${name}`,
      body: { name: 'Name', email: 'Email', phone: 'Phone' },
    },
  }

  // The /en/playground/ page: visitors build a quick mockup (name, industry, colors, style, sections).
  // `sections` = which sections are on by default for that industry.
  const PLAYGROUND = {
    label: 'Playground', t1: 'See what ', t2: 'your website could look like.',
    lead: 'Type your business name, pick your industry, colors and style, and the mockup builds itself instantly. Free, no account. If you like it, send it to us and we start from there.',
    how: ['Type the name and pick your industry', 'Choose colors, style and sections', 'Send us the mockup and get a quote'],
    aria: 'Mockup builder',
    s1: 'What is your business called?', namePh: 'E.g. Luna Coffee', name: 'Website name', tagline: 'Tagline (optional)', taglinePh: 'E.g. Specialty coffee downtown',
    s2: 'What do you do?', s3: 'Colors', custom: 'Other color', mode: 'Background', light: 'Light', dark: 'Dark',
    s4: 'Style', s5: 'Which sections do you want?', s5hint: 'pick any', hero: 'First section', heroSplit: 'Text + image', heroCenter: 'Centered',
    styles: [
      { id: 'modern', label: 'Modern', hint: 'clean, rounded corners' },
      { id: 'elegant', label: 'Elegant', hint: 'serif font, airy' },
      { id: 'bold', label: 'Bold', hint: 'big headings, contrast' },
    ],
    sectionNames: { servicii: 'Services', despre: 'About us', galerie: 'Gallery', produse: 'Products', preturi: 'Pricing', programare: 'Online booking', recenzii: 'Reviews', contact: 'Contact' },
    desktop: 'Desktop', mobile: 'Phone', random: 'Surprise me', reset: 'Start over',
    preview: 'Your mockup', previewNote: 'A rough mockup: we design the final site together, around your brand.',
    share: 'Copy mockup link', shared: 'Link copied. You can send it to anyone.', shareFail: 'Could not copy the link.',
    want: 'I like it, I want this website',
    formTitle: 'Send us the mockup', formLead: 'We get it together with your choices and reply within 24 hours with a proposal and a price.',
    fname: 'Name', email: 'Email', phone: 'Phone', msg: 'Anything else we should know? (optional)', send: 'Send the mockup',
    err: 'Please fill in your name, a valid email and your phone number.', thanks: 'Thank you! We got your mockup and will reply within 24 hours.', sending: 'Sending…', rate: 'You have already sent several requests. Email us or message us on WhatsApp.', fallback: 'Could not send. Opening your email app.',
    subject: (name) => `Playground mockup – ${name}`,
    project: (name) => `Mockup: ${name}`,
    sum: { name: 'Name', tagline: 'Tagline', industry: 'Industry', color: 'Color', mode: 'Background', style: 'Style', hero: 'First section', sections: 'Sections', link: 'Mockup link' },
    teaser: { label: 'Playground', title: 'What would your website look like?', lead: 'Type your business name and instantly see a mockup in your colors and style.', ph: 'Business name', go: 'Build my mockup' },
    mock: {
      home: 'Home', about: 'About', contact: 'Contact', reviewsTitle: 'What customers say', galleryTitle: 'Gallery', pricesTitle: 'Pricing', productsTitle: 'Best sellers',
      bookTitle: 'Book online', bookPick: 'Pick a day and time', bookBtn: 'Confirm booking', contactTitle: "Let's talk", send: 'Send',
      fname: 'Name', email: 'Email', message: 'Message', add: 'Add to cart', from: 'from', popular: 'Popular', more: 'Learn more',
      aboutTitle: 'About us', aboutText: (n) => `${n} started with a simple idea: do things well and care about every detail. Today we are a small team with customers who keep coming back.`,
      stats: [['10+', 'years of experience'], ['2,000+', 'happy customers'], ['4.9★', 'on Google']],
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], address: '12 Example Street', rights: 'All rights reserved.',
      reviews: [['Anna M.', 'Flawless service and genuinely kind people. Highly recommend!'], ['Mike R.', 'Fast, fair and exactly as agreed. Will be back.'], ['Ellen P.', 'The best experience so far. Thank you!']],
    },
    industries: [
      { id: 'restaurant', label: 'Restaurant / café', name: 'Luna Coffee', head: 'Real flavor, every day.', sub: 'Food made from fresh ingredients and specialty coffee, in a place you want to come back to.', cta: 'Book a table', cta2: 'See the menu', nav: ['Menu', 'About', 'Gallery', 'Contact'],
        services: [['Daily menu', 'New dishes every day, cooked on the spot.'], ['Reservations', 'Your table is ready when you arrive.'], ['Delivery', 'Order online, get it hot at home.']],
        prices: [['Breakfast', '$9'], ['Daily menu', '$15'], ['Dinner for two', '$55']], products: [['Coffee beans 250 g', '$14'], ['House cake', '$6'], ['Gift card', '$25'], ['Luna mug', '$11']],
        sections: ['servicii', 'galerie', 'recenzii', 'programare', 'contact'], color: '#c8a24a' },
      { id: 'beauty', label: 'Salon / beauty', name: 'Aura Studio', head: 'Your beauty, on schedule.', sub: 'Hair, nails and facials, done by people who love what they do.', cta: 'Book now', cta2: 'Our services', nav: ['Services', 'Pricing', 'Gallery', 'Contact'],
        services: [['Hair', 'Cuts, color and styling for any occasion.'], ['Nails', 'Gel, shellac and nail art.'], ['Skin care', 'Facials tailored to your skin.']],
        prices: [['Cut + style', '$35'], ['Gel manicure', '$28'], ['Facial', '$50']], products: [['Hydrating serum', '$21'], ['Pro shampoo', '$15'], ['Gift card', '$50'], ['Hair oil', '$18']],
        sections: ['servicii', 'preturi', 'galerie', 'programare', 'recenzii', 'contact'], color: '#e0457b' },
      { id: 'clinica', label: 'Clinic / practice', name: 'Vita Clinic', head: 'Real care for your health.', sub: 'Consultations, lab tests and treatments, with doctors who explain everything and booking without phone calls.', cta: 'Book an appointment', cta2: 'Specialties', nav: ['Specialties', 'Doctors', 'Pricing', 'Contact'],
        services: [['Consultations', 'Family medicine and specialists.'], ['Lab tests', 'Results delivered by email.'], ['Treatments', 'Personal plans, closely followed.']],
        prices: [['Consultation', '$60'], ['Basic tests', '$45'], ['Annual check-up', '$110']], products: [['Lab package', '$45'], ['Annual plan', '$220'], ['Online consult', '$35'], ['Vaccination', '$30']],
        sections: ['servicii', 'despre', 'preturi', 'programare', 'recenzii', 'contact'], color: '#2563eb' },
      { id: 'constructii', label: 'Construction / renovation', name: 'Forma Build', head: 'We build things that last.', sub: 'Turnkey renovations and new builds, with a clear quote, deadlines kept and our own crew.', cta: 'Get a quote', cta2: 'See our work', nav: ['Services', 'Projects', 'About', 'Contact'],
        services: [['Turnkey renovations', 'From demolition to the last coat of paint.'], ['New builds', 'Homes and commercial spaces, from the ground up.'], ['Design', 'Plans, permits and a detailed quote.']],
        prices: [['Bathroom remodel', '$3,500'], ['Apartment remodel', '$11,000'], ['House shell', 'on request']], products: [['On-site consult', '$70'], ['Detailed quote', '$120'], ['3D design', '$280'], ['Inspection', '$95']],
        sections: ['servicii', 'despre', 'galerie', 'recenzii', 'contact'], color: '#ff5c39' },
      { id: 'magazin', label: 'Online store', name: 'Green House', head: 'Carefully picked, delivered fast.', sub: 'Plants, pots and home accessories. Order today, get it tomorrow.', cta: 'Shop now', cta2: 'Deals', nav: ['Shop', 'Deals', 'About', 'Contact'],
        services: [['24h delivery', 'By courier, nationwide.'], ['Card payments', 'Or cash on delivery.'], ['14-day returns', 'No questions asked.']],
        prices: [['Shipping', '$5'], ['Free shipping', 'over $50'], ['Gift wrap', '$2']], products: [['Large Monstera', '$35'], ['Ceramic pot', '$19'], ['Fiddle leaf fig', '$45'], ['Care kit', '$14']],
        sections: ['produse', 'servicii', 'recenzii', 'contact'], color: '#1f7a4d' },
      { id: 'servicii', label: 'Service business', name: 'North Consulting', head: 'Clear answers for your business.', sub: 'Consulting, accounting and strategy for companies that want to grow without the headaches.', cta: 'Book a call', cta2: 'Our services', nav: ['Services', 'About', 'Pricing', 'Contact'],
        services: [['Consulting', 'Straight answers to hard questions.'], ['Accounting', 'Always up to date, no tax surprises.'], ['Strategy', 'A concrete plan for the year ahead.']],
        prices: [['Start', '$120/mo'], ['Business', '$290/mo'], ['Premium', 'on request']], products: [['Initial audit', '$140'], ['Strategy session', '$95'], ['Monthly plan', '$290'], ['Team training', '$480']],
        sections: ['servicii', 'despre', 'preturi', 'recenzii', 'contact'], color: '#7b5cff' },
    ],
  }

  return { NAV, SERVICES, PROJECTS, CRM, PROCESS, PLANS, FAQ, MARQUEE, OFFER, ABOUT, TERMS, PLAYGROUND, T }
}
