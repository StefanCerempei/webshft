import { MAINTENANCE_FROM, OFFER, PLANS } from '../data.js'
import { FadeUp, Label, SplitLines } from './Reveal.jsx'
import { Arrow } from './Hero.jsx'

function Plan({ p, i }) {
  // glow care urmărește cursorul
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <FadeUp className={`plan ${p.hot ? 'hot' : ''}`} delay={i * 0.08} onMouseMove={move}>
      {p.hot && <span className="plan-badge">Cel mai ales</span>}
      <h3>{p.name}</h3>
      <p className="plan-for">{p.for}</p>
      <div className="plan-price"><small>de la</small><b>€{p.price}</b></div>
      <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
      <a href={`/oferta/?pachet=${p.name.toLowerCase()}`} className={`btn ${p.hot ? 'btn-dark' : 'btn-ghost'}`}>Alege {p.name}</a>
    </FadeUp>
  )
}

export default function Pricing({ page = false }) {
  return (
    <section className={`pricing wrap ${page ? 'page-top' : ''}`} id="preturi">
      <div className="sec-head">
        <Label>Prețuri</Label>
        <SplitLines lines={['Pachete clare,', 'pentru orice etapă.']} className="h2" as={page ? 'h1' : 'h2'} />
      </div>
      <div className="plans">{PLANS.map((p, i) => <Plan key={p.name} p={p} i={i} />)}</div>
      <FadeUp className="price-list">
        <span className="mono muted">Prețuri de pornire pe tip de proiect</span>
        <div>
          {OFFER.types.map((t) => (
            <a key={t.id} href={`/oferta/?tip=${t.id}`}>
              <span>{t.title}</span><b>de la €{t.price}</b>
            </a>
          ))}
        </div>
      </FadeUp>
      <a href="/oferta/" className="pricing-calc">
        <span><b>Nu știi ce pachet ți se potrivește?</b> Alege ce îți trebuie și vezi prețul în mai puțin de un minut.</span>
        <span className="btn btn-accent">Calculează prețul <Arrow /></span>
      </a>
      <p className="muted center small">Prețuri de pornire, fără TVA. Mentenanță lunară de la €{MAINTENANCE_FROM}/lună.</p>
    </section>
  )
}
