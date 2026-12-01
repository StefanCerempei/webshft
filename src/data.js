export const CONTACT = {
  email: 'cerempei.pfa@gmail.com',
  phone: '+40 775 167 663',
  phoneHref: '+40775167663',
  instagram: 'https://instagram.com/webshft',
  linkedin: '#',
  // Profilurile oficiale (Instagram, LinkedIn, Facebook, Google Business, Clutch...). Apar în datele
  // structurate (sameAs), ca agenții AI și Google să lege site-ul de ele. Pune aici doar linkuri reale.
  sameAs: [],
}

// Fiecare element din meniu este o pagină separată (vezi `src/pages.jsx` și folderele cu index.html)
export const NAV = [
  { href: '/servicii/', label: 'Servicii' },
  { href: '/proiecte/', label: 'Proiecte' },
  { href: '/crm/', label: 'CRM' },
  { href: '/proces/', label: 'Proces' },
  { href: '/preturi/', label: 'Prețuri' },
  { href: '/contact/', label: 'Contact' },
]
export const OFFER_HREF = '/oferta/'
export const TERMS_HREF = '/termeni/'
export const ABOUT_HREF = '/despre/'

export const SERVICES = [
  {
    title: 'Site-uri de prezentare',
    desc: 'Rapide, elegante și ușor de administrat. Explică clar ce faci și transformă vizitatorii în clienți.',
    tags: ['Design custom', 'CMS', 'Multilingv'],
    color: '#c6ff3d',
  },
  {
    title: 'Magazine online',
    desc: 'E-commerce performant cu plăți online, curierat și facturare. Gata să vândă din prima zi.',
    tags: ['WooCommerce', 'Shopify', 'Headless'],
    color: '#7b5cff',
  },
  {
    title: 'Aplicații web & CRM',
    desc: 'Platforme, CRM-uri și dashboard-uri custom care îți gestionează clienții și comenzile și îți economisesc ore în fiecare săptămână.',
    tags: ['CRM custom', 'React', 'Node.js'],
    color: '#ff5c39',
  },
  {
    title: 'Landing pages',
    desc: 'Pagini de campanie optimizate pentru conversie, ca fiecare leu din reclame să conteze.',
    tags: ['CRO', 'A/B testing', 'Analytics'],
    color: '#3dd9ff',
  },
  {
    title: 'SEO & performanță',
    desc: 'Audit tehnic, viteză și Core Web Vitals, ca să apari acolo unde te caută clienții.',
    tags: ['Core Web Vitals', 'Schema', 'Audit'],
    color: '#ffd23d',
  },
  {
    title: 'Mentenanță & hosting',
    desc: 'Actualizări, backup-uri, securitate și suport rapid. Tu te ocupi de business, noi de site.',
    tags: ['Backup zilnic', 'SSL', 'Suport'],
    color: '#ff3d9a',
  },
]

// Proiecte reale. Capturile sunt în `public/proiecte/` (1200×900)
export const PROJECTS = [
  { title: 'RELOQ', desc: 'Platformă de rezervare a mutărilor, cu rută pe hartă și preț calculat instant, plus CRM propriu pentru gestionarea comenzilor și a clienților.', url: 'https://app.reloqmove.com/', image: '/proiecte/reloq.webp', type: 'Aplicație web + CRM', place: 'SUA' },
  { title: 'Boston Movers', desc: 'Site de mutări locale construit ca resursă utilă: ghiduri de permise, sfaturi pe cartiere și cereri de ofertă.', url: 'https://callbostonmovers.com/', image: '/proiecte/boston-movers.webp', type: 'Prezentare + SEO', place: 'SUA' },
  { title: 'AME Renovation', desc: 'Site pentru renovări interioare la cheie, în 4 limbi (FR / EN / RO / RU), cu simulator de buget.', url: 'https://ame-renovation.com/en', image: '/proiecte/ame-renovation.webp', type: 'Prezentare multilingv', place: 'Franța' },
  { title: 'Acupuncturist', desc: 'Site pentru cabinet de acupunctură: servicii, apariții media, recenzii pacienți și programare online.', url: 'https://acupuncturist.md/', image: '/proiecte/acupuncturist.webp', type: 'Clinică + programări', place: 'Moldova' },
  { title: 'Top Climat', desc: 'Magazin de aparate de aer condiționat, cu filtrare a produselor, instalare și service, plus CRM pentru gestionarea comenzilor și a clienților.', url: 'https://topclimat.md/', image: '/proiecte/topclimat.webp', type: 'Magazin online + CRM', place: 'Moldova' },
]

