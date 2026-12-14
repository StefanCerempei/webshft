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
  name: 'Cerempei Ștefan',
  cui: '',
  regCom: '',
  // Adresa firmei (din acte). Câmpurile goale nu apar nicăieri; țara e obligatorie pentru datele structurate.
  address: { street: '', city: '', region: '', postalCode: '', country: 'RO' },
}

// Recenziile Google (profilul Google Business). Completează linkurile din Google Business:
//   writeUrl: linkul de la „Ask for reviews” / „Cere recenzii” (ex. https://g.page/r/XXXX/review)
//   mapsUrl:  linkul profilului pe Google Maps, unde se văd toate recenziile
// Recenziile se iau automat din Google prin /api/reviews.php când în webshft-config.php e cheia Places API
// (vezi config.example.php). Până atunci (sau dacă Google nu răspunde) apar cele scrise manual în `list`.
// Fără linkuri și fără recenzii, secțiunea nu apare deloc.
export const GOOGLE_REVIEWS = {
  writeUrl: 'https://g.page/r/CWu4H1xlJQX0EBM/review',
  mapsUrl: 'https://g.page/r/CWu4H1xlJQX0EBM',
  // Rezervă manuală, copiată din Google: { author, rating (1-5), text, date: 'AAAA-LL', photo (opțional) }
  list: [],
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
