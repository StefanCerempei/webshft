import { useState } from 'react'
import { CRM } from '../data.js'
import { FadeUp, Label, SplitLines } from './Reveal.jsx'
import { Arrow } from './Hero.jsx'
import { scrollTo } from '../utils.js'

function CrmShowcase() {
  const { name, url, shots } = CRM.showcase
  const [active, setActive] = useState(0)
  return (
    <FadeUp>
      <div className="crm-tabs" role="tablist" aria-label={`Capturi ${name}`}>
        {shots.map((s, i) => (
          <button key={s.src} type="button" role="tab" aria-selected={i === active} onClick={() => setActive(i)}>
            {s.label}
          </button>
        ))}
        <span className="crm-live mono">{name}, în folosință</span>
      </div>
      <div className="crm-showcase">
        <div className="crm-bar" aria-hidden="true">
          <i /><i /><i /><span className="mono">{new URL(url).host}</span>
        </div>
        <div className="crm-screen">
          {shots.map((s, i) => (
            <img key={s.src} src={s.src} alt={s.alt} loading="lazy" className={i === active ? 'on' : ''} aria-hidden={i !== active} />
          ))}
        </div>
      </div>
    </FadeUp>
  )
}

export default function Crm() {
  const choose = (e) => {
    const msg = document.getElementById('f-msg')
    if (msg && !msg.value) msg.value = 'Vreau un CRM pentru afacerea mea. '
    scrollTo(e, '#contact')
  }

  return (
    <section className="crm wrap" id="crm">
      <div className="crm-head">
        <div>
          <Label>CRM la comandă</Label>
          <SplitLines lines={['Un CRM făcut pe', 'măsura afacerii tale.']} className="h2" />
        </div>
        <FadeUp as="p" className="crm-lead">
          Nu te adaptezi tu la un program generic. Construim CRM-ul în jurul felului în care lucrezi:
          clienți, comenzi, echipă și rapoarte, într-un singur loc.
        </FadeUp>
      </div>

      <CrmShowcase />

      <div className="crm-features">
        {CRM.features.map((f, i) => (
          <FadeUp key={f.title} className="crm-feature" delay={(i % 3) * 0.06}>
            <span className="mono">0{i + 1}</span>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </FadeUp>
        ))}
      </div>

      <FadeUp className="crm-proof">
        <div>
          <span className="mono muted">Deja în folosință la</span>
          <div className="crm-clients">
            {CRM.clients.map((c) => (
              <a key={c.url} href={c.url} target="_blank" rel="noreferrer">{c.name} <Arrow /></a>
            ))}
          </div>
        </div>
        <a href="#contact" className="btn btn-accent btn-lg" onClick={choose}>Vreau un CRM <Arrow /></a>
      </FadeUp>
    </section>
  )
}