// Secțiunea CRM. Capturile stau în `public/crm/` (date personale ascunse)
export const CRM = {
  showcase: {
    name: 'RELOQ Dispatch',
    url: 'https://app.reloqmove.com/',
    shots: [
      { label: 'Venituri', src: '/crm/venituri.webp', alt: 'CRM RELOQ: raport de venituri pe zile, pe vehicul și pe șofer' },
      { label: 'Comandă nouă', src: '/crm/comanda-noua.webp', alt: 'CRM RELOQ: formular de comandă nouă preluată telefonic' },
    ],
  },
  features: [
    { title: 'Clienți și comenzi într-un loc', desc: 'Istoricul complet al fiecărui client, comenzi, statusuri și note, fără Excel-uri împrăștiate.' },
    { title: 'Făcut pe procesul tău', desc: 'Etapele, câmpurile și rolurile sunt cele din afacerea ta, nu ale unui program generic.' },
    { title: 'Conectat la site', desc: 'Cererile și comenzile de pe site intră direct în CRM, fără copiat manual.' },
    { title: 'Echipă și permisiuni', desc: 'Fiecare om vede ce îi trebuie: vânzări, operațional sau administrare.' },
    { title: 'Rapoarte clare', desc: 'Vezi dintr-o privire comenzile, încasările și ce trebuie făcut azi.' },
    { title: 'Al tău, fără abonament per utilizator', desc: 'Codul și datele îți aparțin. Adaugi oameni în echipă fără costuri lunare per cont.' },
  ],
  clients: [
    { name: 'RELOQ', url: 'https://app.reloqmove.com/' },
    { name: 'Top Climat', url: 'https://topclimat.md/' },
  ],
}

export const PROCESS = [
  { title: 'Descoperire', desc: 'Discutăm obiectivele, publicul și concurența. Primești o propunere clară, cu termen și buget.' },
  { title: 'Design', desc: 'Creăm structura și identitatea vizuală. Iterăm împreună până când arată exact cum trebuie.' },
  { title: 'Dezvoltare', desc: 'Cod curat, rapid și sigur. Vezi progresul live pe un link de test, la fiecare pas.' },
  { title: 'Lansare & creștere', desc: 'Punem site-ul online, configurăm analytics și rămânem alături pentru optimizare.' },
]

// Prețuri de pornire pe tip de proiect („de la”, în euro, fără TVA). Le schimbi aici și se schimbă
// peste tot: calculator, secțiunea CRM, pagina Prețuri.
export const PRICES = {
  landing: '300',
  prezentare: '490',
  magazin: '1.200',
  crm: '800',
  aplicatie: '1.800',
}

export const PLANS = [
  {
    name: 'Start',
    for: 'Freelanceri și afaceri mici',
    price: '490',
    features: ['One-page sau până la 4 pagini', 'Design responsive custom', 'Formular de contact', 'SEO de bază & Analytics', 'Livrare în ~2 săptămâni'],
  },
  {
    name: 'Business',
    for: 'Firme care vor să crească',
    price: '1.290',
    hot: true,
    features: ['Până la 10 pagini + blog', 'CMS ușor de administrat', 'Multilingv (RO / EN)', 'SEO tehnic & optimizare viteză', '3 luni mentenanță incluse'],
  },
  {
    name: 'Pro',
    for: 'E-commerce și aplicații custom',
    price: PRICES.magazin, // = prețul de pornire pentru magazin online
    features: ['Magazin online sau aplicație web', 'Plăți, curierat, facturare', 'Integrări API & automatizări', 'CRM / dashboard de administrare', 'Suport prioritar'],
  },
]

// Mentenanța lunară, „de la”, folosită în Prețuri și în /oferta
export const MAINTENANCE_FROM = '39'

