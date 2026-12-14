import { useLayoutEffect, useRef, useState } from 'react'
import { PLAYGROUND } from '../data.js'
import { SECTION_ORDER, STYLES, domain, hsl, theme } from '../mockup.js'

// Macheta din playground: un mini-site desenat doar din CSS, după alegerile vizitatorului.
// E randată la lățimea unui ecran real (1200 px desktop, 390 px telefon) și micșorată cu `Scaled`.

const YEAR = new Date().getFullYear()

// ---------- micșorare la lățimea containerului ----------
export function Scaled({ width, children, className }) {
  const outer = useRef(null)
  const inner = useRef(null)
  const [box, setBox] = useState({ s: 0, h: 0 })
  useLayoutEffect(() => {
    const measure = () => {
      if (!outer.current || !inner.current) return
      const s = Math.min(1, outer.current.clientWidth / width)
      setBox({ s, h: inner.current.offsetHeight * s })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(outer.current); ro.observe(inner.current)
    return () => ro.disconnect()
  }, [width])
  return (
    <div ref={outer} className={className} style={{ position: 'relative', height: box.h, overflow: 'hidden' }}>
      <div ref={inner} style={{ width, position: 'absolute', top: 0, left: 0, transform: `scale(${box.s})`, transformOrigin: '0 0', visibility: box.s ? 'visible' : 'hidden' }}>
        {children}
      </div>
    </div>
  )
}

// ---------- bucăți din machetă ----------
const ICONS = [
  <path key="a" d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z" />,
  <path key="b" d="M4 12a8 8 0 1 0 16 0 8 8 0 1 0-16 0M12 7v5l3 2" />,
  <path key="c" d="M5 12l4 4 10-10" />,
]
function Icon({ i }) {
  return (
    <span className="mk-ico"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{ICONS[i % 3]}</svg></span>
  )
}

function Logo({ name }) {
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase() || 'W'
  return <span className="mk-logo"><i>{initials}</i><b>{name}</b></span>
}

// „fotografie” abstractă: degradeuri și forme în nuanțe ale culorii alese
function Photo({ color, seed = 0, className = '' }) {
  const [h, s, l] = hsl(color)
  // nuanțe apropiate de culoarea aleasă, ca „pozele” să pară din aceeași identitate vizuală
  const shift = [0, 14, -12, 22, -20, 8][seed % 6]
  const a = `hsl(${(h + shift + 360) % 360} ${Math.max(30, s * 0.85)}% ${Math.min(66, Math.max(40, l))}%)`
  const b = `hsl(${(h + shift + 18 + 360) % 360} ${Math.max(25, s * 0.6)}% ${Math.min(88, l + 24)}%)`
  const c = `hsl(${(h + shift - 16 + 360) % 360} ${Math.max(22, s * 0.75)}% ${Math.max(16, l - 22)}%)`
  return (
    <div className={`mk-photo ${className}`} style={{ background: `radial-gradient(circle at ${30 + seed * 9}% ${35 + seed * 5}%, ${b}, transparent 55%), linear-gradient(${130 + seed * 25}deg, ${a}, ${c})` }}>
      <i style={{ background: b }} /><i style={{ background: c }} />
    </div>
  )
}

const Btn = ({ children, ghost }) => <span className={`mk-btn ${ghost ? 'ghost' : ''}`}>{children}</span>
const Head = ({ children, kicker }) => (
  <div className="mk-head">{kicker && <small>{kicker}</small>}<h3>{children}</h3></div>
)

function Stars() {
  return <span className="mk-stars" aria-hidden="true">★★★★★</span>
}

// ---------- macheta ----------
export default function Mockup({ cfg, device = 'desktop' }) {
  const M = PLAYGROUND.mock
  const ind = PLAYGROUND.industries.find((i) => i.id === cfg.industry) ?? PLAYGROUND.industries[0]
  const st = STYLES[cfg.style] ?? STYLES.modern
  const name = cfg.name.trim() || ind.name
  const tagline = cfg.tagline.trim() || ind.sub
  const has = (k) => cfg.sections.includes(k)
  const mobile = device === 'mobile'

  const style = {
    ...theme(cfg.color, cfg.mode),
    '--mk-head': st.head, '--mk-weight': st.weight, '--mk-track': st.track, '--mk-r': `${st.radius}px`, '--mk-btn-r': `${st.btn}px`,
  }

  const blocks = {
    servicii: (
      <section className="mk-sec" key="servicii">
        <Head kicker={PLAYGROUND.sectionNames.servicii}>{ind.cta2}</Head>
        <div className="mk-grid3">
          {ind.services.map(([t, d], i) => (
            <div className="mk-card" key={t}><Icon i={i} /><b>{t}</b><p>{d}</p><span className="mk-link">{M.more} →</span></div>
          ))}
        </div>
      </section>
    ),
    despre: (
      <section className="mk-sec mk-about" key="despre">
        <Photo color={cfg.color} seed={2} className="mk-about-ph" />
        <div>
          <Head kicker={M.aboutTitle}>{name}</Head>
          <p className="mk-p">{M.aboutText(name)}</p>
          <div className="mk-stats">{M.stats.map(([n, l]) => <div key={l}><b>{n}</b><small>{l}</small></div>)}</div>
        </div>
      </section>
    ),
    produse: (
      <section className="mk-sec" key="produse">
        <Head kicker={PLAYGROUND.sectionNames.produse}>{M.productsTitle}</Head>
        <div className="mk-grid4">
          {ind.products.map(([t, p], i) => (
            <div className="mk-prod" key={t}>
              <Photo color={cfg.color} seed={i + 1} />
              <b>{t}</b><span className="mk-price">{p}</span>
              <Btn>{M.add}</Btn>
            </div>
          ))}
        </div>
      </section>
    ),
    galerie: (
      <section className="mk-sec" key="galerie">
        <Head kicker={PLAYGROUND.sectionNames.galerie}>{M.galleryTitle}</Head>
        <div className="mk-gallery">{[0, 1, 2, 3, 4, 5].map((i) => <Photo key={i} color={cfg.color} seed={i} />)}</div>
      </section>
    ),
    preturi: (
      <section className="mk-sec mk-tinted" key="preturi">
        <Head kicker={PLAYGROUND.sectionNames.preturi}>{M.pricesTitle}</Head>
        <div className="mk-grid3">
          {ind.prices.map(([t, p], i) => (
            <div className={`mk-card mk-plan ${i === 1 ? 'hot' : ''}`} key={t}>
              {i === 1 && <span className="mk-badge">{M.popular}</span>}
              <small>{t}</small><b className="mk-big">{p}</b>
              <Btn ghost={i !== 1}>{ind.cta}</Btn>
            </div>
          ))}
        </div>
      </section>
    ),
    programare: (
      <section className="mk-sec mk-book" key="programare">
        <div>
          <Head kicker={PLAYGROUND.sectionNames.programare}>{M.bookTitle}</Head>
          <p className="mk-p">{M.bookPick}</p>
        </div>
        <div className="mk-card mk-book-card">
          <div className="mk-days">{M.days.map((d, i) => <span key={d} className={i === 1 ? 'on' : ''}><small>{d}</small><b>{14 + i}</b></span>)}</div>
          <div className="mk-slots">{['09:00', '10:30', '12:00', '14:00', '15:30', '17:00'].map((t, i) => <span key={t} className={i === 3 ? 'on' : ''}>{t}</span>)}</div>
          <Btn>{M.bookBtn}</Btn>
        </div>
      </section>
    ),
    recenzii: (
      <section className="mk-sec" key="recenzii">
        <Head kicker="Google · 4.9 ★">{M.reviewsTitle}</Head>
        <div className="mk-grid3">
          {M.reviews.map(([who, txt]) => (
            <div className="mk-card mk-rev" key={who}><Stars /><p>„{txt}”</p><b><i>{who[0]}</i>{who}</b></div>
          ))}
        </div>
      </section>
    ),
    contact: (
      <section className="mk-sec mk-contact mk-tinted" key="contact">
        <div>
          <Head kicker={M.contact}>{M.contactTitle}</Head>
          <p className="mk-p">{M.address}<br />+40 700 000 000<br />hello@{domain(name)}</p>
          <div className="mk-map"><i /></div>
        </div>
        <div className="mk-card mk-form">
          <span className="mk-field">{M.fname}</span><span className="mk-field">{M.email}</span><span className="mk-field tall">{M.message}</span>
          <Btn>{M.send}</Btn>
        </div>
      </section>
    ),
  }

  return (
    <div className={`mk mk-${cfg.style} ${mobile ? 'mk-mobile' : ''} ${st.upper ? 'mk-upper' : ''}`} style={style}>
      <header className="mk-nav">
        <Logo name={name} />
        {mobile
          ? <span className="mk-burger"><i /><i /><i /></span>
          : <><nav>{ind.nav.map((n) => <span key={n}>{n}</span>)}</nav><Btn>{ind.cta}</Btn></>}
      </header>

      <section className={`mk-hero ${cfg.hero === 'center' ? 'center' : 'split'}`}>
        <div className="mk-hero-text">
          <span className="mk-pill"><i />{ind.label}</span>
          <h1>{ind.head}</h1>
          <p>{tagline}</p>
          <div className="mk-btns"><Btn>{ind.cta}</Btn><Btn ghost>{ind.cta2}</Btn></div>
        </div>
        {cfg.hero === 'center'
          ? <div className="mk-hero-strip">{[0, 1, 2].map((i) => <Photo key={i} color={cfg.color} seed={i + 3} />)}</div>
          : (
            <div className="mk-hero-vis">
              <Photo color={cfg.color} seed={0} className="mk-hero-ph" />
              <div className="mk-float"><Stars /><b>4.9</b><small>Google</small></div>
            </div>
          )}
      </section>

      {SECTION_ORDER.filter(has).map((k) => blocks[k])}

      <footer className="mk-foot">
        <Logo name={name} />
        <small>© {YEAR} {name}. {M.rights}</small>
      </footer>
    </div>
  )
}
