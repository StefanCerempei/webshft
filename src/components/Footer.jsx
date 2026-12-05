import { ABOUT_HREF, CONTACT, NAV, OFFER_HREF, T, TERMS_HREF } from '../data.js'
import LangSwitch from './LangSwitch.jsx'
import { scrollTo } from '../utils.js'

const YEAR = new Date().getFullYear()

export default function Footer({ page }) {
  const F = T.footer
  return (
    <footer className="footer">
      <div className="wrap footer-top">
        <div>
          <span className="mono muted">{F.nav}</span>
          {NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          <a href={OFFER_HREF}>{F.offer}</a>
          <a href={ABOUT_HREF} rel="about">{F.about}</a>
        </div>
        <div>
          <span className="mono muted">{F.contact}</span>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href={`tel:${CONTACT.phoneHref}`}>{CONTACT.phone}</a>
        </div>
        <div>
          <span className="mono muted">{F.social}</span>
          <a href={CONTACT.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
      <div className="footer-logo-wrap">
        <div className="footer-logo" aria-hidden="true">web<span>shft</span></div>
      </div>
      <div className="wrap footer-bottom mono">
        <span>© {YEAR} webshft</span>
        <LangSwitch page={page} />
        <a href={TERMS_HREF} rel="terms-of-service">{F.terms}</a>
        <a href="#top" onClick={(e) => scrollTo(e, '#top')}>{F.top}</a>
      </div>
    </footer>
  )
}
