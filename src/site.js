// Date comune ambelor limbi. Textele sunt în src/content/ro.js și src/content/en.js.
export const CONTACT = {
  email: 'cerempei.pfa@gmail.com',
  phone: '+40 775 167 663',
  phoneHref: '+40775167663',
  // WhatsApp: același număr, fără + și spații (folosit în linkul wa.me)
  whatsapp: '40775167663',
  instagram: 'https://www.instagram.com/web.shft/',
  linkedin: 'https://www.linkedin.com/in/cerempei-stefan-8562b231b/',
  github: 'https://github.com/StefanCerempei',
  // Profilurile oficiale (Instagram, LinkedIn, Facebook, Google Business, Clutch...). Apar în datele
  // structurate (sameAs), ca agenții AI și Google să lege site-ul de ele. Pune aici doar linkuri reale.
  sameAs: ['https://github.com/StefanCerempei'],
}

// Datele firmei. Completează cui și regCom când primești actele: apar automat în footer și în datele structurate.
export const LEGAL = {
  name: 'Cerempei Ștefan PFA',
  cui: '',
  regCom: '',
  // Adresa firmei (din acte). Câmpurile goale nu apar nicăieri; țara e obligatorie pentru datele structurate.
  address: { street: '', city: '', region: '', postalCode: '', country: 'RO' },
}

// Țările în care lucrăm (areaServed în datele structurate)
export const AREA_SERVED = ['RO', 'MD', 'US', 'FR']

// Prețuri de pornire pe tip de proiect („de la”, în euro, fără TVA). Le schimbi aici și se schimbă
// peste tot, în ambele limbi: calculator, secțiunea CRM, pagina Prețuri, SEO.
export const PRICE_VALUES = {
  landing: 300,
  prezentare: 490,
  business: 1290, // pachetul Business
  magazin: 1200,
  crm: 800,
  aplicatie: 1800,
}

// Mentenanța lunară, „de la”
export const MAINTENANCE_VALUE = 39

// Aceleași prețuri în dolari (pentru clienții din SUA), rotunjite. Calculatorul de preț le arată
// când vizitatorul alege USD. Le schimbi aici, separat de cele în euro.
export const PRICE_VALUES_USD = {
  landing: 350,
  prezentare: 570,
  business: 1490,
  magazin: 1390,
  crm: 930,
  aplicatie: 2090,
}
export const MAINTENANCE_VALUE_USD = 45

// Monedele din calculatorul de preț: EUR implicit pe română, USD pe engleză
export const CURRENCIES = {
  EUR: { symbol: '€', prices: PRICE_VALUES, maintenance: MAINTENANCE_VALUE },
  USD: { symbol: '$', prices: PRICE_VALUES_USD, maintenance: MAINTENANCE_VALUE_USD },
}

// 1200 -> '1.200' (ro) sau '1,200' (en)
export const formatNumber = (n, lang) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'en' ? ',' : '.')

export function prices(lang) {
  return Object.fromEntries(Object.entries(PRICE_VALUES).map(([k, v]) => [k, formatNumber(v, lang)]))
}

// Scorurile Google PageSpeed (mobil) ale site-ului, afișate sub statistici. Actualizează-le după un test nou.
export const PAGESPEED = { scores: [99, 100, 100, 100], url: 'https://pagespeed.web.dev/analysis/https-webshft-online/r1nfxsqnauvx993zyprdjj?form_factor=mobile' }

// Apelul gratuit de 20 de minute. Pune aici linkul public de programare (Calendly, Cal.com, Google Calendar
// appointment schedule...) și pe site apare butonul „Alege o oră”. Gol = nu arătăm ore inventate: vizitatorul
// cere apelul pe WhatsApp sau prin formular, iar tu îl suni.
export const BOOKING_URL = ''

// Calculatorul rapid de cost (pagina principală, Prețuri, paginile de industrie). Intervale orientative în euro,
// fără TVA: [minim, maxim, săptămâni]. Minimul pornește de la prețurile de mai sus. Le schimbi aici.
export const ESTIMATE = {
  // cursul folosit când vizitatorul alege USD (rotunjit la zeci)
  usdRate: 1.16,
  types: {
    website: { range: [PRICE_VALUES.prezentare, 1200], weeks: '2–4' },
    ecommerce: { range: [PRICE_VALUES.magazin, 2400], weeks: '4–8', includes: ['payments'] },
    webapp: { range: [PRICE_VALUES.aplicatie, 4500], weeks: '6–12', includes: ['admin'] },
    crm: { range: [PRICE_VALUES.crm, 2200], weeks: '4–8', includes: ['admin'] },
    booking: { range: [PRICE_VALUES.business, 2800], weeks: '4–8', includes: ['booking'] },
    redesign: { range: [400, 1200], weeks: '2–4' },
  },
  // funcții extra: cât adaugă la minim și la maxim
  features: {
    seo: [100, 250],
    multilingual: [100, 300],
    admin: [150, 450],
    payments: [150, 350],
    booking: [150, 450],
    api: [150, 500],
    automation: [150, 600],
  },
  // bugetele din formular, în moneda aleasă: [de la, până la]
  budgets: [[0, 500], [500, 1000], [1000, 2500], [2500, 5000], [5000, Infinity]],
}
