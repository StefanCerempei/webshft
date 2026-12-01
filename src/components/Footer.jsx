import { CONTACT, NAV } from '../data.js'
import { homeHref, scrollTo } from '../utils.js'

const YEAR = new Date().getFullYear()

export default function Footer({ home = true }) {
  return (
    <footer className="footer">
      <div className="wrap footer-top">
        <div>
          <span className="mono muted">Navigare</span>
          {NAV.map((n) => <a key={n.href} href={homeHref(n.href, home)} onClick={(e) => scrollTo(e, homeHref(n.href, home))}>{n.label}</a>)}
          <a href="/oferta/">Calculează prețul</a>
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
        <span>Făcut cu ♥ și mult cod</span>
        <a href="#top" onClick={(e) => scrollTo(e, '#top')}>↑ Înapoi sus</a>
      </div>
    </footer>
  )
}
