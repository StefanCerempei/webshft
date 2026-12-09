// Industry pages, in English: full copy. Loaded only on industry pages (and at build time by seo.js and markdown.js).
// The names and one-line summaries used in menus and grids are in industries-index.js: keep them in sync.
// Rule: no invented clients, results or numbers. `offer` = price calculator type, `project` = title from PROJECTS.
export default function industries({ P }) {
  const INDUSTRIES = [
    {
      key: 'ind-car-rental', name: 'Car rental', icon: 'car',
      title: 'Car Rental Website & Booking System | webshft',
      description: 'Car rental websites with online booking, live availability, deposits and a fleet CRM. Built from scratch by webshft for rental companies in Romania, Moldova and abroad.',
      h1: ['Car rental websites', 'that take bookings 24/7.'],
      lead: 'Let customers pick a car, see the price for their dates and book online, while your team manages the fleet, bookings and payments from one dashboard.',
      problems: [
        ['Bookings by phone and messages', 'Every request means a call or a chat to check availability and quote a price, often outside working hours.'],
        ['Double bookings', 'Availability lives in a spreadsheet or in someone’s head, so the same car can be promised twice.'],
        ['Deposits and documents chased by hand', 'Collecting the deposit, the driver’s licence and the contract takes back-and-forth before every rental.'],
        ['Hard to compete with aggregators', 'Without a fast site of your own, customers find you on platforms that take a commission.'],
      ],
      solutions: [
        ['Online booking with live availability', 'Customers choose dates and a car, see the final price and book, with no double bookings.'],
        ['Card payments and deposits', 'Stripe payments, Apple Pay and Google Pay, with deposits and refunds handled from the admin.'],
        ['Fleet and booking CRM', 'Calendar per car, booking statuses, customers, documents and revenue reports in one place.'],
        ['SEO for local searches', 'Pages for each city or pick-up point, so you show up when people search “car rental” near them.'],
      ],
      recommend: [
        { offer: 'aplicatie', title: 'Booking platform + fleet CRM', desc: 'Online bookings, payments and a dashboard for your team.' },
        { offer: 'prezentare', title: 'Business website', desc: 'A fast fleet presentation with quote requests, if you are starting smaller.' },
      ],
      project: 'RELOQ', projectNote: 'RELOQ is a moving company, not a rental, but it runs on the same building blocks: online booking, instant pricing, card payments and a CRM for vehicles, drivers and revenue.',
      faq: [
        { q: 'Can customers pay a deposit online?', a: 'Yes. We integrate Stripe for card, Apple Pay and Google Pay payments, including deposits and refunds from the admin.' },
        { q: 'Can the system block a car that is already booked?', a: 'Yes. Availability is calculated per car and per date, so a car cannot be booked twice for the same period.' },
        { q: 'How long does it take?', a: 'A booking platform with CRM usually takes 6 to 10 weeks, depending on the features. A presentation website takes 2 to 4 weeks.' },
      ],
    },
    {
      key: 'ind-construction', name: 'Construction', icon: 'build',
      title: 'Websites for Construction & Renovation Companies | webshft',
      description: 'Websites for construction and renovation companies: project galleries, budget simulators, quote requests and a CRM for leads. Multilingual, fast and SEO-ready.',
      h1: ['Websites for construction', 'companies that win projects.'],
      lead: 'Show your finished work, explain your services clearly and turn visitors into qualified quote requests, in every language your clients speak.',
      problems: [
        ['Work that isn’t shown', 'Great projects stay on a phone camera roll instead of convincing new clients.'],
        ['Vague quote requests', 'Calls start with “how much does it cost?” and no details about the size or type of work.'],
        ['Leads lost between calls', 'Requests come from the site, phone and social media, and some never get a follow-up.'],
        ['Clients in several languages', 'In mixed markets, a site in a single language loses part of the audience.'],
      ],
      solutions: [
        ['Project portfolio', 'Galleries by type of work and before/after photos that show the quality of what you build.'],
        ['Budget simulator', 'A guided form that gives an indicative budget and sends you a detailed, qualified request.'],
        ['Lead CRM', 'Every request in one list, with status, notes and reminders, so none is forgotten.'],
        ['Multilingual website', 'The same site in several languages, each with its own SEO.'],
      ],
      recommend: [
        { offer: 'prezentare', title: 'Business website + simulator', desc: 'Services, portfolio and a budget simulator that qualifies requests.' },
        { offer: 'crm', title: 'CRM for leads and projects', desc: 'Requests, quotes and site visits tracked in one place.' },
      ],
      project: 'AME Renovation', projectNote: 'A turnkey renovation company in France: website in 4 languages with a renovation budget simulator.',
      faq: [
        { q: 'Can I add new projects to the portfolio myself?', a: 'Yes. You get a simple admin panel for adding projects, photos and texts without technical knowledge.' },
        { q: 'How does the budget simulator work?', a: 'The visitor answers a few questions (type of work, surface, finishes) and sees an indicative budget. You receive the answers as a detailed request.' },
        { q: 'Can the website be in several languages?', a: 'Yes. We have delivered a construction website in 4 languages (FR, EN, RO, RU), each with its own SEO.' },
      ],
    },
    {
      key: 'ind-furniture', name: 'Furniture manufacturers', icon: 'sofa',
      title: 'Websites & Online Stores for Furniture Manufacturers | webshft',
      description: 'Websites and online stores for furniture manufacturers: product catalog with filters, custom order requests, online payments and a CRM for orders and production.',
      h1: ['Websites for furniture makers', 'that sell made-to-order.'],
      lead: 'A catalog that shows your products at their best, custom order requests with dimensions and finishes, and an order CRM your workshop can actually use.',
      problems: [
        ['Catalog in PDFs and social posts', 'Customers can’t easily browse models, finishes and prices.'],
        ['Custom orders with missing details', 'Dimensions, materials and colours arrive in pieces, over several messages.'],
        ['Order tracking on paper', 'Status, deposits and delivery dates are hard to follow once production starts.'],
        ['Little visibility on Google', 'Customers searching for furniture in your city find big retailers first.'],
      ],
      solutions: [
        ['Catalog with filters', 'Products by room, material, size and price, with photos that load fast.'],
        ['Custom order form', 'Dimensions, finishes and photos sent in one structured request.'],
        ['Order and production CRM', 'Every order with its status, deposit, production stage and delivery date.'],
        ['Online store when ready', 'Card payments, delivery and invoices for products sold as-is.'],
      ],
      recommend: [
        { offer: 'magazin', title: 'Online store', desc: 'Catalog, cart, payments, delivery and invoicing.' },
        { offer: 'crm', title: 'Order and production CRM', desc: 'Custom orders followed from deposit to delivery.' },
      ],
      project: 'Top Climat', projectNote: 'An air-conditioning store, built with the same pieces a furniture maker needs: a catalog with product filters, installation services and a CRM for orders and customers.',
      faq: [
        { q: 'Can customers order furniture to measure?', a: 'Yes. We build a custom order form with dimensions, materials, finishes and photo uploads, and every request lands in your CRM.' },
        { q: 'Can I import my existing product list?', a: 'Yes, from Excel/CSV or from an existing system (ERP), so you don’t have to add hundreds of products by hand.' },
        { q: 'How much does an online store cost?', a: `An online store starts from €${P.magazin}, excluding VAT. The final price depends on the number of products, payments and integrations.` },
      ],
    },
    {
      key: 'ind-restaurants', name: 'Restaurants & hospitality', icon: 'food',
      title: 'Restaurant & Hospitality Websites with Reservations | webshft',
      description: 'Websites for restaurants, cafés and guesthouses: mobile-first menus, table or room reservations, events and Google visibility. Fast, multilingual and easy to update.',
      h1: ['Restaurant websites', 'that fill tables.'],
      lead: 'A fast, mobile-first site with your menu, reservations and events, easy to update yourself and easy to find on Google and Maps.',
      problems: [
        ['Menu as a PDF or photo', 'Hard to read on a phone and invisible to Google.'],
        ['Reservations only by phone', 'Calls at rush hour, missed calls, and no-shows without confirmation.'],
        ['Outdated information', 'Opening hours, prices and events change, but the website doesn’t.'],
        ['Tourists can’t read it', 'A single-language site misses visitors from abroad.'],
      ],
      solutions: [
        ['Mobile-first menu', 'Categories, allergens and prices, updated by you from the admin in minutes.'],
        ['Online reservations', 'Table or room requests with date, time and number of guests, plus an email confirmation.'],
        ['Events and offers', 'A page for events, menus of the day and special offers.'],
        ['Local SEO and Google Business', 'Structured data and a connected Google Business profile for searches near you.'],
      ],
      recommend: [
        { offer: 'prezentare', title: 'Business website + reservations', desc: 'Menu, gallery, events and an online reservation form.' },
        { offer: 'aplicatie', title: 'Booking platform + CRM', desc: 'For guesthouses and venues that manage rooms, events and payments.' },
      ],
      project: 'Acupuncturist', projectNote: 'A medical practice, not a restaurant, but it uses the same reservation flow: services presented clearly, reviews and online booking.',
      faq: [
        { q: 'Can I change the menu myself?', a: 'Yes. Dishes, prices and categories are edited from a simple admin panel, with no technical knowledge.' },
        { q: 'Do you integrate delivery platforms?', a: 'We can link to the platforms you already use, or build ordering into your own site, depending on what makes sense for you.' },
        { q: 'Can the site be in several languages?', a: 'Yes, for example in Romanian, English and Russian, each language with its own SEO.' },
      ],
    },
    {
      key: 'ind-beauty', name: 'Beauty salons', icon: 'beauty',
      title: 'Beauty Salon Websites with Online Booking | webshft',
      description: 'Websites for beauty salons, barbershops and spas: services and prices, online booking per specialist, reminders and a client CRM. Built from scratch by webshft.',
      h1: ['Beauty salon websites', 'with online booking.'],
      lead: 'Clients see your services, prices and work, then book with the specialist they want, at any hour, without calling.',
      problems: [
        ['Bookings in DMs', 'Appointments arrive on Instagram, WhatsApp and phone, and someone has to answer all of them.'],
        ['No-shows', 'Without a confirmation or reminder, empty slots cost money.'],
        ['Prices and services unclear', 'Clients ask the same questions before every booking.'],
        ['Client history on paper', 'Treatments, preferences and visits aren’t kept in one place.'],
      ],
      solutions: [
        ['Online booking per specialist', 'Service, specialist, date and time chosen in a few taps on the phone.'],
        ['Email or SMS reminders', 'Automatic confirmation and reminder before every appointment.'],
        ['Services, prices and gallery', 'A clear price list and photos of your work that answer questions upfront.'],
        ['Client CRM', 'Every client’s visits, treatments and notes, visible to your team.'],
      ],
      recommend: [
        { offer: 'prezentare', title: 'Business website + booking', desc: 'Services, prices, gallery and online booking.' },
        { offer: 'crm', title: 'Client and appointment CRM', desc: 'Calendar per specialist, client history and reminders.' },
      ],
      project: 'Acupuncturist', projectNote: 'A health and wellness practice with services, media features, patient reviews and online booking: the same structure a salon needs.',
      faq: [
        { q: 'Can clients choose the specialist?', a: 'Yes. Each specialist can have their own services and working hours, and clients book directly with them.' },
        { q: 'Can I use my existing booking app?', a: 'Yes. If you already use a booking tool, we can integrate it into the site instead of replacing it.' },
        { q: 'How long does it take?', a: 'A salon website with online booking usually takes 3 to 5 weeks, depending on the content and the booking setup.' },
      ],
    },
    {
      key: 'ind-real-estate', name: 'Real estate', icon: 'home',
      title: 'Real Estate Websites with Listings & Lead CRM | webshft',
      description: 'Real estate agency websites with property listings, advanced filters, viewing requests and a CRM for leads and properties. Multilingual and SEO-ready.',
      h1: ['Real estate websites', 'that turn views into viewings.'],
      lead: 'Property listings with fast filters, viewing requests that go straight to the right agent, and a CRM that follows every lead until the deal is closed.',
      problems: [
        ['Listings only on portals', 'You pay to be visible and compete with every other agency on the same page.'],
        ['Slow, hard-to-filter listings', 'Visitors leave before they find the property that fits.'],
        ['Leads lost between agents', 'Requests come from many sources and some are never followed up.'],
        ['Updating listings twice', 'The same property is updated on the site and on portals by hand.'],
      ],
      solutions: [
        ['Listings with filters', 'Search by area, price, rooms and type, with fast-loading photo galleries.'],
        ['Viewing requests', 'One click from the listing, routed to the agent responsible for it.'],
        ['Lead and property CRM', 'Every lead with its source, status, notes and follow-up date.'],
        ['Imports and integrations', 'Listings imported from a file or a feed, so you don’t enter them twice.'],
      ],
      recommend: [
        { offer: 'aplicatie', title: 'Listings platform + CRM', desc: 'Properties, filters, viewing requests and agent dashboards.' },
        { offer: 'prezentare', title: 'Agency website', desc: 'Presentation, featured properties and contact, if you start smaller.' },
      ],
      project: 'Top Climat', projectNote: 'An online store, not an agency, but built on the same foundations: a filterable catalog and a CRM that tracks every request until it becomes an order.',
      faq: [
        { q: 'Can agents add properties themselves?', a: 'Yes. Each agent gets an account with permissions to add and edit their own listings.' },
        { q: 'Can we import listings from a portal or a file?', a: 'Yes, where the portal offers an export or a feed. We also import from Excel/CSV.' },
        { q: 'Can the site be multilingual?', a: 'Yes. Listings and pages can be in several languages, useful for foreign buyers and tenants.' },
      ],
    },
    {
      key: 'ind-clinics', name: 'Medical clinics', icon: 'health',
      title: 'Medical Clinic Websites with Online Appointments | webshft',
      description: 'Websites for medical and dental clinics: services, doctors, online appointment requests, reviews and local SEO. Fast, accessible and built with patient privacy in mind.',
      h1: ['Medical clinic websites', 'patients can trust.'],
      lead: 'Present your services and doctors clearly, let patients request an appointment online and keep the site fast, accessible and easy to find on Google.',
      problems: [
        ['Phone lines always busy', 'Patients who can’t get through book somewhere else.'],
        ['Services explained poorly', 'Patients don’t know which specialist or treatment they need.'],
        ['Little trust online', 'An outdated site doesn’t reflect the quality of the clinic.'],
        ['Hard to find nearby', 'Local searches show other clinics first.'],
      ],
      solutions: [
        ['Online appointment requests', 'By service and doctor, with confirmation by email or phone.'],
        ['Services and doctor profiles', 'Clear pages per treatment and per specialist, written for patients.'],
        ['Accessibility and speed', 'Readable on any phone, accessible (WCAG) and fast to load.'],
        ['Local SEO', 'Structured data for the clinic and doctors, and a connected Google Business profile.'],
      ],
      recommend: [
        { offer: 'prezentare', title: 'Clinic website + appointments', desc: 'Services, doctors, reviews and online appointment requests.' },
        { offer: 'crm', title: 'Patient request CRM', desc: 'Appointment requests and follow-ups in one place, with roles for staff.' },
      ],
      project: 'Acupuncturist', projectNote: 'A medical practice in Moldova: services, media features, patient reviews and online booking.',
      faq: [
        { q: 'Is patient data stored securely?', a: 'Requests are sent over HTTPS and stored in a protected database with restricted access. We collect only what is needed to schedule the appointment.' },
        { q: 'Can patients book with a specific doctor?', a: 'Yes. Each doctor can have their own page, services and availability.' },
        { q: 'Can you connect the site to our clinic software?', a: 'Often, yes, if the software has an API. We check this in the first call.' },
      ],
    },
  ]

  return INDUSTRIES
}
