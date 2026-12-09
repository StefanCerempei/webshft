import { useEffect, useState } from 'react'
import { AnimatePresence, m, useMotionValueEvent, useScroll } from 'motion/react'
import { CONTACT, NAV, OFFER_HREF, T, href } from '../data.js'
import LogoMark from './LogoMark.jsx'
import LangSwitch from './LangSwitch.jsx'

const N = T.nav

const ease = [0.22, 1, 0.36, 1]

// pagina curentă, ca să o marcăm în meniu
const isActive = (href) => typeof window !== 'undefined' && window.location.pathname.replace(/\/?$/, '/') === href

export default function Nav({ page }) {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(v > prev && v > 400 && !open)
    setScrolled(v > 40)
  })

  // cu meniul deschis: fără scroll pe fundal, Escape îl închide
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    window.__lenis?.stop()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
      window.__lenis?.start()
    }
  }, [open])

  const onOffer = page === 'oferta'

  return (
    <>
      <m.header
        className={`nav ${scrolled ? 'scrolled' : ''}`}
        animate={{ y: hidden ? '-110%' : '0%' }}
        transition={{ duration: 0.5, ease }}
      >
        <a href={href('acasa')} className="logo"><LogoMark />web<span>shft</span></a>
        <nav className="nav-links" aria-label={N.menu}>
          {NAV.filter((n) => n.desktop !== false).map((n) => (
            <a key={n.href} href={n.href} className={isActive(n.href) ? 'active' : ''} aria-current={isActive(n.href) ? 'page' : undefined}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="nav-right">
          <LangSwitch page={page} className="nav-lang" />
          {onOffer
            ? <a href={href('contact')} className="btn btn-accent nav-cta">{N.talk}</a>
            : <a href={OFFER_HREF} className="btn btn-accent nav-cta">{N.offer}</a>}
        </div>
        <button className="burger" aria-label={N.open} aria-expanded={open} onClick={() => setOpen(true)}>
          <i /><i />
        </button>
      </m.header>

      <AnimatePresence>
        {open && (
          <m.div
            className="mobile-menu" role="dialog" aria-modal="true" aria-label={N.menu}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease }}
          >
            <div className="mm-top">
              <a href={href('acasa')} className="logo"><LogoMark />web<span>shft</span></a>
              <button className="mm-close" aria-label={N.close} onClick={() => setOpen(false)}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>

            <m.a
              href={OFFER_HREF} className="mm-offer"
              initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.05, duration: 0.5, ease }}
            >
              <span><small className="mono">{N.offerHint}</small>{N.offer}</span>
              <i aria-hidden="true">→</i>
            </m.a>

            <nav className="mm-links">
              {[{ href: href('acasa'), label: N.home }, ...NAV].map((n, i) => (
                <m.a
                  key={n.href} href={n.href}
                  className={isActive(n.href) ? 'active' : ''} aria-current={isActive(n.href) ? 'page' : undefined}
                  initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 + i * 0.04, duration: 0.5, ease }}
                >
                  {n.label}<span aria-hidden="true">→</span>
                </m.a>
              ))}
            </nav>

            <div className="mm-foot">
              <LangSwitch page={page} className="mm-lang" />
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              <a href={`tel:${CONTACT.phoneHref}`}>{CONTACT.phone}</a>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}
