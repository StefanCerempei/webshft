import { PROJECTS } from '../data.js'
import { FadeUp, Label, SplitLines } from './Reveal.jsx'
import { Arrow } from './Hero.jsx'

const host = (u) => new URL(u).hostname.replace(/^www\./, '')

function Mock({ p }) {
  return (
    <div className="mock">
      <div className="mock-bar"><i /><i /><i /><span>{host(p.url)}</span></div>
      {p.image ? <img className="mock-shot" src={p.image} alt={`Captură ${p.title}`} loading="lazy" /> : (
      <div className="mock-body">
        <div className="mock-nav"><b>{p.title}</b><span /><span /><span /></div>
        <div className="mock-hero"><i className="t1" /><i className="t2" /><i className="btn" /></div>
        <div className="mock-cards"><i /><i /><i /></div>
      </div>
      )}
    </div>
  )
}

export default function Work() {
  return (
    <section className="work wrap" id="proiecte">
      <div className="sec-head">
        <Label>Proiecte selectate</Label>
        <SplitLines lines={['Lucrări recente']} className="h2" />
      </div>
      <div className="work-grid">
        {PROJECTS.map((p, i) => (
          <FadeUp key={p.url} delay={(i % 2) * 0.06}>
            <a href={p.url} target="_blank" rel="noreferrer" className="work-card">
              <div className="work-media" style={{ '--from': p.from, '--to': p.to }}>
                <Mock p={p} />
              </div>
              <div className="work-info">
                <h3>{p.title}</h3>
                <span className="mono muted">{p.type} · {p.place}</span>
                <Arrow />
              </div>
            </a>
          </FadeUp>
        ))}
        <FadeUp>
          <a href="#contact" className="work-card work-next">
            <span>Proiectul tău poate fi <em>următorul</em> →</span>
          </a>
        </FadeUp>
      </div>
    </section>
  )
}
