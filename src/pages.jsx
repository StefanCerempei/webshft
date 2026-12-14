import Marquee from './components/Marquee.jsx'
import Manifesto from './components/Manifesto.jsx'
import Services from './components/Services.jsx'
import Work from './components/Work.jsx'
import Crm from './components/Crm.jsx'
import Process from './components/Process.jsx'
import Pricing from './components/Pricing.jsx'
import Faq from './components/Faq.jsx'
import Contact from './components/Contact.jsx'
import Offer from './components/Offer.jsx'
import Terms from './components/Terms.jsx'
import About from './components/About.jsx'
import Reviews from './components/Reviews.jsx'
import Playground from './components/Playground.jsx'
import PlaygroundTeaser from './components/PlaygroundTeaser.jsx'

// Conținutul fiecărei pagini. Cheia = data-page din index.html-ul paginii.
// `cta: false` ascunde banda de final „Calculează prețul / Hai să vorbim”.
export const PAGES = {
  // hero-ul paginii principale e static, înaintea aplicației (vezi src/hero-html.js)
  acasa: { body: () => <><Marquee /><Manifesto /><Reviews /><Work limit={3} /><PlaygroundTeaser /><Crm /><Services /></> },
  servicii: { body: () => <><Services page /><Process /></> },
  proiecte: { body: () => <Work page /> },
  crm: { body: () => <Crm page /> },
  proces: { body: () => <><Process page /><Faq /></> },
  preturi: { body: () => <><Pricing page /><Faq /></> },
  contact: { body: () => <><Contact page /><Reviews /><Faq /></>, cta: false },
  oferta: { body: () => <><Offer /><Faq /></>, cta: false },
  playground: { body: () => <Playground />, cta: false },
  termeni: { body: () => <Terms /> },
  despre: { body: () => <><About /><Manifesto /><Reviews /><Process /></> },
}
