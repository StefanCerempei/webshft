import { ABOUT_HREF, CONTACT, NAV, TERMS_HREF } from '../data.js'
import { scrollTo } from '../utils.js'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-top">
        <div>
          <span className="mono muted">Navigare</span>
          {NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          <a href="/oferta/">Calculează prețul</a>
          <a href={ABOUT_HREF} rel="about">Despre noi</a>
        </div>
        <div>
          <span className="mono muted">Contact</span>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href={`tel:${CONTACT.phoneHref}`}>{CONTACT.phone}</a>
        </div>
        <div>
          <span className="mono muted">Social</span>
          <a href={CONTACT.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
      <div className="footer-logo-wrap">
        <div className="footer-logo" aria-hidden="true">web<span>shft</span></div>
      </div>
      <div className="wrap footer-bottom mono">
        <span>© {YEAR} webshft</span>
        <a href={TERMS_HREF} rel="terms-of-service">Termeni și condiții</a>
        <a href="#top" onClick={(e) => scrollTo(e, '#top')}>↑ Înapoi sus</a>
      </div>
    </footer>
  )
}
