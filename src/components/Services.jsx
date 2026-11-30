import { SERVICES } from '../data.js'
import { FadeUp, Label, SplitLines } from './Reveal.jsx'

export default function Services() {
  return (
    <section className="services wrap" id="servicii">
      <div className="sec-head">
        <Label>Servicii</Label>
        <SplitLines lines={['Tot ce-ți trebuie', 'ca să ieși în față.']} className="h2" />
      </div>
      <div className="service-grid">
        {SERVICES.map((s, i) => (
          <FadeUp key={s.title} className="service-card" delay={(i % 3) * 0.06} style={{ '--c': s.color }}>
            <span className="service-num mono">0{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            <div className="tags">{s.tags.map((t) => <span key={t}>{t}</span>)}</div>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
