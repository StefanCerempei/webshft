import Nav from './components/Nav.jsx'
import Offer from './components/Offer.jsx'
import Faq from './components/Faq.jsx'
import Footer from './components/Footer.jsx'
import { useLenis } from './utils.js'

export default function OfferApp() {
  useLenis()
  return (
    <>
      <Nav home={false} />
      <main>
        <Offer />
        <Faq />
      </main>
      <Footer home={false} />
    </>
  )
}
