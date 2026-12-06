import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import WhatsApp from './components/WhatsApp.jsx'
import CtaBand from './components/CtaBand.jsx'
import { PAGES } from './pages.jsx'
import { useLenis } from './utils.js'

export default function App({ page }) {
  useLenis()
  const p = PAGES[page] ?? PAGES.acasa
  return (
    <>
      <Nav page={page} />
      <main>
        <p.body />
        {p.cta !== false && <CtaBand />}
      </main>
      <Footer page={page} />
      <WhatsApp />
    </>
  )
}
