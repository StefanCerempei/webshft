import Marquee from './components/Marquee.jsx'
import Manifesto from './components/Manifesto.jsx'
import Services from './components/Services.jsx'
import Work from './components/Work.jsx'
import Crm from './components/Crm.jsx'
import Process from './components/Process.jsx'
import Pricing from './components/Pricing.jsx'
import Faq, { ListFaq } from './components/Faq.jsx'
import Contact from './components/Contact.jsx'
import Offer from './components/Offer.jsx'
import Terms from './components/Terms.jsx'
import About from './components/About.jsx'
import Estimator from './components/Estimator.jsx'
import Inquiry from './components/Inquiry.jsx'
import Consult, { AfterContact, AuditPage, BookCall } from './components/Audit.jsx'
import { IndustryGrid, IndustryPage } from './components/Industries.jsx'
import { G, INDUSTRIES } from './data.js'

// Conținutul fiecărei pagini. Cheia = data-page din index.html-ul paginii.
// `cta: false` ascunde banda de final „Calculează prețul / Hai să vorbim”.
export const PAGES = {
  // hero-ul paginii principale e static, înaintea aplicației (vezi src/hero-html.js)
  acasa: {
    body: () => <><Marquee /><Manifesto /><Work limit={3} /><Estimator /><Crm /><Services /><IndustryGrid /><Process /><Consult /><Inquiry /><Faq /></>,
    cta: false,
  },
  servicii: { body: () => <><Services page /><Process /></> },
  proiecte: { body: () => <Work page /> },
  crm: { body: () => <Crm page /> },
  proces: { body: () => <><Process page /><Faq /></> },
  preturi: { body: () => <><Pricing page /><Estimator compact /><Faq /></> },
  contact: { body: () => <><Contact page /><section className="wrap contact-more"><BookCall /><AfterContact /></section><Faq /></>, cta: false },
  oferta: { body: () => <><Offer /><Faq /></>, cta: false },
  termeni: { body: () => <Terms /> },
  despre: { body: () => <><About /><Manifesto /><Process /></> },
  audit: { body: () => <><AuditPage /><ListFaq items={G.audit.faq} title={[G.audit.page]} /></> },
  industrii: { body: () => <><IndustryGrid page /><Process /></> },
  // o pagină pentru fiecare industrie (src/content/growth-*.js)
  ...Object.fromEntries(INDUSTRIES.map((x) => [x.key, { body: () => <IndustryPage id={x.key} />, cta: false }])),
}
