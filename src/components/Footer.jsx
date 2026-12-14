import { ABOUT_HREF, CONTACT, GOOGLE_REVIEWS, LEGAL, NAV, OFFER, OFFER_HREF, T, TERMS_HREF, WA_HREF, href } from '../data.js'
import LogoMark from './LogoMark.jsx'
import LangSwitch from './LangSwitch.jsx'
import { Arrow } from './Hero.jsx'
import { GoogleG } from './Reviews.jsx'
import { scrollTo } from '../utils.js'

const YEAR = new Date().getFullYear()

export default function Footer({ page }) {
  const F = T.footer
  return (
    <footer className="footer">
      <div className="wrap footer-top">
        <div className="footer-brand">
          <a href={href('acasa')} className="footer-mark" aria-label="webshft"><LogoMark size={40} />web<span>shft</span></a>
          <p>{F.tagline}</p>
          <span className="pill"><i className="pulse" />{T.hero.pill}</span>
          <a href={OFFER_HREF} className="btn btn-accent">{F.offer} <Arrow /></a>
          {GOOGLE_REVIEWS.writeUrl && (
            <a href={GOOGLE_REVIEWS.writeUrl} target="_blank" rel="noopener noreferrer" className="footer-rate">
              <GoogleG size={16} /> {T.reviews.rate} <span className="stars-mini" aria-hidden="true">★★★★★</span>
            </a>
          )}
        </div>
        <div>
          <span className="mono muted">{F.services}</span>
          {OFFER.types.map((t) => <a key={t.id} href={`${OFFER_HREF}?tip=${t.id}`}>{t.title}</a>)}
        </div>
        <div>
          <span className="mono muted">{F.nav}</span>
          {NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          <a href={ABOUT_HREF} rel="about">{F.about}</a>
          <a href={`${href('acasa')}#recenzii`}>{F.reviews}</a>
        </div>
        <div>
          <span className="mono muted">{F.contact}</span>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href={`tel:${CONTACT.phoneHref}`}>{CONTACT.phone}</a>
          <a href={WA_HREF} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <small className="muted">{F.reply}</small>
          <small className="muted">{F.where}</small>
          <span className="mono muted footer-sub">{F.social}</span>
          <div className="footer-social">
            <a href={CONTACT.instagram} target="_blank" rel="noreferrer">Instagram</a>
            <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={CONTACT.github} target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
      </div>
      <div className="footer-logo-wrap">
        <div className="footer-logo" aria-hidden="true">web<span>shft</span></div>
      </div>
      <div className="wrap footer-bottom mono">
        <span>
          © {YEAR} webshft · {LEGAL.name}
          {LEGAL.cui && <> · {F.cui} {LEGAL.cui}</>}
          {LEGAL.regCom && <> · {F.reg} {LEGAL.regCom}</>}
          <span className="footer-rights">. {F.rights}</span>
        </span>
        <LangSwitch page={page} />
        <a href={TERMS_HREF} rel="terms-of-service">{F.terms}</a>
        <a href="#top" onClick={(e) => scrollTo(e, '#top')}>{F.top}</a>
      </div>
    </footer>
  )
}
