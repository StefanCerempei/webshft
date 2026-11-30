export const CONTACT = {
  email: 'cerempei.pfa@gmail.com',
  phone: '+40-775-167-663',
  phoneHref: '++40-775-167-663',
  instagram: 'https://instagram.com/webshft',
  linkedin: '#',
}

export const NAV = [
  { href: '#servicii', label: 'Servicii' },
  { href: '#proiecte', label: 'Proiecte' },
  { href: '#crm', label: 'CRM' },
  { href: '#proces', label: 'Proces' },
  { href: '#preturi', label: 'Prețuri' },
  { href: '#contact', label: 'Contact' },
]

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
    price: '2.900',
    features: ['Magazin online sau aplicație web', 'Plăți, curierat, facturare', 'Integrări API & automatizări', 'CRM / dashboard de administrare', 'Suport prioritar'],
  },
]

export const FAQ = [
  { q: 'Cât durează realizarea unui site?', a: 'Un site de prezentare durează de obicei 2–4 săptămâni, iar un magazin online sau o aplicație între 4 și 10 săptămâni, în funcție de complexitate și de cât de repede primim conținutul.' },
  { q: 'Pot să modific singur conținutul?', a: 'Da. Îți livrăm un panou de administrare simplu și o scurtă instruire, ca să poți actualiza texte, imagini și produse fără cunoștințe tehnice.' },
  { q: 'Vă ocupați și de domeniu și hosting?', a: 'Da — domeniu, hosting, email profesional și SSL. Dacă ai deja aceste servicii, lucrăm cu ce ai.' },
  { q: 'Cum se face plata?', a: 'De regulă 50% avans la început și 50% la lansare. Pentru proiectele mari putem împărți plata pe etape.' },
  { q: 'Ce se întâmplă după lansare?', a: 'Rămânem alături de tine: monitorizare, actualizări, backup-uri și îmbunătățiri continue, prin planurile de mentenanță.' },
]

export const MARQUEE = ['Site-uri de prezentare', 'Magazine online', 'Aplicații web', 'CRM', 'Landing pages', 'SEO tehnic', 'UI / UX', 'Mentenanță']
