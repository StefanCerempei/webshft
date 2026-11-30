import { CRM } from '../data.js'
import { FadeUp, Label, SplitLines } from './Reveal.jsx'
import { Arrow } from './Hero.jsx'
import { scrollTo } from '../utils.js'

// Ilustrație provizorie: se înlocuiește cu o captură reală (CRM.image)
function CrmMock() {
  return (
    <div className="crm-mock" aria-hidden="true">
      <div className="crm-mock-side">
        <b>CRM</b>
        {['Dashboard', 'Comenzi', 'Clienți', 'Calendar', 'Rapoarte'].map((t, i) => (
          <span key={t} className={i === 0 ? 'on' : ''}>{t}</span>
        ))}
      </div>
      <div className="crm-mock-main">
        <div className="crm-mock-kpis">
          {['Comenzi noi', 'În lucru', 'Finalizate'].map((t) => (
            <div key={t}><small>{t}</small><i /></div>
          ))}
        </div>
        <div className="crm-mock-chart">
          {[40, 65, 50, 80, 60, 90, 75].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}
        </div>
        <div className="crm-mock-rows">
          {[0, 1, 2, 3].map((i) => <div key={i}><i /><i /><em /></div>)}
        </div>
      </div>
    </div>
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

      <FadeUp className="crm-showcase">
        {CRM.image ? <img src={CRM.image} alt="Captură CRM" loading="lazy" /> : <CrmMock />}
      </FadeUp>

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
