// All site copy in English. Same structure as ro.js: when you change something there, change it here too.
// P = formatted prices ('1,200'), M = maintenance "from" price, href('oferta') = the page's English URL.
export default function en({ P, M, CONTACT, href }) {
  const NAV = [
    { href: href('servicii'), label: 'Services' },
    { href: href('proiecte'), label: 'Work' },
    { href: href('crm'), label: 'CRM' },
    { href: href('industrii'), label: 'Industries' },
    { href: href('proces'), label: 'Process', desktop: false },
    { href: href('preturi'), label: 'Pricing' },
    { href: href('audit'), label: 'Free audit' },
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
    { title: 'RELOQ', desc: 'Moving booking platform with a route on the map and an instant price, plus its own CRM for managing orders and customers.', url: 'https://app.reloqmove.com/', image: '/proiecte/reloq.webp', tech: ['React', 'Node.js', 'Stripe', 'MySQL'], speed: { scores: [100, 100, 100, 100], url: 'https://pagespeed.web.dev/analysis/https-app-reloqmove-com/fxmcg0uu2hilgdlfc7hgty?form_factor=mobile' }, type: 'Web app + CRM', place: 'USA', cat: ['app', 'crm'], industry: 'Moving & logistics', problem: 'Customers needed an instant price for their move, and the team needed one place for phone and online orders, drivers, payments and revenue.', features: ['Route on the map + instant price', 'Stripe, Apple Pay, Google Pay', 'Dispatch CRM: orders, schedule, drivers', 'Revenue by day, vehicle and driver', 'PDF invoices and automated emails'], status: 'Live, in daily use' },
    { title: 'Boston Movers', desc: 'Local moving website built as a genuinely useful resource: permit guides, neighborhood tips and quote requests.', url: 'https://callbostonmovers.com/', image: '/proiecte/boston-movers.webp', speed: { scores: [98, 98, 100, 100], url: 'https://pagespeed.web.dev/analysis/https-callbostonmovers-com/gtfu6jkbape4w8ahe6tate?form_factor=mobile' }, type: 'Website + SEO', place: 'USA', cat: ['web'], industry: 'Moving services', problem: 'A local mover needed to be found on Google and to turn visitors into quote requests.', features: ['Permit guides', 'Neighborhood tips', 'Quote request form', 'Technical SEO'] },
    { title: 'AME Renovation', desc: 'Website for turnkey interior renovations, in 4 languages (FR / EN / RO / RU), with a budget simulator.', url: 'https://ame-renovation.com/en', image: '/proiecte/ame-renovation.webp', highlights: [['4 languages', 'FR · EN · RO · RU'], ['97/100', 'mobile speed, Google PageSpeed'], ['Simulator', 'renovation budget tool']], type: 'Multilingual website', place: 'France', cat: ['web'], industry: 'Construction & renovation', problem: 'Reach clients who speak four different languages and give them a budget idea before the first call.', features: ['4 languages: FR, EN, RO, RU', 'Renovation budget simulator', 'Services and project presentation', 'Quote requests'] },
    { title: 'Acupuncturist', desc: 'Website for an acupuncture practice: services, media features, patient reviews and online booking.', url: 'https://acupuncturist.md/', image: '/proiecte/acupuncturist.webp', type: 'Clinic + booking', place: 'Moldova', cat: ['web'], industry: 'Healthcare', problem: 'Patients needed to understand the treatments and book an appointment online.', features: ['Services', 'Media features', 'Patient reviews', 'Online booking'] },
    { title: 'Top Climat', desc: 'Air conditioner store with product filters, installation and service, plus a CRM for managing orders and customers.', url: 'https://topclimat.md/', image: '/proiecte/topclimat.webp', type: 'Online store + CRM', place: 'Moldova', cat: ['shop', 'crm'], industry: 'HVAC retail', problem: 'Sell air conditioners online with installation and service, and manage orders and customers in one place.', features: ['Product filters', 'Installation and service', 'CRM for orders and customers'] },
    { title: 'Stigmat', desc: 'Website for “Stigmat”, a poetry collection by Lungu Adelina: book presentation and online ordering, in a delicate design that matches the poetry.', url: 'https://stigmat.shop/', image: '/proiecte/stigmat.webp', type: 'Book website + orders', place: 'Moldova', cat: ['web', 'shop'], industry: 'Publishing', problem: 'Present a poetry collection and let readers order it online.', features: ['Book presentation', 'Online ordering', 'Custom design'] },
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
    { title: 'Discovery & Requirements', desc: 'We talk through your goals, audience and competition, and agree on what the project must do. You get a clear proposal with a timeline and a budget.' },
    { title: 'Planning & Design', desc: 'We plan the structure and the user flows, then design the interface. We iterate together until it looks and works exactly right.' },
    { title: 'Development & Testing', desc: 'Clean, fast and secure code, tested on phones and desktops. You follow the progress live on a staging link, every step of the way.' },
    { title: 'Launch & Support', desc: 'We put it live, set up analytics and stay with you for updates, backups and improvements.' },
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
    updated: 'December 9, 2026',
    sections: [
      { title: 'About this website', text: ['webshft.online presents the services of the webshft studio: business websites, online stores, web apps and custom CRMs. By using the website, you agree to the terms below.'] },
      { title: 'Prices and quotes', list: [
        'Prices shown are starting prices ("from"), in euros, excluding VAT.',
        `The price calculator on ${href('oferta')} gives an indicative estimate, not a binding offer.`,
        'The final price, delivery time and payment terms are set in the written quote you receive after a call, and for accepted projects, in the contract.',
        `Monthly maintenance starts at €${M} and is optional.`,
      ] },
      { id: 'date', title: 'The data you send us', text: [
        'When you send a form on this website (contact, project request, price calculator or free audit), the details you enter (name, email, phone if given, business name, country, website address and project details) are stored in our own database, on our web hosting, and we receive an email notification. We use them only to reply, prepare the quote or the audit, and follow up on your request. We do not sell them or share them with third parties for marketing.',
        `We keep a request for as long as it is useful for the discussion and the project, and you can ask us at any time to see, correct or delete your data by writing to ${CONTACT.email}. To limit spam, we store only a one-way fingerprint of your IP address, not the address itself.`,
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
    hero: {
      pill: 'Available for new projects', t1: 'Digital solutions that turn ', t2: 'visitors', t3: ' into ', t4: 'customers.',
      lead: 'We build high-performing websites, eCommerce platforms and custom CRM systems that help businesses grow, automate operations and generate more opportunities.',
      offer: 'Get a free consultation', work: 'View our projects', price: 'Get a price',
      // only verifiable facts: projects in the portfolio, countries of those projects, a public PageSpeed report, the reply promise
      trust: [['6', 'live projects in our portfolio'], ['3', 'countries: USA, France, Moldova'], ['100', 'Google PageSpeed score, RELOQ (mobile)'], ['2', 'custom CRMs in use by clients']],
      site: 'RELOQ booking website built by webshft', crm: 'RELOQ Dispatch CRM built by webshft: revenue report', live: 'Live project', crmLabel: 'Custom CRM',
    },
    stats: [['<1s', 'target load time'], ['95+', 'Lighthouse score'], ['100%', 'custom code, no templates'], ['24h', 'reply to every request']],
    speed: { label: 'Tested with Google PageSpeed · mobile', note: 'This site’s own score. We build client sites the same way.', live: 'See the full report', metrics: ['Performance', 'Accessibility', 'Best practices', 'SEO'] },
    work: { glance: 'At a glance', speed: 'Google PageSpeed · mobile', label: 'Selected projects', title: ['Recent work'], open: 'Open', shot: 'Screenshot of', all: () => 'See more projects', more: (n) => `+${n} more projects`, filters: [['all', 'All'], ['web', 'Websites'], ['shop', 'eCommerce'], ['crm', 'CRM'], ['app', 'Web applications']], filterLabel: 'Filter projects', problem: 'Problem solved', features: 'Key features', industry: 'Industry', tech: 'Tech', status: 'Status', none: 'No projects in this category yet.' },
    crm: {
      label: 'Custom CRM', title: ['A CRM built', 'around your business.'],
      lead: 'You don’t bend to a generic program. We build the CRM around the way you work: customers, orders, team and reports, all in one place.',
      separate: 'Standalone CRM', separateDesc: 'For the business you already run, connected to your website.',
      combo: 'Website / web app + CRM', comboDesc: 'Everything from scratch: what customers see and what your team uses.',
      shots: 'Screenshots', live: 'in daily use', seeMore: 'What a CRM can do for you', usedBy: 'Already in use at', want: 'I want a CRM',
      project: 'About the project', modules: 'Modules', results: 'What it solves', stack: 'Tech stack', open: 'Open RELOQ', more: 'Modules and tech stack', less: 'Hide details',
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
      err: 'Please enter your name and a valid email.', thanks: 'Thank you! We got your request and will reply within 24 hours.', sending: 'Sending…', rate: 'You have already sent several requests. Please email us or message us on WhatsApp.', fallback: 'We couldn’t send the request. Your email app is opening.',
      subject: (name) => `New project – ${name}`,
      body: { name: 'Name', email: 'Email', services: 'Services', budget: 'Budget' },
      tool: 'Send a quote request to webshft. Opens the user’s email app with the message filled in; the user decides whether to send it.',
      toolName: 'Name of the person requesting the quote', toolEmail: 'Email address webshft should reply to', toolMsg: 'Project description: type of website or app, features, timeline, budget',
    },
    wa: { label: 'Message us on WhatsApp', short: 'WhatsApp', msg: 'Hi! I saw the webshft website and I’d like a website. ' },
    footer: { industries: 'Industries', audit: 'Free audit', tagline: 'Web development studio. Business websites, online stores, web apps and custom CRMs, built from scratch.', services: 'Services', reply: 'Reply within 24 hours', where: 'Romania · working with clients worldwide', company: 'Company', cui: 'Tax ID', reg: 'Trade Reg. No.', rights: 'All rights reserved.', nav: 'Navigation', contact: 'Contact', social: 'Social', offer: 'Get a price', about: 'About us', terms: 'Terms and conditions', top: '↑ Back to top' },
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

  return { NAV, SERVICES, PROJECTS, CRM, PROCESS, PLANS, FAQ, MARQUEE, OFFER, ABOUT, TERMS, T }
}
