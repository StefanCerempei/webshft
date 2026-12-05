import { OFFER, PLANS, T, href } from '../data.js'

const R = T.pricing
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
      {p.hot && <span className="plan-badge">{R.popular}</span>}
      <h3>{p.name}</h3>
      <p className="plan-for">{p.for}</p>
      <div className="plan-price"><small>{T.from}</small><b>€{p.price}</b></div>
      <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
      <a href={`${href('oferta')}?pachet=${p.name.toLowerCase()}`} className={`btn ${p.hot ? 'btn-dark' : 'btn-ghost'}`}>{R.choose} {p.name}</a>
    </FadeUp>
  )
}

export default function Pricing({ page = false }) {
  return (
    <section className={`pricing wrap ${page ? 'page-top' : ''}`} id="preturi">
      <div className="sec-head">
        <Label>{R.label}</Label>
        <SplitLines lines={R.title} className="h2" as={page ? 'h1' : 'h2'} />
      </div>
      <div className="plans">{PLANS.map((p, i) => <Plan key={p.name} p={p} i={i} />)}</div>
      <FadeUp className="price-list">
        <span className="mono muted">{R.byType}</span>
        <div>
          {OFFER.types.map((t) => (
            <a key={t.id} href={`${href('oferta')}?tip=${t.id}`}>
              <span>{t.title}</span><b>{T.from} €{t.price}</b>
            </a>
          ))}
        </div>
      </FadeUp>
      <a href={href('oferta')} className="pricing-calc">
        <span><b>{R.calcQ}</b> {R.calcText}</span>
        <span className="btn btn-accent">{R.calc} <Arrow /></span>
      </a>
      <p className="muted center small">{R.note}</p>
    </section>
  )
}
