import { PROJECTS } from '../data.js'
import { FadeUp, Label, SplitLines } from './Reveal.jsx'
import { Arrow } from './Hero.jsx'
import { scrollTo } from '../utils.js'

const host = (u) => new URL(u).hostname.replace(/^www\./, '')

export default function Work() {
  return (
    <section className="work wrap" id="proiecte">
      <div className="sec-head">
        <Label>Proiecte selectate</Label>
        <SplitLines lines={['Lucrări recente']} className="h2" />
      </div>
      <div className="work-list">
        {PROJECTS.map((p, i) => (
          <FadeUp key={p.url} className={`work-row ${i % 2 ? 'rev' : ''}`}>
            <a href={p.url} target="_blank" rel="noreferrer" className="work-shot" aria-label={`Deschide ${p.title}`}>
              <img src={p.image} alt={`Captură ${p.title}`} loading="lazy" />
            </a>
            <div className="work-text">
              <span className="work-num mono">{String(i + 1).padStart(2, '0')}</span>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="tags"><span>{p.type}</span><span>{p.place}</span></div>
              <a href={p.url} target="_blank" rel="noreferrer" className="work-link">{host(p.url)} <Arrow /></a>
            </div>
          </FadeUp>
        ))}
      </div>
      <FadeUp className="work-cta">
        <span>Proiectul tău poate fi <em>următorul.</em></span>
        <a href="#contact" className="btn btn-accent btn-lg" onClick={(e) => scrollTo(e, '#contact')}>Hai să vorbim <Arrow /></a>
      </FadeUp>
    </section>
  )
}
