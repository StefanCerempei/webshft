// Paginile de industrie, în română: textul complet. Se încarcă doar pe paginile de industrie (și la build, de seo.js și markdown.js).
// Numele și rezumatul de un rând din meniuri și grile sunt în industries-index.js: păstrează-le la fel.
// Regula: fără clienți, rezultate sau cifre inventate. `offer` = tipul din calculatorul de preț, `project` = titlul din PROJECTS.
export default function industries({ P }) {
  const INDUSTRIES = [
    {
      key: 'ind-car-rental', name: 'Închirieri auto', icon: 'car',
      title: 'Site pentru închirieri auto cu rezervări online | webshft',
      description: 'Site-uri pentru firme de închirieri auto, cu rezervare online, disponibilitate în timp real, garanții plătite cu cardul și CRM pentru flotă. Făcute de la zero de webshft.',
      h1: ['Site-uri de închirieri auto', 'care primesc rezervări non-stop.'],
      lead: 'Clienții aleg mașina, văd prețul pentru perioada dorită și rezervă online, iar echipa ta gestionează flota, rezervările și plățile dintr-un singur panou.',
      problems: [
        ['Rezervări doar la telefon și pe mesaje', 'Fiecare cerere înseamnă un apel sau un chat ca să verifici disponibilitatea și să spui un preț, de multe ori după program.'],
        ['Rezervări suprapuse', 'Disponibilitatea stă într-un Excel sau în memoria cuiva, așa că aceeași mașină poate fi promisă de două ori.'],
        ['Garanții și acte cerute manual', 'Garanția, permisul și contractul cer drumuri și mesaje înainte de fiecare închiriere.'],
        ['Greu de concurat cu agregatoarele', 'Fără un site rapid al tău, clienții te găsesc pe platforme care iau comision.'],
      ],
      solutions: [
        ['Rezervare online cu disponibilitate reală', 'Clientul alege perioada și mașina, vede prețul final și rezervă, fără suprapuneri.'],
        ['Plăți cu cardul și garanții', 'Plăți Stripe, Apple Pay și Google Pay, cu garanții și rambursări din panoul de administrare.'],
        ['CRM pentru flotă și rezervări', 'Calendar pe fiecare mașină, statusuri, clienți, documente și rapoarte de încasări.'],
        ['SEO pentru căutări locale', 'Pagini pe oraș sau punct de preluare, ca să apari când cineva caută „închirieri auto” lângă el.'],
      ],
      recommend: [
        { offer: 'aplicatie', title: 'Platformă de rezervări + CRM pentru flotă', desc: 'Rezervări online, plăți și un panou pentru echipă.' },
        { offer: 'prezentare', title: 'Site de prezentare', desc: 'Prezentarea flotei și cereri de ofertă, dacă pornești mai mic.' },
      ],
      project: 'RELOQ', projectNote: 'RELOQ e o firmă de mutări, nu de închirieri, dar funcționează pe aceleași piese: rezervare online, preț instant, plăți cu cardul și un CRM pentru vehicule, șoferi și încasări.',
      faq: [
        { q: 'Clienții pot plăti garanția online?', a: 'Da. Integrăm Stripe pentru plăți cu cardul, Apple Pay și Google Pay, inclusiv garanții și rambursări din panoul de administrare.' },
        { q: 'Sistemul poate bloca o mașină deja rezervată?', a: 'Da. Disponibilitatea se calculează pe fiecare mașină și pe fiecare zi, așa că o mașină nu poate fi rezervată de două ori pentru aceeași perioadă.' },
        { q: 'Cât durează?', a: 'O platformă de rezervări cu CRM durează de obicei 6–10 săptămâni, în funcție de funcții. Un site de prezentare, 2–4 săptămâni.' },
      ],
    },
    {
      key: 'ind-construction', name: 'Construcții', icon: 'build',
      title: 'Site-uri pentru firme de construcții și renovări | webshft',
      description: 'Site-uri pentru firme de construcții și renovări: portofoliu de lucrări, simulator de buget, cereri de ofertă și CRM pentru clienți. Multilingve, rapide, optimizate SEO.',
      h1: ['Site-uri pentru construcții', 'care aduc lucrări noi.'],
      lead: 'Arată lucrările terminate, explică clar serviciile și transformă vizitatorii în cereri de ofertă cu detalii, în toate limbile clienților tăi.',
      problems: [
        ['Lucrări care nu se văd', 'Proiectele reușite rămân în telefon, în loc să convingă clienți noi.'],
        ['Cereri de ofertă vagi', 'Discuția începe cu „cât costă?”, fără detalii despre suprafață sau tipul lucrării.'],
        ['Clienți pierduți între apeluri', 'Cererile vin de pe site, telefon și rețele sociale, iar unele nu primesc niciun răspuns.'],
        ['Clienți care vorbesc alte limbi', 'Pe piețe mixte, un site într-o singură limbă pierde o parte din public.'],
      ],
      solutions: [
        ['Portofoliu de lucrări', 'Galerii pe tipuri de lucrări și fotografii înainte/după care arată calitatea.'],
        ['Simulator de buget', 'Un formular ghidat care dă un buget orientativ și îți trimite o cerere detaliată.'],
        ['CRM pentru cereri', 'Toate cererile într-o listă, cu status, notițe și reamintiri, ca niciuna să nu fie uitată.'],
        ['Site în mai multe limbi', 'Același site în mai multe limbi, fiecare cu SEO propriu.'],
      ],
      recommend: [
        { offer: 'prezentare', title: 'Site de prezentare + simulator', desc: 'Servicii, portofoliu și un simulator de buget care califică cererile.' },
        { offer: 'crm', title: 'CRM pentru cereri și lucrări', desc: 'Cereri, oferte și vizite pe șantier urmărite într-un loc.' },
      ],
      project: 'AME Renovation', projectNote: 'Firmă de renovări la cheie din Franța: site în 4 limbi, cu simulator de buget pentru renovare.',
      faq: [
        { q: 'Pot adăuga singur lucrări noi în portofoliu?', a: 'Da. Primești un panou simplu din care adaugi lucrări, poze și texte, fără cunoștințe tehnice.' },
        { q: 'Cum funcționează simulatorul de buget?', a: 'Vizitatorul răspunde la câteva întrebări (tip de lucrare, suprafață, finisaje) și vede un buget orientativ. Tu primești răspunsurile ca o cerere detaliată.' },
        { q: 'Site-ul poate fi în mai multe limbi?', a: 'Da. Am livrat deja un site de renovări în 4 limbi (FR, EN, RO, RU), fiecare cu SEO propriu.' },
      ],
    },
    {
      key: 'ind-furniture', name: 'Producători de mobilă', icon: 'sofa',
      title: 'Site-uri și magazine online pentru producători de mobilă | webshft',
      description: 'Site-uri și magazine online pentru producători de mobilă: catalog cu filtre, comenzi la comandă cu dimensiuni, plăți online și CRM pentru comenzi și producție.',
      h1: ['Site-uri pentru mobilă', 'care vând și la comandă.'],
      lead: 'Un catalog care îți pune produsele în valoare, cereri pentru mobilă pe măsură cu dimensiuni și finisaje și un CRM de comenzi pe care atelierul chiar îl folosește.',
      problems: [
        ['Catalog în PDF-uri și postări', 'Clienții nu pot răsfoi ușor modelele, finisajele și prețurile.'],
        ['Comenzi pe măsură cu detalii lipsă', 'Dimensiunile, materialele și culorile vin pe bucăți, în mai multe mesaje.'],
        ['Comenzi urmărite pe hârtie', 'Statusul, avansul și data livrării se pierd ușor odată ce începe producția.'],
        ['Puțină vizibilitate în Google', 'Cine caută mobilă în orașul tău găsește întâi marii retaileri.'],
      ],
      solutions: [
        ['Catalog cu filtre', 'Produse pe cameră, material, dimensiune și preț, cu poze care se încarcă repede.'],
        ['Formular pentru comenzi pe măsură', 'Dimensiuni, finisaje și poze trimise într-o singură cerere structurată.'],
        ['CRM pentru comenzi și producție', 'Fiecare comandă cu status, avans, etapa de producție și data livrării.'],
        ['Magazin online când ești pregătit', 'Plăți cu cardul, livrare și facturi pentru produsele vândute ca atare.'],
      ],
      recommend: [
        { offer: 'magazin', title: 'Magazin online', desc: 'Catalog, coș, plăți, livrare și facturare.' },
        { offer: 'crm', title: 'CRM pentru comenzi și producție', desc: 'Comenzile pe măsură urmărite de la avans la livrare.' },
      ],
      project: 'Top Climat', projectNote: 'Un magazin de aer condiționat, construit cu aceleași piese de care are nevoie un producător de mobilă: catalog cu filtre, servicii de montaj și CRM pentru comenzi și clienți.',
      faq: [
        { q: 'Clienții pot comanda mobilă pe măsură?', a: 'Da. Facem un formular de comandă cu dimensiuni, materiale, finisaje și poze, iar fiecare cerere ajunge în CRM-ul tău.' },
        { q: 'Pot importa lista de produse pe care o am?', a: 'Da, din Excel/CSV sau dintr-un sistem existent (ERP), ca să nu adaugi sute de produse de mână.' },
        { q: 'Cât costă un magazin online?', a: `Un magazin online pornește de la €${P.magazin}, fără TVA. Prețul final depinde de numărul de produse, plăți și integrări.` },
      ],
    },
    {
      key: 'ind-restaurants', name: 'Restaurante și ospitalitate', icon: 'food',
      title: 'Site-uri pentru restaurante și pensiuni, cu rezervări | webshft',
      description: 'Site-uri pentru restaurante, cafenele și pensiuni: meniu gândit pentru telefon, rezervări de mese sau camere, evenimente și vizibilitate în Google. Rapide și ușor de actualizat.',
      h1: ['Site-uri pentru restaurante', 'care umplu mesele.'],
      lead: 'Un site rapid, gândit pentru telefon, cu meniul, rezervările și evenimentele tale, ușor de actualizat și ușor de găsit în Google și pe hartă.',
      problems: [
        ['Meniu în PDF sau poză', 'Greu de citit pe telefon și invizibil pentru Google.'],
        ['Rezervări doar la telefon', 'Apeluri la ore de vârf, apeluri pierdute și mese neocupate fără confirmare.'],
        ['Informații vechi', 'Programul, prețurile și evenimentele se schimbă, dar site-ul nu.'],
        ['Turiștii nu-l pot citi', 'Un site într-o singură limbă pierde vizitatorii din străinătate.'],
      ],
      solutions: [
        ['Meniu gândit pentru telefon', 'Categorii, alergeni și prețuri, actualizate de tine din panou în câteva minute.'],
        ['Rezervări online', 'Cereri pentru mese sau camere cu dată, oră și număr de persoane, plus confirmare pe email.'],
        ['Evenimente și oferte', 'O pagină pentru evenimente, meniul zilei și oferte speciale.'],
        ['SEO local și Google Business', 'Date structurate și profil Google Business conectat, pentru căutările din apropiere.'],
      ],
      recommend: [
        { offer: 'prezentare', title: 'Site de prezentare + rezervări', desc: 'Meniu, galerie, evenimente și formular de rezervare online.' },
        { offer: 'aplicatie', title: 'Platformă de rezervări + CRM', desc: 'Pentru pensiuni și locații care gestionează camere, evenimente și plăți.' },
      ],
      project: 'Acupuncturist', projectNote: 'Un cabinet medical, nu un restaurant, dar folosește același flux de rezervare: servicii prezentate clar, recenzii și programare online.',
      faq: [
        { q: 'Pot schimba singur meniul?', a: 'Da. Preparatele, prețurile și categoriile se editează dintr-un panou simplu, fără cunoștințe tehnice.' },
        { q: 'Integrați platformele de livrare?', a: 'Putem pune linkuri către platformele pe care le folosești deja sau putem face comenzi direct pe site, după ce are sens pentru tine.' },
        { q: 'Site-ul poate fi în mai multe limbi?', a: 'Da, de exemplu în română, engleză și rusă, fiecare limbă cu SEO propriu.' },
      ],
    },
    {
      key: 'ind-beauty', name: 'Saloane de înfrumusețare', icon: 'beauty',
      title: 'Site-uri pentru saloane de înfrumusețare, cu programări online | webshft',
      description: 'Site-uri pentru saloane de înfrumusețare, frizerii și spa-uri: servicii și prețuri, programare online pe specialist, reamintiri și CRM pentru clienți. Făcute de la zero.',
      h1: ['Site-uri pentru saloane', 'cu programare online.'],
      lead: 'Clientele îți văd serviciile, prețurile și lucrările, apoi se programează la specialistul dorit, la orice oră, fără să sune.',
      problems: [
        ['Programări pe mesaje', 'Programările vin pe Instagram, WhatsApp și telefon, iar cineva trebuie să răspundă la toate.'],
        ['Clienți care nu vin', 'Fără confirmare sau reamintire, golurile din program costă bani.'],
        ['Prețuri și servicii neclare', 'Clientele pun aceleași întrebări înainte de fiecare programare.'],
        ['Istoricul clientelor pe hârtie', 'Tratamentele, preferințele și vizitele nu sunt într-un singur loc.'],
      ],
      solutions: [
        ['Programare online pe specialist', 'Serviciul, specialistul, ziua și ora, alese în câteva atingeri pe telefon.'],
        ['Reamintiri pe email sau SMS', 'Confirmare și reamintire automată înainte de fiecare programare.'],
        ['Servicii, prețuri și galerie', 'O listă de prețuri clară și poze cu lucrările, care răspund la întrebări din start.'],
        ['CRM pentru clienți', 'Vizitele, tratamentele și notițele fiecărei cliente, la vedere pentru echipă.'],
      ],
      recommend: [
        { offer: 'prezentare', title: 'Site de prezentare + programări', desc: 'Servicii, prețuri, galerie și programare online.' },
        { offer: 'crm', title: 'CRM pentru clienți și programări', desc: 'Calendar pe specialist, istoric și reamintiri.' },
      ],
      project: 'Acupuncturist', projectNote: 'Un cabinet de sănătate și terapie cu servicii, apariții în presă, recenzii de la pacienți și programare online: aceeași structură de care are nevoie un salon.',
      faq: [
        { q: 'Clientele își pot alege specialistul?', a: 'Da. Fiecare specialist poate avea serviciile și programul lui, iar clientele se programează direct la el.' },
        { q: 'Pot păstra aplicația de programări pe care o folosesc?', a: 'Da. Dacă folosești deja o aplicație de programări, o putem integra în site în loc s-o înlocuim.' },
        { q: 'Cât durează?', a: 'Un site de salon cu programare online durează de obicei 3–5 săptămâni, în funcție de conținut și de felul programărilor.' },
      ],
    },
    {
      key: 'ind-real-estate', name: 'Imobiliare', icon: 'home',
      title: 'Site-uri imobiliare cu anunțuri și CRM pentru clienți | webshft',
      description: 'Site-uri pentru agenții imobiliare: anunțuri cu filtre avansate, cereri de vizionare, CRM pentru clienți și proprietăți. Multilingve și optimizate SEO.',
      h1: ['Site-uri imobiliare', 'care transformă vizite în vizionări.'],
      lead: 'Anunțuri cu filtre rapide, cereri de vizionare care ajung direct la agentul potrivit și un CRM care urmărește fiecare client până la tranzacție.',
      problems: [
        ['Anunțuri doar pe portaluri', 'Plătești ca să fii vizibil și concurezi cu toate agențiile pe aceeași pagină.'],
        ['Anunțuri lente, greu de filtrat', 'Vizitatorii pleacă înainte să găsească proprietatea potrivită.'],
        ['Clienți pierduți între agenți', 'Cererile vin din multe surse și unele nu sunt urmărite.'],
        ['Același anunț actualizat de două ori', 'Proprietatea se actualizează manual și pe site, și pe portaluri.'],
      ],
      solutions: [
        ['Anunțuri cu filtre', 'Căutare după zonă, preț, camere și tip, cu galerii foto care se încarcă repede.'],
        ['Cereri de vizionare', 'Un clic din anunț, direct la agentul responsabil.'],
        ['CRM pentru clienți și proprietăți', 'Fiecare client cu sursă, status, notițe și dată de revenire.'],
        ['Importuri și integrări', 'Anunțuri importate dintr-un fișier sau feed, ca să nu le introduci de două ori.'],
      ],
      recommend: [
        { offer: 'aplicatie', title: 'Platformă de anunțuri + CRM', desc: 'Proprietăți, filtre, cereri de vizionare și panou pentru agenți.' },
        { offer: 'prezentare', title: 'Site de agenție', desc: 'Prezentare, proprietăți recomandate și contact, dacă pornești mai mic.' },
      ],
      project: 'Top Climat', projectNote: 'Un magazin online, nu o agenție, dar construit pe aceleași baze: catalog cu filtre și un CRM care urmărește fiecare cerere până devine comandă.',
      faq: [
        { q: 'Agenții pot adăuga singuri proprietăți?', a: 'Da. Fiecare agent are cont propriu, cu drept să adauge și să editeze anunțurile lui.' },
        { q: 'Putem importa anunțurile de pe un portal sau dintr-un fișier?', a: 'Da, acolo unde portalul oferă export sau feed. Importăm și din Excel/CSV.' },
        { q: 'Site-ul poate fi în mai multe limbi?', a: 'Da. Anunțurile și paginile pot fi în mai multe limbi, util pentru cumpărători și chiriași din străinătate.' },
      ],
    },
    {
      key: 'ind-clinics', name: 'Clinici medicale', icon: 'health',
      title: 'Site-uri pentru clinici medicale, cu programări online | webshft',
      description: 'Site-uri pentru clinici medicale și stomatologice: servicii, medici, cereri de programare online, recenzii și SEO local. Rapide, accesibile, cu grijă pentru datele pacienților.',
      h1: ['Site-uri pentru clinici', 'în care pacienții au încredere.'],
      lead: 'Prezintă clar serviciile și medicii, lasă pacienții să ceară programare online și păstrează site-ul rapid, accesibil și ușor de găsit în Google.',
      problems: [
        ['Telefonul mereu ocupat', 'Pacienții care nu reușesc să sune se programează în altă parte.'],
        ['Servicii explicate prost', 'Pacienții nu știu la ce specialist sau tratament să meargă.'],
        ['Încredere scăzută online', 'Un site învechit nu reflectă calitatea clinicii.'],
        ['Greu de găsit în zonă', 'La căutările locale apar întâi alte clinici.'],
      ],
      solutions: [
        ['Cereri de programare online', 'Pe serviciu și medic, cu confirmare pe email sau telefon.'],
        ['Servicii și profiluri de medici', 'Pagini clare pe fiecare tratament și specialist, scrise pentru pacienți.'],
        ['Accesibilitate și viteză', 'Ușor de citit pe orice telefon, accesibil (WCAG) și rapid.'],
        ['SEO local', 'Date structurate pentru clinică și medici și profil Google Business conectat.'],
      ],
      recommend: [
        { offer: 'prezentare', title: 'Site de clinică + programări', desc: 'Servicii, medici, recenzii și cereri de programare online.' },
        { offer: 'crm', title: 'CRM pentru cererile pacienților', desc: 'Programări și reveniri într-un loc, cu roluri pentru personal.' },
      ],
      project: 'Acupuncturist', projectNote: 'Un cabinet medical din Moldova: servicii, apariții în presă, recenzii de la pacienți și programare online.',
      faq: [
        { q: 'Datele pacienților sunt păstrate în siguranță?', a: 'Cererile se trimit prin HTTPS și se salvează într-o bază de date protejată, cu acces restricționat. Colectăm doar ce e necesar pentru programare.' },
        { q: 'Pacienții se pot programa la un anumit medic?', a: 'Da. Fiecare medic poate avea pagina, serviciile și disponibilitatea lui.' },
        { q: 'Puteți conecta site-ul la programul clinicii?', a: 'De multe ori da, dacă programul are un API. Verificăm asta la prima discuție.' },
      ],
    },
  ]

  return INDUSTRIES
}
