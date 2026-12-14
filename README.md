# webshft

Site-ul de prezentare al studioului **webshft**, construit cu React + Vite.

## Tehnologii

- [React 19](https://react.dev) + [Vite](https://vite.dev)
- [Motion](https://motion.dev) (Framer Motion): animații, scroll, efecte magnetice
- [Lenis](https://lenis.darkroom.engineering): smooth scroll
- WebGL2 pur pentru fundalul lichid din hero (`LiquidBg.jsx`, fără biblioteci 3D)
- CSS simplu (fără framework), în `src/index.css`

## Pornire rapidă

```bash
npm install
npm run dev
```

Site-ul pornește la http://localhost:5173.

| Comandă           | Ce face                                     |
| ----------------- | ------------------------------------------- |
| `npm run dev`     | server de dezvoltare cu hot reload          |
| `npm run build`   | build de producție în `dist/`               |
| `npm run preview` | servește local build-ul din `dist/`         |
| `npm run lint`    | verifică codul cu oxlint                    |

### În WebStorm

1. **File → Open** (sau **Get from VCS**) și alege acest repo.
2. WebStorm detectează `package.json`: apasă **npm install** în notificare.
3. Deschide `package.json` și apasă ▶ lângă scriptul `dev` (sau creează o configurație *npm → dev*).

## Structura

```
src/
├── content/ro.js      ← textele în română (servicii, proiecte, FAQ, pachete...)
│   ├── content/en.js      ← aceleași texte în engleză
│   ├── site.js            ← contact și prețuri (comune ambelor limbi)
│   ├── i18n.js            ← adresele paginilor în fiecare limbă + alegerea limbii
│   ├── data.js            ← alege conținutul după limba paginii
├── index.css          ← stiluri și culori (variabile în :root)
├── App.jsx            ← ordinea secțiunilor + smooth scroll
├── utils.js
├── hooks/useMagnetic.js
└── components/
    ├── Preloader.jsx  ← ecran de încărcare
    ├── Nav.jsx        ← meniu + meniu mobil
    ├── Hero.jsx       ← titlu cu litere care reacționează la cursor
    ├── LiquidBg.jsx   ← shader WebGL (gradient lichid + linii topografice)
    ├── Scramble.jsx   ← efect de text „decodat”
    ├── Marquee.jsx    ← benzi care reacționează la scroll
    ├── Manifesto.jsx  ← text care se „aprinde” la scroll + statistici
    ├── ShiftZoom.jsx  ← zoom prin litera „I” din SHIFT
    ├── Services.jsx
    ├── Work.jsx       ← portofoliu cu scroll orizontal
    ├── Process.jsx
    ├── Pricing.jsx    ← carduri 3D cu glow
    ├── Faq.jsx
    ├── Contact.jsx    ← formular
    └── Footer.jsx
```

## De făcut

- [ ] Linkuri sociale reale în `src/site.js` (`instagram`, `linkedin` și lista `sameAs`)
- [ ] Opțional, capturi pentru proiecte: pune imaginile în `public/proiecte/` și adaugă `image: '/proiecte/x.jpg'` în `PROJECTS`
- [ ] Prețuri finale
- [ ] Formularul trimite acum prin `mailto:`. Trebuie conectat la Formspree, Resend sau un API propriu (`src/components/Contact.jsx`)
- [ ] Domeniu + deploy (Vercel, Netlify sau Hostinger)

## Pagini

Site-ul are mai multe pagini, fiecare cu propriul `index.html` (titlu și descriere pentru Google):

| Adresă | Conținut |
| --- | --- |
| `/` | hero, cifre, 3 proiecte, CRM pe scurt, servicii |
| `/servicii/` | toate serviciile + procesul |
| `/proiecte/` | toate proiectele |
| `/crm/` | CRM-ul complet (capturi, funcții, clienți) |
| `/proces/` | procesul + FAQ |
| `/preturi/` | pachetele + FAQ |
| `/contact/` | formularul de contact + FAQ |
| `/oferta/` | calculatorul de preț + FAQ |
| `/playground/` | playground: vizitatorul își face o machetă a site-ului (nume, domeniu, culori, stil, secțiuni) și o trimite în CRM |
| `/termeni/` | termeni și condiții |
| `/despre/` | despre noi + cifre + proces |

Toate folosesc `src/main.jsx`; atributul `data-page` din `index.html` alege conținutul din `src/pages.jsx`.
O pagină nouă = folder cu `index.html` + intrare în `vite.config.js` + intrare în `PAGES` + intrare în `SEO_PAGES` din `seo.js`.

## Limbi (RO / EN)

- Română la `/`, engleză la `/en/` (`/en/services/`, `/en/pricing/`, `/en/quote/`...).
- La prima vizită, scriptul din `<head>` alege limba după fusul orar al dispozitivului: România și Moldova → română, restul lumii → engleză.
- Butonul RO / EN din meniu și din footer schimbă limba și o reține (localStorage `webshft-lang`); alegerea manuală are prioritate.
- Roboții de căutare nu sunt redirecționați; găsesc ambele versiuni prin `hreflang` și `sitemap.xml`.
- Pagină nouă: o adaugi în `PATHS` (`src/i18n.js`), în `SEO_PAGES` (`seo.js`), creezi `nume/index.html` și `en/name/index.html` și le pui în `vite.config.js`.

## Pagina /oferta (calculator de preț)

Componenta este `src/components/Offer.jsx`.

- Tipurile de proiect, întrebările și funcțiile extra sunt în `OFFER` din `src/content/ro.js` și `src/content/en.js`.
- Prețul afișat vine din `PLANS` (pachetul recomandat), deci prețurile se schimbă într-un singur loc.
- Linkuri cu preselecție: `/oferta/?tip=magazin` (`landing`, `prezentare`, `magazin`, `aplicatie`) sau `/oferta/?pachet=business`.

## SEO și agenți AI

- `seo.js` (plugin Vite) adaugă la build, pe fiecare pagină: `canonical`, Open Graph, date structurate JSON-LD (ProfessionalService, WebSite, pagina, breadcrumb, servicii, proiecte, pachete, FAQ) și o listă ascunsă de linkuri pentru roboții care nu rulează JavaScript. Tot el generează `sitemap.xml`. Paginile primesc și `hreflang` (ro / en / x-default). Textele vin din `src/content/`.
- `public/robots.txt`: permite tot, declară `Content-Signal` (search=yes, ai-input=yes, ai-train=no) și sitemap-ul.
- `markdown.js`: versiunea Markdown a fiecărei pagini (`index.md`), servită agenților care cer `Accept: text/markdown`.
- `src/webmcp.js`: unelte WebMCP (`calculeaza_pret`, `lista_servicii_si_pachete`, `lista_proiecte`, `contact_webshft`) pentru agenții din browser; formularul de contact are `toolname`.
- `public/llms.txt`: rezumatul site-ului pentru asistenți AI. Actualizează-l când schimbi prețurile sau paginile.
- `public/.htaccess`: Markdown pe `Accept: text/markdown`, header `Link` către `llms.txt`, `index.md` și `sitemap.xml`, redirect `/about/` și `/terms/` (Hostinger). Dacă pe server există deja un `.htaccess`, adaugă blocul în el.
- Domeniul este în `SITE` din `seo.js` și în `robots.txt` / `llms.txt`.
