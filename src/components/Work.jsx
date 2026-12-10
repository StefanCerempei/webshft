import { PROJECTS, T, href } from '../data.js'

const W = T.work
import { FadeUp, Label, SplitLines } from './Reveal.jsx'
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
              <div className="tags"><span>{p.type}</span><span>{p.place}</span>{p.tech?.map((t) => <span key={t} className="tag-tech">{t}</span>)}</div>
              {p.highlights && (
                <div className="work-speed work-glance">
                  <span className="mono">{T.work.glance}</span>
                  <ul>{p.highlights.map(([v, l]) => <li key={v}><b>{v}</b><span>{l}</span></li>)}</ul>
                </div>
              )}
              {p.speed && (
                <a href={p.speed.url} target="_blank" rel="noopener noreferrer" className="work-speed">
                  <span className="mono">{T.work.speed}</span>
                  <span className="work-speed-scores">{p.speed.scores.map((v, i) => <b key={i}>{v}</b>)}</span>
                </a>
              )}
              <a href={p.url} target="_blank" rel="noreferrer" className="work-link">{host(p.url)} <Arrow /></a>
            </div>
          </FadeUp>
        ))}
      </div>
      {limit && limit < PROJECTS.length && <WorkMore rest={PROJECTS.slice(limit)} />}
    </section>
  )
}

// Cardul „Vezi mai multe proiecte”: capturile proiectelor ascunse, în evantai; la hover se umple cu verde
function WorkMore({ rest }) {
  const shots = rest.slice(-3)
  return (
    <FadeUp className="work-more-wrap">
      <a href={href('proiecte')} className="work-more">
        <div className="wm-stack" aria-hidden="true">
          {shots.map((p, i) => (
            <img key={p.url} src={p.image} alt="" loading="lazy" style={{ '--i': i - (shots.length - 1) / 2 }} />
          ))}
        </div>
        <div className="wm-text">
          <span className="mono wm-count">{W.more(rest.length)}</span>
          <span className="wm-title">{W.all()}</span>
          <span className="mono wm-names">{rest.map((p) => p.title).join(' · ')}</span>
        </div>
        <span className="wm-go" aria-hidden="true"><Arrow /></span>
      </a>
    </FadeUp>
  )
}
