import { PLANS } from '../data.js'
import { FadeUp, Label, SplitLines } from './Reveal.jsx'
import { scrollTo } from '../utils.js'

function Plan({ p, i }) {
  // glow care urmărește cursorul
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  const choose = (e) => {
    const msg = document.getElementById('f-msg')
    if (msg) msg.value = `Sunt interesat de pachetul ${p.name}. `
    scrollTo(e, '#contact')
  }

  return (
    <FadeUp className={`plan ${p.hot ? 'hot' : ''}`} delay={i * 0.08} onMouseMove={move}>
      {p.hot && <span className="plan-badge">Cel mai ales</span>}
      <h3>{p.name}</h3>
      <p className="plan-for">{p.for}</p>
      <div className="plan-price"><small>de la</small><b>€{p.price}</b></div>
      <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
      <a href="#contact" className={`btn ${p.hot ? 'btn-dark' : 'btn-ghost'}`} onClick={choose}>Alege {p.name}</a>
    </FadeUp>
  )
}

export default function Pricing() {
  return (
    <section className="pricing wrap" id="preturi">
      <div className="sec-head">
        <Label>Prețuri</Label>
        <SplitLines lines={['Pachete clare,', 'pentru orice etapă.']} className="h2" />
      </div>
      <div className="plans">{PLANS.map((p, i) => <Plan key={p.name} p={p} i={i} />)}</div>
      <p className="muted center small">Prețuri de pornire, fără TVA. Mentenanță lunară de la €39/lună.</p>
    </section>
  )
}
