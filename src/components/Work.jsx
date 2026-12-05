import { PROJECTS, T, href } from '../data.js'

const W = T.work
import { FadeUp, Label, SeeMore, SplitLines } from './Reveal.jsx'
import { Arrow } from './Hero.jsx'

const host = (u) => new URL(u).hostname.replace(/^www\./, '')

// pe prima pagină arătăm doar primele `limit` proiecte
export default function Work({ page = false, limit }) {
  const list = limit ? PROJECTS.slice(0, limit) : PROJECTS
  return (
    <section className={`work wrap ${page ? 'page-top' : ''}`} id="proiecte">
      <div className="sec-head">
        <Label>{W.label}</Label>
        <SplitLines lines={W.title} className="h2" as={page ? 'h1' : 'h2'} />
      </div>
      <div className="work-list">
        {list.map((p, i) => (
          <FadeUp key={p.url} className={`work-row ${i % 2 ? 'rev' : ''}`}>
            <a href={p.url} target="_blank" rel="noreferrer" className="work-shot" aria-label={`${W.open} ${p.title}`}>
              <img src={p.image} alt={`${W.shot} ${p.title}`} loading="lazy" />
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
      {limit && limit < PROJECTS.length && <SeeMore href={href('proiecte')}>{W.all(PROJECTS.length)}</SeeMore>}
    </section>
  )
}
