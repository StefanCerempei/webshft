// Tot textul site-ului în română. Varianta în engleză e în en.js, cu aceeași structură:
// când schimbi ceva aici, schimbă și acolo.
// P = prețurile formatate ('1.200'), M = mentenanța „de la”, href('oferta') = adresa paginii în română.
export default function ro({ P, M, CONTACT, href }) {
  const NAV = [
    { href: href('servicii'), label: 'Servicii' },
    { href: href('proiecte'), label: 'Proiecte' },
    { href: href('crm'), label: 'CRM' },
    { href: href('proces'), label: 'Proces' },
    { href: href('preturi'), label: 'Prețuri' },
    { href: href('playground'), label: 'Playground' },
    { href: href('contact'), label: 'Contact' },
  ]

  const SERVICES = [
    { title: 'Site-uri de prezentare', desc: 'Rapide, elegante și ușor de administrat. Explică clar ce faci și transformă vizitatorii în clienți.', tags: ['Design custom', 'CMS', 'Multilingv'], color: '#c6ff3d' },
    { title: 'Magazine online', desc: 'E-commerce performant cu plăți online integrate prin Stripe (card, Apple Pay, Google Pay) sau PayPal, curierat și facturare. Gata să vândă din prima zi.', tags: ['Plăți Stripe', 'WooCommerce', 'Shopify'], color: '#7b5cff' },
    { title: 'Aplicații web & CRM', desc: 'Platforme, CRM-uri și dashboard-uri custom care îți gestionează clienții și comenzile și îți economisesc ore în fiecare săptămână. Cu plăți online, facturi și emailuri automate.', tags: ['CRM custom', 'React', 'Node.js'], color: '#ff5c39' },
    { title: 'Landing pages', desc: 'Pagini de campanie optimizate pentru conversie, ca fiecare leu din reclame să conteze.', tags: ['CRO', 'A/B testing', 'Analytics'], color: '#3dd9ff' },
    { title: 'SEO & performanță', desc: 'Audit tehnic, viteză și Core Web Vitals, ca să apari acolo unde te caută clienții.', tags: ['Core Web Vitals', 'Schema', 'Audit'], color: '#ffd23d' },
    { title: 'Mentenanță & hosting', desc: 'Actualizări, backup-uri, securitate și suport rapid. Tu te ocupi de business, noi de site.', tags: ['Backup zilnic', 'SSL', 'Suport'], color: '#ff3d9a' },
  ]

  // Proiecte reale. Capturile sunt în `public/proiecte/` (1200×900)
  const PROJECTS = [
    { title: 'RELOQ', desc: 'Platformă de rezervare a mutărilor, cu rută pe hartă și preț calculat instant, plus CRM propriu pentru gestionarea comenzilor și a clienților.', url: 'https://app.reloqmove.com/', image: '/proiecte/reloq.webp', tech: ['React', 'Node.js', 'Stripe', 'MySQL'], speed: { scores: [100, 100, 100, 100], url: 'https://pagespeed.web.dev/analysis/https-app-reloqmove-com/fxmcg0uu2hilgdlfc7hgty?form_factor=mobile' }, type: 'Aplicație web + CRM', place: 'SUA' },
    { title: 'Boston Movers', desc: 'Site de mutări locale construit ca resursă utilă: ghiduri de permise, sfaturi pe cartiere și cereri de ofertă.', url: 'https://callbostonmovers.com/', image: '/proiecte/boston-movers.webp', speed: { scores: [98, 98, 100, 100], url: 'https://pagespeed.web.dev/analysis/https-callbostonmovers-com/gtfu6jkbape4w8ahe6tate?form_factor=mobile' }, type: 'Prezentare + SEO', place: 'SUA' },
    { title: 'AME Renovation', desc: 'Site pentru renovări interioare la cheie, în 4 limbi (FR / EN / RO / RU), cu simulator de buget.', url: 'https://ame-renovation.com/en', image: '/proiecte/ame-renovation.webp', highlights: [['4 limbi', 'FR · EN · RO · RU'], ['97/100', 'viteză pe mobil, Google PageSpeed'], ['Simulator', 'de buget pentru renovare']], type: 'Prezentare multilingv', place: 'Franța' },
    { title: 'Acupuncturist', desc: 'Site pentru cabinet de acupunctură: servicii, apariții media, recenzii pacienți și programare online.', url: 'https://acupuncturist.md/', image: '/proiecte/acupuncturist.webp', type: 'Clinică + programări', place: 'Moldova' },
    { title: 'Top Climat', desc: 'Magazin de aparate de aer condiționat, cu filtrare a produselor, instalare și service, plus CRM pentru gestionarea comenzilor și a clienților.', url: 'https://topclimat.md/', image: '/proiecte/topclimat.webp', type: 'Magazin online + CRM', place: 'Moldova' },
    { title: 'Stigmat', desc: 'Site pentru volumul de poezii „Stigmat” al autoarei Lungu Adelina: prezentarea cărții și comandă online, într-un design delicat, pe măsura poeziei.', url: 'https://stigmat.shop/', image: '/proiecte/stigmat.webp', type: 'Site de carte + comenzi', place: 'Moldova' },
  ]

  // Secțiunea CRM. Capturile stau în `public/crm/` (date personale ascunse)
  const CRM = {
    showcase: {
      name: 'RELOQ Dispatch',
      url: 'https://app.reloqmove.com/',
      shots: [
        { label: 'Venituri', src: '/crm/venituri.webp', alt: 'CRM RELOQ: raport de venituri pe zile, pe vehicul și pe șofer' },
        { label: 'Comandă nouă', src: '/crm/comanda-noua.webp', alt: 'CRM RELOQ: formular de comandă nouă preluată telefonic' },
      ],
      about: 'RELOQ este o firmă de mutări din SUA. Am construit toată platforma: clienții rezervă mutarea online, văd ruta pe hartă și primesc prețul instant, iar fiecare rezervare ajunge direct în RELOQ Dispatch, CRM-ul pe care echipa îl folosește zilnic pentru comenzi, program, șoferi și plăți.',
      facts: [['Client', 'RELOQ, firmă de mutări'], ['Piață', 'SUA'], ['Ce am făcut', 'Site de rezervări + CRM'], ['Status', 'Live, folosit zilnic'], ['Google PageSpeed · mobil', '100 · 100 · 100 · 100', 'https://pagespeed.web.dev/analysis/https-app-reloqmove-com/fxmcg0uu2hilgdlfc7hgty?form_factor=mobile']],
      modules: ['Prezentare generală', 'Comandă nouă', 'Sarcini', 'Program', 'Comenzi', 'Șoferi', 'Venituri', 'Prețuri', 'Reduceri', 'Clienți', 'Lead-uri', 'Echipă'],
      results: ['Comenzile din telefon și de pe site într-un singur loc', 'Venituri pe zi, pe vehicul și pe șofer', 'Prețuri și reduceri setate din admin, fără programator', 'Lead-urile urmărite până devin comenzi'],
      stack: [
        ['Frontend', ['React 18', 'Vite', 'React Router', 'Code splitting', 'Leaflet + OpenStreetMap', 'Mobile-first', 'WCAG AA']],
        ['Backend', ['Node.js', 'Express 5', 'MySQL / MariaDB', 'JWT în cookie-uri securizate', 'bcrypt', 'Zod', 'Helmet + CSP', 'Rate limiting']],
        ['Plăți', ['Stripe', 'Apple Pay', 'Google Pay', 'Rambursări', 'Linkuri de plată', 'PayPal']],
        ['Hărți și rute', ['US Census Geocoder', 'Photon (OSM)', 'OSRM: distanță și durată']],
        ['Automatizări', ['Facturi și chitanțe PDF (PDFKit)', 'Emailuri automate (Nodemailer)', 'Cereri de review Trustpilot și Google']],
        ['SEO și marketing', ['Randare pe server', 'JSON-LD schema.org', 'Sitemap', 'Google Ads + conversii', 'Global Privacy Control']],
        ['Panouri', ['Contul clientului', 'Admin / dispecer', 'Aplicație pentru șoferi: joburi, poze, semnătură']],
        ['Hosting', ['Hostinger (Node.js)', 'GitHub']],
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

  const PROCESS = [
    { title: 'Descoperire', desc: 'Discutăm obiectivele, publicul și concurența. Primești o propunere clară, cu termen și buget.' },
    { title: 'Design', desc: 'Creăm structura și identitatea vizuală. Iterăm împreună până când arată exact cum trebuie.' },
    { title: 'Dezvoltare', desc: 'Cod curat, rapid și sigur. Vezi progresul live pe un link de test, la fiecare pas.' },
    { title: 'Lansare & creștere', desc: 'Punem site-ul online, configurăm analytics și rămânem alături pentru optimizare.' },
  ]

  const PLANS = [
    { name: 'Start', for: 'Freelanceri și afaceri mici', price: P.prezentare, features: ['One-page sau până la 4 pagini', 'Design responsive custom', 'Formular de contact', 'SEO de bază & Analytics', 'Livrare în ~2 săptămâni'] },
    { name: 'Business', for: 'Firme care vor să crească', price: P.business, hot: true, features: ['Până la 10 pagini + blog', 'CMS ușor de administrat', 'Multilingv (RO / EN)', 'SEO tehnic & optimizare viteză', '3 luni mentenanță incluse'] },
    { name: 'Pro', for: 'E-commerce și aplicații custom', price: P.magazin, features: ['Magazin online sau aplicație web', 'Plăți, curierat, facturare', 'Integrări API & automatizări', 'CRM / dashboard de administrare', 'Suport prioritar'] },
  ]

  const FAQ = [
    { q: 'Cât durează realizarea unui site?', a: 'Un site de prezentare durează de obicei 2–4 săptămâni, iar un magazin online sau o aplicație între 4 și 10 săptămâni, în funcție de complexitate și de cât de repede primim conținutul.' },
    { q: 'Pot să modific singur conținutul?', a: 'Da. Îți livrăm un panou de administrare simplu și o scurtă instruire, ca să poți actualiza texte, imagini și produse fără cunoștințe tehnice.' },
    { q: 'Vă ocupați și de domeniu și hosting?', a: 'Da — domeniu, hosting, email profesional și SSL. Dacă ai deja aceste servicii, lucrăm cu ce ai.' },
    { q: 'Cum se face plata?', a: 'De regulă 50% avans la început și 50% la lansare. Pentru proiectele mari putem împărți plata pe etape.' },
    { q: 'Prețul din calculator este cel final?', a: 'Este prețul de pornire al pachetului potrivit pentru ce ai ales. După o discuție scurtă îți trimitem oferta finală, cu termen și buget clare, gratuit și fără obligații.' },
    { q: 'Ce se întâmplă după lansare?', a: 'Rămânem alături de tine: monitorizare, actualizări, backup-uri și îmbunătățiri continue, prin planurile de mentenanță.' },
  ]

  const MARQUEE = ['Site-uri de prezentare', 'Magazine online', 'Aplicații web', 'CRM', 'Plăți Stripe', 'Landing pages', 'SEO tehnic', 'UI / UX', 'Mentenanță']

  // Pagina /oferta: configuratorul de proiect.
  // `price` = prețul de pornire al tipului. La site de prezentare, o dimensiune sau o funcție marcată
  // cu `up: true` trece estimarea la pachetul Business (prețul lui vine din PLANS).
  const OFFER = {
    types: [
      { id: 'landing', title: 'Landing page', desc: 'O singură pagină pentru o campanie sau un serviciu, gândită să aducă cereri.', price: P.landing },
      { id: 'prezentare', title: 'Site de prezentare', desc: 'Site complet pentru firma ta: servicii, proiecte, contact. Rapid și gata de Google.', price: P.prezentare, upgrade: 'Business' },
      { id: 'magazin', title: 'Magazin online', desc: 'Catalog, coș, plăți cu cardul, curierat și facturare.', price: P.magazin },
      { id: 'crm', title: 'CRM', desc: 'CRM la comandă pentru clienți, comenzi și echipă. Se poate lega de site-ul pe care îl ai deja.', price: P.crm, example: 'Top Climat' },
      { id: 'aplicatie', title: 'Aplicație web + CRM', desc: 'Platformă completă: site sau aplicație pentru clienți, plus CRM pentru echipa ta.', price: P.aplicatie, example: 'RELOQ' },
    ],
    sizes: {
      landing: { q: 'Câte secțiuni?', options: [{ label: 'Pagină scurtă', hint: 'până la 5 secțiuni' }, { label: 'Pagină lungă', hint: '6 secțiuni sau mai mult' }] },
      prezentare: { q: 'Câte pagini?', options: [{ label: 'Până la 4 pagini', hint: 'one-page sau site mic' }, { label: '5–10 pagini', hint: 'firmă cu mai multe servicii', up: true }, { label: 'Peste 10 pagini', hint: 'site mare, cu blog', up: true }] },
      magazin: { q: 'Câte produse?', options: [{ label: 'Sub 50', hint: 'catalog mic' }, { label: '50–500', hint: 'catalog mediu' }, { label: 'Peste 500', hint: 'import din fișier / ERP' }] },
      crm: { q: 'Câți oameni îl vor folosi?', options: [{ label: 'Doar eu', hint: '1–2 utilizatori' }, { label: 'O echipă mică', hint: '3–10 utilizatori' }, { label: 'Echipă mare', hint: 'peste 10, cu roluri' }] },
      aplicatie: { q: 'Câți oameni o vor folosi?', options: [{ label: 'Doar eu', hint: '1–2 utilizatori' }, { label: 'O echipă mică', hint: '3–10 utilizatori' }, { label: 'Echipă mare', hint: 'peste 10, cu roluri' }] },
    },
    extras: {
      landing: [{ label: 'Formular de cerere ofertă' }, { label: 'Buton WhatsApp / apel rapid' }, { label: 'Integrare Google Ads / Meta Pixel' }, { label: 'Variantă A/B pentru test' }, { label: 'Limbă suplimentară' }],
      prezentare: [{ label: 'Limbă suplimentară', up: true }, { label: 'Blog / articole', up: true }, { label: 'Panou de administrare (CMS)', up: true }, { label: 'Programări online' }, { label: 'Formular de cerere ofertă' }, { label: 'Buton WhatsApp / apel rapid' }, { label: 'Profil Google Business' }, { label: 'Animații & design premium' }],
      magazin: [{ label: 'Plăți cu cardul' }, { label: 'Integrare curierat' }, { label: 'Facturare automată' }, { label: 'Limbă / monedă suplimentară' }, { label: 'Filtre avansate de produse' }, { label: 'CRM pentru comenzi și clienți' }, { label: 'Import produse din fișier / ERP' }],
      crm: [{ label: 'Clienți și comenzi' }, { label: 'Programări / calendar' }, { label: 'Roluri și permisiuni' }, { label: 'Rapoarte și încasări' }, { label: 'Legat de site-ul existent' }, { label: 'Notificări email / SMS' }, { label: 'Import din Excel' }],
      aplicatie: [{ label: 'Clienți și comenzi' }, { label: 'Programări / calendar' }, { label: 'Roluri și permisiuni' }, { label: 'Rapoarte și încasări' }, { label: 'Conectat la site (cererile intră direct)' }, { label: 'Notificări email / SMS' }, { label: 'Hartă și rute' }, { label: 'Aplicație pe telefon (PWA)' }],
    },
    content: ['Am logo și identitate vizuală', 'Am textele pregătite', 'Am poze cu produsele / echipa'],
    maintenance: [
      { label: 'Fără', hint: 'Doar lansarea; găzduirea o ai deja sau o plătești separat.' },
      { label: 'Cu mentenanță', hint: 'Găzduire, backup, actualizări și mici modificări lunare.', monthly: true },
    ],
  }

  // Pagina /despre/. Doar fapte care apar deja pe site.
  const ABOUT = {
    lead: 'webshft este un studio de web development. Facem site-uri de prezentare, magazine online, aplicații web și CRM-uri la comandă, rapide și gândite să aducă clienți.',
    paragraphs: [
      'Scriem codul de la zero, fără șabloane, și construim fiecare proiect pe procesul afacerii tale: ce vinzi, cum vin cererile și cine se ocupă de ele.',
      'Am livrat proiecte pentru clienți din Moldova, Franța și SUA, de la site-uri de prezentare multilingve la platforme de rezervări cu CRM propriu.',
      'Răspundem la orice cerere în maximum 24 de ore, cu o propunere și o estimare gratuită.',
    ],
  }

  // Pagina /termeni/. Text simplu, fără clauze juridice inventate: descrie cum funcționează site-ul.
  const TERMS = {
    updated: '1 decembrie 2026',
    sections: [
      { title: 'Despre site', text: ['Site-ul webshft.online prezintă serviciile studioului webshft: site-uri de prezentare, magazine online, aplicații web și CRM la comandă. Folosind site-ul, ești de acord cu termenii de mai jos.'] },
      { title: 'Prețuri și oferte', list: [
        'Prețurile afișate sunt prețuri de pornire („de la”), în euro, fără TVA.',
        `Calculatorul de preț de pe pagina ${href('oferta')} oferă o estimare orientativă, nu o ofertă fermă.`,
        'Prețul final, termenul de livrare și modul de plată se stabilesc în oferta scrisă pe care o primești după o discuție, iar pentru proiectele acceptate, în contract.',
        `Mentenanța lunară pornește de la €${M} și este opțională.`,
      ] },
      { title: 'Datele pe care ni le trimiți', text: [
        'Formularul de contact nu salvează date pe site: deschide aplicația ta de email cu mesajul completat, iar tu decizi dacă îl trimiți. Datele din mesajele primite (nume, email, detaliile proiectului) le folosim doar ca să îți răspundem și să pregătim oferta.',
        'Fonturile sunt găzduite pe serverul nostru, deci browserul tău nu se conectează la servere terțe (de exemplu Google Fonts) când deschizi pagina.',
      ] },
      { title: 'Proiecte din portofoliu', text: ['Proiectele prezentate sunt realizate de webshft pentru clienții lor. Numele, siglele și capturile aparțin clienților respectivi și sunt afișate ca exemple de lucru. Linkurile duc la site-uri externe, pentru conținutul cărora nu răspundem.'] },
      { title: 'Conținutul site-ului', text: ['Textele, designul și codul acestui site aparțin webshft. Le poți cita sau trimite mai departe cu link către sursă, dar nu le poți copia integral în alt site.'] },
      { title: 'Contact', text: [`Pentru orice întrebare despre acești termeni, scrie-ne la ${CONTACT.email} sau folosește pagina ${href('contact')}.`] },
    ],
  }

  // Texte de interfață, pe componente
  const T = {
    lang: { name: 'Română', switchTo: 'Switch to English', label: 'Limba' },
    nav: { offer: 'Calculează prețul', talk: 'Hai să vorbim', open: 'Deschide meniul', close: 'Închide meniul', menu: 'Meniu', home: 'Acasă', offerHint: 'Preț orientativ în 1 minut' },
    hero: { pill: 'Disponibil pentru proiecte noi', t1: 'Facem ', t2: 'shift-ul', t3: ' către un web care ', t4: 'vinde.', lead: 'Site-uri de prezentare, magazine online și aplicații web — rapide, memorabile și construite să transforme vizitatorii în clienți.', offer: 'Calculează prețul', work: 'Vezi proiectele' },
    stats: [['<1s', 'timp de încărcare țintă'], ['95+', 'scor Lighthouse'], ['100%', 'cod custom, fără șabloane'], ['24h', 'răspuns la orice cerere']],
    reviews: {
      label: 'Recenzii Google', title: ['Ce spun clienții'], rate: 'Lasă o recenzie', all: 'Toate recenziile pe Google',
      count: (n) => `${n} ${n === 1 ? 'recenzie' : 'recenzii'} pe Google`, more: 'Citește tot', less: 'Mai puțin',
      empty: 'Ai lucrat cu noi? Spune-ne cum a fost: o recenzie pe Google ne ajută enorm.', from: 'Recenzie pe Google',
    },
    speed: { label: 'Testat cu Google PageSpeed · mobil', note: 'Scorul acestui site. Așa construim și site-urile clienților.', live: 'Vezi raportul complet', metrics: ['Performanță', 'Accesibilitate', 'Bune practici', 'SEO'] },
    work: { glance: 'Pe scurt', speed: 'Google PageSpeed · mobil', label: 'Proiecte selectate', title: ['Lucrări recente'], open: 'Deschide', shot: 'Captură', all: () => 'Vezi mai multe proiecte', more: (n) => `Încă ${n} proiecte` },
    crm: {
      more: 'Vezi detaliile proiectului', less: 'Restrânge',
      label: 'CRM la comandă', title: ['Un CRM făcut pe', 'măsura afacerii tale.'],
      lead: 'Nu te adaptezi tu la un program generic. Construim CRM-ul în jurul felului în care lucrezi: clienți, comenzi, echipă și rapoarte, într-un singur loc.',
      separate: 'CRM separat', separateDesc: 'Pentru afacerea pe care o ai deja, legat de site-ul tău.',
      combo: 'Site / aplicație web + CRM', comboDesc: 'Totul de la zero: ce văd clienții și ce folosește echipa.',
      shots: 'Capturi', live: 'în folosință', seeMore: 'Ce poate face un CRM pentru tine', usedBy: 'Deja în folosință la', want: 'Vreau un CRM',
      project: 'Despre proiect', modules: 'Module', results: 'Ce rezolvă', stack: 'Tehnologii folosite', open: 'Deschide RELOQ',
    },
    services: { label: 'Servicii', title: ['Tot ce-ți trebuie', 'ca să ieși în față.'], seeMore: 'Detalii despre servicii și cum lucrăm' },
    process: { label: 'Proces', title: ['Simplu.', 'Transparent.', 'Fără surprize.'], lead: 'Știi tot timpul în ce etapă suntem, ce urmează și cât costă.' },
    pricing: {
      label: 'Prețuri', title: ['Pachete clare,', 'pentru orice etapă.'], popular: 'Cel mai ales', choose: 'Alege',
      byType: 'Prețuri de pornire pe tip de proiect', calcQ: 'Nu știi ce pachet ți se potrivește?',
      calcText: 'Alege ce îți trebuie și vezi prețul în mai puțin de un minut.', calc: 'Calculează prețul',
      note: `Prețuri de pornire, fără TVA. Mentenanță lunară de la €${M}/lună.`,
    },
    from: 'de la',
    faq: { title: ['Întrebări', 'frecvente.'] },
    cta: { t1: 'Proiectul tău poate fi ', t2: 'următorul.', offer: 'Calculează prețul', talk: 'Hai să vorbim' },
    contact: {
      title: ['Hai să construim', 'ceva '], em: 'memorabil.',
      lead: 'Spune-ne pe scurt ce ai nevoie. Revenim în maximum 24 de ore cu o propunere și o estimare gratuită.',
      calc: 'Vrei întâi un preț orientativ?', calcB: 'Calculează-l aici →',
      types: ['Site de prezentare', 'Magazin online', 'Aplicație web', 'CRM', 'Redesign', 'SEO / Mentenanță'],
      budgets: ['< €500', '€500–1.500', '€1.500–3.000', '€3.000+'],
      need: 'De ce ai nevoie?', budget: 'Buget estimat', name: 'Nume', email: 'Email', about: 'Despre proiect', send: 'Trimite mesajul',
      err: 'Completează numele, un email valid și numărul de telefon.', thanks: 'Mulțumim! Am primit cererea și îți răspundem în maximum 24 de ore.', sending: 'Se trimite…', rate: 'Ai trimis deja mai multe cereri. Scrie-ne direct pe email sau WhatsApp.', fallback: 'Nu am putut trimite cererea. Se deschide aplicația de email.',
      subject: (name) => `Proiect nou – ${name}`,
      body: { name: 'Nume', email: 'Email', services: 'Servicii', budget: 'Buget' },
      tool: 'Trimite o cerere de ofertă către webshft. Deschide aplicația de email a utilizatorului cu mesajul completat, utilizatorul decide dacă îl trimite.',
      toolName: 'Numele persoanei care cere oferta', toolEmail: 'Adresa de email la care webshft răspunde', toolMsg: 'Descrierea proiectului: ce tip de site sau aplicație, funcții, termen, buget',
    },
    wa: { label: 'Scrie-ne pe WhatsApp', short: 'WhatsApp', msg: 'Salut! Am văzut site-ul webshft și aș vrea un site. ' },
    footer: { tagline: 'Studio de web development. Site-uri de prezentare, magazine online, aplicații web și CRM-uri la comandă, construite de la zero.', services: 'Servicii', reply: 'Răspuns în maximum 24 de ore', where: 'România · lucrăm cu clienți din toată lumea', company: 'Firmă', cui: 'CUI', reg: 'Nr. Reg. Com.', rights: 'Toate drepturile rezervate.', nav: 'Navigare', contact: 'Contact', social: 'Social', offer: 'Calculează prețul', about: 'Despre noi', reviews: 'Recenzii', terms: 'Termeni și condiții', top: '↑ Înapoi sus' },
    about: { label: 'Despre noi', title: 'Despre webshft' },
    terms: { label: 'Legal', title: 'Termeni și condiții', updated: 'Ultima actualizare' },
    offer: {
      label: 'Configurator de proiect', t1: 'Cât costă ', t2: 'proiectul tău?',
      lead: 'Alege ce îți trebuie și vezi pe loc pachetul potrivit și prețul de pornire. Trimite-ne configurația și revenim în maximum 24 de ore cu oferta finală, gratuit și fără obligații.',
      how: ['Alegi tipul și funcțiile', 'Vezi pachetul și prețul', 'Primești oferta în 24h'],
      aria: 'Configurator', s1: 'Ce construim?', ex: 'Ex.:', s3: 'Funcții extra', s3hint: 'alege oricâte', s4: 'Ce ai deja?', s4hint: 'opțional', s5: 'Mentenanță după lansare',
      perMonth: '/lună', package: 'pachet', yours: 'Estimarea ta', once: 'plată unică, fără TVA', plusMaint: '+ mentenanță de la',
      sum: { project: 'Proiect', extras: 'Funcții extra', have: 'Am deja', maint: 'Mentenanță' },
      note: 'Este prețul de pornire al pachetului. Funcțiile extra și detaliile le stabilim împreună, iar oferta finală o primești după o discuție scurtă.',
      empty: 'Alege un tip de proiect ca să vezi pachetul potrivit și prețul de pornire.',
      name: 'Nume', email: 'Email', phone: 'Telefon', msg: 'Detalii (opțional)', currency: 'Monedă', errPhone: 'Scrie un număr de telefon valid, ca să te putem suna pentru ofertă.', send: 'Trimite cererea', copy: 'Copiază configurația', ask: 'Cere oferta',
      errType: 'Alege mai întâi tipul de proiect.', err: 'Completează numele, un email valid și numărul de telefon.', thanks: 'Mulțumim! Am primit cererea și îți răspundem în maximum 24 de ore.', sending: 'Se trimite…', rate: 'Ai trimis deja mai multe cereri. Scrie-ne direct pe email sau WhatsApp.', fallback: 'Nu am putut trimite cererea. Se deschide aplicația de email.',
      copied: 'Configurația a fost copiată.', copyFail: 'Nu am putut copia. Trimite cererea prin email.',
      estimate: (name, price) => `Estimare: ${name}, de la ${price}`,
      subject: (type, name) => `Cerere ofertă – ${type} – ${name}`,
      body: { name: 'Nume', email: 'Email', phone: 'Telefon' },
    },
  }

  // Pagina /playground/: vizitatorul își face o machetă (nume, domeniu, culori, stil, secțiuni).
  // `sections` = ce secțiuni sunt bifate implicit pentru domeniul respectiv.
  const PLAYGROUND = {
    label: 'Playground', t1: 'Vezi cum ar arăta ', t2: 'site-ul tău.',
    lead: 'Scrie numele afacerii, alege domeniul, culorile și stilul, iar macheta se construiește pe loc. Gratuit, fără cont. Dacă îți place, ne-o trimiți și pornim de la ea.',
    how: ['Scrii numele și alegi domeniul', 'Alegi culorile, stilul și secțiunile', 'Ne trimiți macheta și primești oferta'],
    aria: 'Configurator de machetă',
    s1: 'Cum se numește afacerea?', namePh: 'Ex.: Cafeneaua Luna', name: 'Numele site-ului', tagline: 'Slogan (opțional)', taglinePh: 'Ex.: Cafea de specialitate în centrul orașului',
    s2: 'Cu ce te ocupi?', s3: 'Culori', custom: 'Altă culoare', mode: 'Fundal', light: 'Luminos', dark: 'Întunecat',
    s4: 'Stil', s5: 'Ce secțiuni vrei?', s5hint: 'alege oricâte', hero: 'Prima secțiune', heroSplit: 'Text + imagine', heroCenter: 'Centrat',
    styles: [
      { id: 'modern', label: 'Modern', hint: 'curat, colțuri rotunjite' },
      { id: 'elegant', label: 'Elegant', hint: 'font serif, aerisit' },
      { id: 'bold', label: 'Îndrăzneț', hint: 'titluri mari, contrast' },
    ],
    sectionNames: { servicii: 'Servicii', despre: 'Despre noi', galerie: 'Galerie', produse: 'Produse', preturi: 'Prețuri', programare: 'Programări online', recenzii: 'Recenzii', contact: 'Contact' },
    desktop: 'Desktop', mobile: 'Telefon', random: 'Surprinde-mă', reset: 'De la zero',
    preview: 'Macheta ta', previewNote: 'Machetă orientativă: designul final îl facem împreună, pe brandul tău.',
    share: 'Copiază linkul machetei', shared: 'Linkul a fost copiat. Îl poți trimite oricui.', shareFail: 'Nu am putut copia linkul.',
    want: 'Îmi place, vreau site-ul ăsta',
    formTitle: 'Trimite-ne macheta', formLead: 'O primim împreună cu alegerile tale și revenim în maximum 24 de ore cu o propunere și un preț.',
    fname: 'Nume', email: 'Email', phone: 'Telefon', msg: 'Ce ar mai trebui să știm? (opțional)', send: 'Trimite macheta',
    err: 'Completează numele, un email valid și numărul de telefon.', thanks: 'Mulțumim! Am primit macheta și îți răspundem în maximum 24 de ore.', sending: 'Se trimite…', rate: 'Ai trimis deja mai multe cereri. Scrie-ne direct pe email sau WhatsApp.', fallback: 'Nu am putut trimite. Se deschide aplicația de email.',
    subject: (name) => `Machetă din playground – ${name}`,
    project: (name) => `Machetă: ${name}`,
    sum: { name: 'Nume', tagline: 'Slogan', industry: 'Domeniu', color: 'Culoare', mode: 'Fundal', style: 'Stil', hero: 'Prima secțiune', sections: 'Secțiuni', link: 'Link machetă' },
    teaser: { label: 'Playground', title: 'Cum ar arăta site‑ul tău?', lead: 'Scrie numele afacerii și vezi pe loc o machetă, cu culorile și stilul tău.', ph: 'Numele afacerii', go: 'Creează macheta' },
    mock: {
      home: 'Acasă', about: 'Despre', contact: 'Contact', reviewsTitle: 'Ce spun clienții', galleryTitle: 'Galerie', pricesTitle: 'Prețuri', productsTitle: 'Produse populare',
      bookTitle: 'Programează-te online', bookPick: 'Alege ziua și ora', bookBtn: 'Confirmă programarea', contactTitle: 'Hai să vorbim', send: 'Trimite',
      fname: 'Nume', email: 'Email', message: 'Mesaj', add: 'Adaugă în coș', from: 'de la', popular: 'Popular', more: 'Află mai mult',
      aboutTitle: 'Despre noi', aboutText: (n) => `${n} a pornit din dorința de a face lucrurile bine, cu atenție la fiecare detaliu. Astăzi suntem o echipă mică, dar cu clienți care se întorc.`,
      stats: [['10+', 'ani de experiență'], ['2.000+', 'clienți mulțumiți'], ['4,9★', 'pe Google']],
      days: ['Lun', 'Mar', 'Mie', 'Joi', 'Vin'], address: 'Str. Exemplului 12', rights: 'Toate drepturile rezervate.',
      reviews: [['Ana M.', 'Servicii impecabile și oameni foarte amabili. Recomand cu drag!'], ['Mihai R.', 'Rapid, corect și exact cum ne-am înțeles. Revin sigur.'], ['Elena P.', 'Cea mai bună experiență de până acum. Mulțumesc!']],
    },
    industries: [
      { id: 'restaurant', label: 'Restaurant / cafenea', name: 'Cafeneaua Luna', head: 'Gust autentic, în fiecare zi.', sub: 'Mâncare gătită din ingrediente proaspete și cafea de specialitate, într-un loc în care vrei să revii.', cta: 'Rezervă o masă', cta2: 'Vezi meniul', nav: ['Meniu', 'Despre', 'Galerie', 'Contact'],
        services: [['Meniul zilei', 'Preparate noi în fiecare zi, gătite pe loc.'], ['Rezervări', 'Masa ta e pregătită când ajungi.'], ['Livrare', 'Comanzi online, primești cald acasă.']],
        prices: [['Mic dejun', '35 lei'], ['Meniul zilei', '65 lei'], ['Cină pentru doi', '240 lei']], products: [['Cafea boabe 250 g', '59 lei'], ['Prăjitura casei', '24 lei'], ['Voucher cadou', '100 lei'], ['Cană Luna', '45 lei']],
        sections: ['servicii', 'galerie', 'recenzii', 'programare', 'contact'], color: '#c8a24a' },
      { id: 'beauty', label: 'Salon / beauty', name: 'Studio Aura', head: 'Frumusețea ta, pe programare.', sub: 'Coafură, manichiură și tratamente faciale, făcute de oameni care iubesc ce fac.', cta: 'Programează-te', cta2: 'Vezi serviciile', nav: ['Servicii', 'Prețuri', 'Galerie', 'Contact'],
        services: [['Coafură', 'Tuns, vopsit și coafat pentru orice ocazie.'], ['Manichiură', 'Gel, semipermanentă și nail art.'], ['Cosmetică', 'Tratamente faciale adaptate tenului tău.']],
        prices: [['Tuns + coafat', '150 lei'], ['Manichiură semi', '120 lei'], ['Tratament facial', '220 lei']], products: [['Ser hidratant', '89 lei'], ['Șampon profesional', '65 lei'], ['Voucher cadou', '200 lei'], ['Ulei de păr', '75 lei']],
        sections: ['servicii', 'preturi', 'galerie', 'programare', 'recenzii', 'contact'], color: '#e0457b' },
      { id: 'clinica', label: 'Clinică / cabinet', name: 'Clinica Vita', head: 'Grijă reală pentru sănătatea ta.', sub: 'Consultații, analize și tratamente, cu medici care îți explică tot și programări fără telefoane.', cta: 'Fă o programare', cta2: 'Specialități', nav: ['Specialități', 'Medici', 'Prețuri', 'Contact'],
        services: [['Consultații', 'Medicină de familie și specialiști.'], ['Analize', 'Rezultatele le primești pe email.'], ['Tratamente', 'Planuri personalizate, urmărite atent.']],
        prices: [['Consultație', '250 lei'], ['Analize de bază', '180 lei'], ['Control anual', '450 lei']], products: [['Pachet analize', '180 lei'], ['Abonament anual', '900 lei'], ['Consultație online', '150 lei'], ['Vaccinare', '120 lei']],
        sections: ['servicii', 'despre', 'preturi', 'programare', 'recenzii', 'contact'], color: '#2563eb' },
      { id: 'constructii', label: 'Construcții / renovări', name: 'Forma Construct', head: 'Construim lucruri care rezistă.', sub: 'Renovări la cheie și construcții noi, cu deviz clar, termen respectat și echipă proprie.', cta: 'Cere o ofertă', cta2: 'Vezi proiectele', nav: ['Servicii', 'Proiecte', 'Despre', 'Contact'],
        services: [['Renovări la cheie', 'De la demolare la ultimul strat de vopsea.'], ['Construcții noi', 'Case și spații comerciale, de la fundație.'], ['Proiectare', 'Planuri, autorizații și deviz detaliat.']],
        prices: [['Renovare baie', '15.000 lei'], ['Renovare apartament', '45.000 lei'], ['Casă la roșu', 'la cerere']], products: [['Consultanță pe șantier', '300 lei'], ['Deviz detaliat', '500 lei'], ['Proiect 3D', '1.200 lei'], ['Verificare tehnică', '400 lei']],
        sections: ['servicii', 'despre', 'galerie', 'recenzii', 'contact'], color: '#ff5c39' },
      { id: 'magazin', label: 'Magazin online', name: 'Casa Verde', head: 'Produse alese cu grijă, livrate rapid.', sub: 'Plante, ghivece și accesorii pentru casă. Comanzi azi, primești mâine.', cta: 'Vezi produsele', cta2: 'Oferte', nav: ['Produse', 'Oferte', 'Despre', 'Contact'],
        services: [['Livrare în 24h', 'Prin curier, oriunde în țară.'], ['Plată cu cardul', 'Sau ramburs, cum preferi.'], ['Retur 14 zile', 'Fără întrebări.']],
        prices: [['Livrare', '19 lei'], ['Livrare gratuită', 'peste 200 lei'], ['Ambalaj cadou', '10 lei']], products: [['Monstera mare', '149 lei'], ['Ghiveci ceramic', '79 lei'], ['Ficus Lyrata', '189 lei'], ['Set îngrijire', '59 lei']],
        sections: ['produse', 'servicii', 'recenzii', 'contact'], color: '#1f7a4d' },
      { id: 'servicii', label: 'Firmă de servicii', name: 'Nord Consulting', head: 'Soluții clare pentru afacerea ta.', sub: 'Consultanță, contabilitate și strategie pentru firme care vor să crească fără bătăi de cap.', cta: 'Programează o discuție', cta2: 'Serviciile noastre', nav: ['Servicii', 'Despre', 'Prețuri', 'Contact'],
        services: [['Consultanță', 'Răspunsuri clare la întrebările grele.'], ['Contabilitate', 'Totul la zi, fără surprize la ANAF.'], ['Strategie', 'Un plan concret pentru următorul an.']],
        prices: [['Start', '500 lei/lună'], ['Business', '1.200 lei/lună'], ['Premium', 'la cerere']], products: [['Audit inițial', '600 lei'], ['Ședință strategie', '400 lei'], ['Pachet lunar', '1.200 lei'], ['Training echipă', '2.000 lei']],
        sections: ['servicii', 'despre', 'preturi', 'recenzii', 'contact'], color: '#7b5cff' },
    ],
  }

  return { NAV, SERVICES, PROJECTS, CRM, PROCESS, PLANS, FAQ, MARQUEE, OFFER, ABOUT, TERMS, PLAYGROUND, T }
}
