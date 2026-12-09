// Tot textul site-ului în română. Varianta în engleză e în en.js, cu aceeași structură:
// când schimbi ceva aici, schimbă și acolo.
// P = prețurile formatate ('1.200'), M = mentenanța „de la”, href('oferta') = adresa paginii în română.
export default function ro({ P, M, CONTACT, href }) {
  const NAV = [
    { href: href('servicii'), label: 'Servicii' },
    { href: href('proiecte'), label: 'Proiecte' },
    { href: href('crm'), label: 'CRM' },
    { href: href('industrii'), label: 'Industrii' },
    { href: href('proces'), label: 'Proces', desktop: false },
    { href: href('preturi'), label: 'Prețuri' },
    { href: href('audit'), label: 'Audit gratuit' },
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
    { title: 'RELOQ', desc: 'Platformă de rezervare a mutărilor, cu rută pe hartă și preț calculat instant, plus CRM propriu pentru gestionarea comenzilor și a clienților.', url: 'https://app.reloqmove.com/', image: '/proiecte/reloq.webp', tech: ['React', 'Node.js', 'Stripe', 'MySQL'], speed: { scores: [100, 100, 100, 100], url: 'https://pagespeed.web.dev/analysis/https-app-reloqmove-com/fxmcg0uu2hilgdlfc7hgty?form_factor=mobile' }, type: 'Aplicație web + CRM', place: 'SUA', cat: ['app', 'crm'], industry: 'Mutări și logistică', problem: 'Clienții aveau nevoie de un preț instant pentru mutare, iar echipa de un singur loc pentru comenzile de la telefon și online, șoferi, plăți și încasări.', features: ['Rută pe hartă + preț instant', 'Stripe, Apple Pay, Google Pay', 'CRM de dispecerat: comenzi, program, șoferi', 'Încasări pe zi, vehicul și șofer', 'Facturi PDF și emailuri automate'], status: 'Live, folosit zilnic' },
    { title: 'Boston Movers', desc: 'Site de mutări locale construit ca resursă utilă: ghiduri de permise, sfaturi pe cartiere și cereri de ofertă.', url: 'https://callbostonmovers.com/', image: '/proiecte/boston-movers.webp', speed: { scores: [98, 98, 100, 100], url: 'https://pagespeed.web.dev/analysis/https-callbostonmovers-com/gtfu6jkbape4w8ahe6tate?form_factor=mobile' }, type: 'Prezentare + SEO', place: 'SUA', cat: ['web'], industry: 'Servicii de mutări', problem: 'O firmă locală de mutări trebuia să fie găsită în Google și să transforme vizitatorii în cereri de ofertă.', features: ['Ghiduri de permise', 'Sfaturi pe cartiere', 'Formular de cerere ofertă', 'SEO tehnic'] },
    { title: 'AME Renovation', desc: 'Site pentru renovări interioare la cheie, în 4 limbi (FR / EN / RO / RU), cu simulator de buget.', url: 'https://ame-renovation.com/en', image: '/proiecte/ame-renovation.webp', highlights: [['4 limbi', 'FR · EN · RO · RU'], ['97/100', 'viteză pe mobil, Google PageSpeed'], ['Simulator', 'de buget pentru renovare']], type: 'Prezentare multilingv', place: 'Franța', cat: ['web'], industry: 'Construcții și renovări', problem: 'Să ajungă la clienți care vorbesc patru limbi diferite și să le dea o idee de buget înainte de primul apel.', features: ['4 limbi: FR, EN, RO, RU', 'Simulator de buget pentru renovare', 'Prezentarea serviciilor și lucrărilor', 'Cereri de ofertă'] },
    { title: 'Acupuncturist', desc: 'Site pentru cabinet de acupunctură: servicii, apariții media, recenzii pacienți și programare online.', url: 'https://acupuncturist.md/', image: '/proiecte/acupuncturist.webp', type: 'Clinică + programări', place: 'Moldova', cat: ['web'], industry: 'Sănătate', problem: 'Pacienții trebuiau să înțeleagă tratamentele și să se poată programa online.', features: ['Servicii', 'Apariții media', 'Recenzii pacienți', 'Programare online'] },
    { title: 'Top Climat', desc: 'Magazin de aparate de aer condiționat, cu filtrare a produselor, instalare și service, plus CRM pentru gestionarea comenzilor și a clienților.', url: 'https://topclimat.md/', image: '/proiecte/topclimat.webp', type: 'Magazin online + CRM', place: 'Moldova', cat: ['shop', 'crm'], industry: 'Climatizare (retail)', problem: 'Vânzarea online a aparatelor de aer condiționat cu instalare și service, plus comenzi și clienți gestionați într-un loc.', features: ['Filtre de produse', 'Instalare și service', 'CRM pentru comenzi și clienți'] },
    { title: 'Stigmat', desc: 'Site pentru volumul de poezii „Stigmat” al autoarei Lungu Adelina: prezentarea cărții și comandă online, într-un design delicat, pe măsura poeziei.', url: 'https://stigmat.shop/', image: '/proiecte/stigmat.webp', type: 'Site de carte + comenzi', place: 'Moldova', cat: ['web', 'shop'], industry: 'Editorial', problem: 'Prezentarea unui volum de poezii și comanda lui online.', features: ['Prezentarea cărții', 'Comandă online', 'Design personalizat'] },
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
    { title: 'Descoperire și cerințe', desc: 'Discutăm obiectivele, publicul și concurența și stabilim ce trebuie să facă proiectul. Primești o propunere clară, cu termen și buget.' },
    { title: 'Planificare și design', desc: 'Planificăm structura și fluxurile utilizatorilor, apoi creăm designul. Iterăm împreună până când arată și funcționează exact cum trebuie.' },
    { title: 'Dezvoltare și testare', desc: 'Cod curat, rapid și sigur, testat pe telefon și desktop. Vezi progresul live pe un link de test, la fiecare pas.' },
    { title: 'Lansare și suport', desc: 'Punem proiectul online, configurăm analytics și rămânem alături pentru actualizări, backup-uri și îmbunătățiri.' },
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
    updated: '9 decembrie 2026',
    sections: [
      { title: 'Despre site', text: ['Site-ul webshft.online prezintă serviciile studioului webshft: site-uri de prezentare, magazine online, aplicații web și CRM la comandă. Folosind site-ul, ești de acord cu termenii de mai jos.'] },
      { title: 'Prețuri și oferte', list: [
        'Prețurile afișate sunt prețuri de pornire („de la”), în euro, fără TVA.',
        `Calculatorul de preț de pe pagina ${href('oferta')} oferă o estimare orientativă, nu o ofertă fermă.`,
        'Prețul final, termenul de livrare și modul de plată se stabilesc în oferta scrisă pe care o primești după o discuție, iar pentru proiectele acceptate, în contract.',
        `Mentenanța lunară pornește de la €${M} și este opțională.`,
      ] },
      { id: 'date', title: 'Datele pe care ni le trimiți', text: [
        'Când trimiți un formular de pe site (contact, cerere de proiect, calculator de preț sau audit gratuit), datele completate (nume, email, telefon dacă l-ai dat, numele firmei, țara, adresa site-ului și detaliile proiectului) se salvează în baza noastră de date, pe găzduirea site-ului, și primim o notificare pe email. Le folosim doar ca să îți răspundem, să pregătim oferta sau auditul și să revenim la cererea ta. Nu le vindem și nu le dăm altora pentru marketing.',
        `Păstrăm o cerere cât timp e utilă pentru discuție și proiect, iar oricând ne poți cere să vezi, să corectezi sau să ștergi datele, scriindu-ne la ${CONTACT.email}. Ca să limităm spamul, păstrăm doar o amprentă ireversibilă a adresei IP, nu adresa în sine.`,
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
    hero: {
      pill: 'Disponibil pentru proiecte noi', t1: 'Soluții digitale care transformă ', t2: 'vizitatorii', t3: ' în ', t4: 'clienți.',
      lead: 'Construim site-uri performante, magazine online și CRM-uri la comandă care ajută firmele să crească, să-și automatizeze operațiunile și să primească mai multe cereri.',
      offer: 'Cere o consultanță gratuită', work: 'Vezi proiectele', price: 'Calculează prețul',
      // doar fapte verificabile: proiectele din portofoliu, țările lor, un raport PageSpeed public, promisiunea de răspuns
      trust: [['6', 'proiecte live în portofoliu'], ['3', 'țări: SUA, Franța, Moldova'], ['100', 'scor Google PageSpeed, RELOQ (mobil)'], ['2', 'CRM-uri la comandă folosite de clienți']],
      site: 'Site-ul de rezervări RELOQ, făcut de webshft', crm: 'CRM-ul RELOQ Dispatch, făcut de webshft: raport de încasări', live: 'Proiect live', crmLabel: 'CRM la comandă',
    },
    stats: [['<1s', 'timp de încărcare țintă'], ['95+', 'scor Lighthouse'], ['100%', 'cod custom, fără șabloane'], ['24h', 'răspuns la orice cerere']],
    speed: { label: 'Testat cu Google PageSpeed · mobil', note: 'Scorul acestui site. Așa construim și site-urile clienților.', live: 'Vezi raportul complet', metrics: ['Performanță', 'Accesibilitate', 'Bune practici', 'SEO'] },
    work: { glance: 'Pe scurt', speed: 'Google PageSpeed · mobil', label: 'Proiecte selectate', title: ['Lucrări recente'], open: 'Deschide', shot: 'Captură', all: () => 'Vezi mai multe proiecte', more: (n) => `Încă ${n} proiecte`, filters: [['all', 'Toate'], ['web', 'Site-uri'], ['shop', 'Magazine online'], ['crm', 'CRM'], ['app', 'Aplicații web']], filterLabel: 'Filtrează proiectele', problem: 'Ce am rezolvat', features: 'Funcții principale', industry: 'Domeniu', tech: 'Tehnologii', status: 'Status', none: 'Încă nu avem proiecte în această categorie.' },
    crm: {
      label: 'CRM la comandă', title: ['Un CRM făcut pe', 'măsura afacerii tale.'],
      lead: 'Nu te adaptezi tu la un program generic. Construim CRM-ul în jurul felului în care lucrezi: clienți, comenzi, echipă și rapoarte, într-un singur loc.',
      separate: 'CRM separat', separateDesc: 'Pentru afacerea pe care o ai deja, legat de site-ul tău.',
      combo: 'Site / aplicație web + CRM', comboDesc: 'Totul de la zero: ce văd clienții și ce folosește echipa.',
      shots: 'Capturi', live: 'în folosință', seeMore: 'Ce poate face un CRM pentru tine', usedBy: 'Deja în folosință la', want: 'Vreau un CRM',
      project: 'Despre proiect', modules: 'Module', results: 'Ce rezolvă', stack: 'Tehnologii folosite', open: 'Deschide RELOQ', more: 'Module și tehnologii', less: 'Ascunde detaliile',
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
      err: 'Completează numele și un email valid.', thanks: 'Mulțumim! Am primit cererea și îți răspundem în maximum 24 de ore.', sending: 'Se trimite…', rate: 'Ai trimis deja mai multe cereri. Scrie-ne direct pe email sau WhatsApp.', fallback: 'Nu am putut trimite cererea. Se deschide aplicația de email.',
      subject: (name) => `Proiect nou – ${name}`,
      body: { name: 'Nume', email: 'Email', services: 'Servicii', budget: 'Buget' },
      tool: 'Trimite o cerere de ofertă către webshft. Deschide aplicația de email a utilizatorului cu mesajul completat, utilizatorul decide dacă îl trimite.',
      toolName: 'Numele persoanei care cere oferta', toolEmail: 'Adresa de email la care webshft răspunde', toolMsg: 'Descrierea proiectului: ce tip de site sau aplicație, funcții, termen, buget',
    },
    wa: { label: 'Scrie-ne pe WhatsApp', short: 'WhatsApp', msg: 'Salut! Am văzut site-ul webshft și aș vrea un site. ' },
    footer: { industries: 'Industrii', audit: 'Audit gratuit', tagline: 'Studio de web development. Site-uri de prezentare, magazine online, aplicații web și CRM-uri la comandă, construite de la zero.', services: 'Servicii', reply: 'Răspuns în maximum 24 de ore', where: 'România · lucrăm cu clienți din toată lumea', company: 'Firmă', cui: 'CUI', reg: 'Nr. Reg. Com.', rights: 'Toate drepturile rezervate.', nav: 'Navigare', contact: 'Contact', social: 'Social', offer: 'Calculează prețul', about: 'Despre noi', terms: 'Termeni și condiții', top: '↑ Înapoi sus' },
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

  return { NAV, SERVICES, PROJECTS, CRM, PROCESS, PLANS, FAQ, MARQUEE, OFFER, ABOUT, TERMS, T }
}