export const FAQ = [
  { q: 'Cât durează realizarea unui site?', a: 'Un site de prezentare durează de obicei 2–4 săptămâni, iar un magazin online sau o aplicație între 4 și 10 săptămâni, în funcție de complexitate și de cât de repede primim conținutul.' },
  { q: 'Pot să modific singur conținutul?', a: 'Da. Îți livrăm un panou de administrare simplu și o scurtă instruire, ca să poți actualiza texte, imagini și produse fără cunoștințe tehnice.' },
  { q: 'Vă ocupați și de domeniu și hosting?', a: 'Da — domeniu, hosting, email profesional și SSL. Dacă ai deja aceste servicii, lucrăm cu ce ai.' },
  { q: 'Cum se face plata?', a: 'De regulă 50% avans la început și 50% la lansare. Pentru proiectele mari putem împărți plata pe etape.' },
  { q: 'Prețul din calculator este cel final?', a: 'Este prețul de pornire al pachetului potrivit pentru ce ai ales. După o discuție scurtă îți trimitem oferta finală, cu termen și buget clare, gratuit și fără obligații.' },
  { q: 'Ce se întâmplă după lansare?', a: 'Rămânem alături de tine: monitorizare, actualizări, backup-uri și îmbunătățiri continue, prin planurile de mentenanță.' },
]

export const MARQUEE = ['Site-uri de prezentare', 'Magazine online', 'Aplicații web', 'CRM', 'Landing pages', 'SEO tehnic', 'UI / UX', 'Mentenanță']

// Pagina /oferta: configuratorul de proiect.
// `price` = prețul de pornire al tipului. La site de prezentare, o dimensiune sau o funcție marcată
// cu `up: true` trece estimarea la pachetul Business (prețul lui vine din PLANS).
export const OFFER = {
  types: [
    { id: 'landing', title: 'Landing page', desc: 'O singură pagină pentru o campanie sau un serviciu, gândită să aducă cereri.', price: PRICES.landing },
    { id: 'prezentare', title: 'Site de prezentare', desc: 'Site complet pentru firma ta: servicii, proiecte, contact. Rapid și gata de Google.', price: PRICES.prezentare, upgrade: 'Business' },
    { id: 'magazin', title: 'Magazin online', desc: 'Catalog, coș, plăți cu cardul, curierat și facturare.', price: PRICES.magazin },
    { id: 'crm', title: 'CRM', desc: 'CRM la comandă pentru clienți, comenzi și echipă. Se poate lega de site-ul pe care îl ai deja.', price: PRICES.crm, example: 'Top Climat' },
    { id: 'aplicatie', title: 'Aplicație web + CRM', desc: 'Platformă completă: site sau aplicație pentru clienți, plus CRM pentru echipa ta.', price: PRICES.aplicatie, example: 'RELOQ' },
  ],
  // Dimensiunea, diferită pe tip de proiect
  sizes: {
    landing: { q: 'Câte secțiuni?', options: [{ label: 'Pagină scurtă', hint: 'până la 5 secțiuni' }, { label: 'Pagină lungă', hint: '6 secțiuni sau mai mult' }] },
    prezentare: { q: 'Câte pagini?', options: [{ label: 'Până la 4 pagini', hint: 'one-page sau site mic' }, { label: '5–10 pagini', hint: 'firmă cu mai multe servicii', up: true }, { label: 'Peste 10 pagini', hint: 'site mare, cu blog', up: true }] },
    magazin: { q: 'Câte produse?', options: [{ label: 'Sub 50', hint: 'catalog mic' }, { label: '50–500', hint: 'catalog mediu' }, { label: 'Peste 500', hint: 'import din fișier / ERP' }] },
    crm: { q: 'Câți oameni îl vor folosi?', options: [{ label: 'Doar eu', hint: '1–2 utilizatori' }, { label: 'O echipă mică', hint: '3–10 utilizatori' }, { label: 'Echipă mare', hint: 'peste 10, cu roluri' }] },
    aplicatie: { q: 'Câți oameni o vor folosi?', options: [{ label: 'Doar eu', hint: '1–2 utilizatori' }, { label: 'O echipă mică', hint: '3–10 utilizatori' }, { label: 'Echipă mare', hint: 'peste 10, cu roluri' }] },
  },
  // Funcții extra, pe tip de proiect
  extras: {
    landing: [
      { label: 'Formular de cerere ofertă' },
      { label: 'Buton WhatsApp / apel rapid' },
      { label: 'Integrare Google Ads / Meta Pixel' },
      { label: 'Variantă A/B pentru test' },
      { label: 'Limbă suplimentară' },
    ],
    prezentare: [
      { label: 'Limbă suplimentară', up: true },
      { label: 'Blog / articole', up: true },
      { label: 'Panou de administrare (CMS)', up: true },
      { label: 'Programări online' },
      { label: 'Formular de cerere ofertă' },
      { label: 'Buton WhatsApp / apel rapid' },
      { label: 'Profil Google Business' },
      { label: 'Animații & design premium' },
    ],
    magazin: [
      { label: 'Plăți cu cardul' },
      { label: 'Integrare curierat' },
      { label: 'Facturare automată' },
      { label: 'Limbă / monedă suplimentară' },
      { label: 'Filtre avansate de produse' },
      { label: 'CRM pentru comenzi și clienți' },
      { label: 'Import produse din fișier / ERP' },
    ],
    crm: [
      { label: 'Clienți și comenzi' },
      { label: 'Programări / calendar' },
      { label: 'Roluri și permisiuni' },
      { label: 'Rapoarte și încasări' },
      { label: 'Legat de site-ul existent' },
      { label: 'Notificări email / SMS' },
      { label: 'Import din Excel' },
    ],
    aplicatie: [
      { label: 'Clienți și comenzi' },
      { label: 'Programări / calendar' },
      { label: 'Roluri și permisiuni' },
      { label: 'Rapoarte și încasări' },
      { label: 'Conectat la site (cererile intră direct)' },
      { label: 'Notificări email / SMS' },
      { label: 'Hartă și rute' },
      { label: 'Aplicație pe telefon (PWA)' },
    ],
  },
  content: ['Am logo și identitate vizuală', 'Am textele pregătite', 'Am poze cu produsele / echipa'],
  maintenance: [
    { label: 'Fără', hint: 'Doar lansarea; găzduirea o ai deja sau o plătești separat.' },
    { label: 'Cu mentenanță', hint: 'Găzduire, backup, actualizări și mici modificări lunare.', monthly: true },
  ],
}

// Pagina /despre/. Doar fapte care apar deja pe site.
export const ABOUT = {
  lead: 'webshft este un studio de web development. Facem site-uri de prezentare, magazine online, aplicații web și CRM-uri la comandă, rapide și gândite să aducă clienți.',
  paragraphs: [
    'Scriem codul de la zero, fără șabloane, și construim fiecare proiect pe procesul afacerii tale: ce vinzi, cum vin cererile și cine se ocupă de ele.',
    'Am livrat proiecte pentru clienți din Moldova, Franța și SUA, de la site-uri de prezentare multilingve la platforme de rezervări cu CRM propriu.',
    'Răspundem la orice cerere în maximum 24 de ore, cu o propunere și o estimare gratuită.',
  ],
}

// Pagina /termeni/. Text simplu, fără clauze juridice inventate: descrie cum funcționează site-ul.
// Condițiile unui proiect anume sunt în oferta și contractul lui.
export const TERMS = {
  updated: '1 decembrie 2026',
  sections: [
    { title: 'Despre site', text: ['Site-ul webshft.online prezintă serviciile studioului webshft: site-uri de prezentare, magazine online, aplicații web și CRM la comandă. Folosind site-ul, ești de acord cu termenii de mai jos.'] },
    { title: 'Prețuri și oferte', list: [
      'Prețurile afișate sunt prețuri de pornire („de la”), în euro, fără TVA.',
      'Calculatorul de preț de pe pagina /oferta/ oferă o estimare orientativă, nu o ofertă fermă.',
      'Prețul final, termenul de livrare și modul de plată se stabilesc în oferta scrisă pe care o primești după o discuție, iar pentru proiectele acceptate, în contract.',
      `Mentenanța lunară pornește de la €${MAINTENANCE_FROM} și este opțională.`,
    ] },
    { title: 'Datele pe care ni le trimiți', text: [
      'Formularul de contact nu salvează date pe site: deschide aplicația ta de email cu mesajul completat, iar tu decizi dacă îl trimiți. Datele din mesajele primite (nume, email, detaliile proiectului) le folosim doar ca să îți răspundem și să pregătim oferta.',
      'Site-ul încarcă fonturi de la Google Fonts, deci browserul tău se conectează la serverele Google când deschizi pagina.',
    ] },
    { title: 'Proiecte din portofoliu', text: ['Proiectele prezentate sunt realizate de webshft pentru clienții lor. Numele, siglele și capturile aparțin clienților respectivi și sunt afișate ca exemple de lucru. Linkurile duc la site-uri externe, pentru conținutul cărora nu răspundem.'] },
    { title: 'Conținutul site-ului', text: ['Textele, designul și codul acestui site aparțin webshft. Le poți cita sau trimite mai departe cu link către sursă, dar nu le poți copia integral în alt site.'] },
    { title: 'Contact', text: [`Pentru orice întrebare despre acești termeni, scrie-ne la ${CONTACT.email} sau folosește pagina /contact/.`] },
  ],
}
