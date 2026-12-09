import { useState } from 'react'
import { PROJECTS, T, href } from '../data.js'

const W = T.work
import { FadeUp, Label, SplitLines } from './Reveal.jsx'
import { Arrow } from './Hero.jsx'

const host = (u) => new URL(u).hostname.replace(/^www\./, '')

// pe prima pagină arătăm doar primele `limit` proiecte
export default function Work({ page = false, limit }) {
  // pe pagina Proiecte: filtre pe categorie (cat din src/content/*.js) și detalii de studiu de caz
  const [cat, setCat] = useState('all')
  const all = limit ? PROJECTS.slice(0, limit) : PROJECTS
  const list = page && cat !== 'all' ? all.filter((p) => p.cat?.includes(cat)) : all
  return (
    <section className={`work wrap ${page ? 'page-top' : ''}`} id="proiecte">
      <div className="sec-head">
        <Label>{W.label}</Label>
        <SplitLines lines={W.title} className="h2" as={page ? 'h1' : 'h2'} />
      </div>
      {page && (
        <div className="work-filters chips" role="group" aria-label={W.filterLabel}>
          {W.filters.map(([id, label]) => {
            const n = id === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.cat?.includes(id)).length
            return (
              <button key={id} type="button" className={cat === id ? 'on' : ''} aria-pressed={cat === id} onClick={() => setCat(id)}>
                {label} <small>{n}</small>
              </button>
            )
          })}
        </div>
      )}
      {list.length === 0 && <p className="muted">{W.none}</p>}
      <div className="work-list">
        {list.map((p, i) => (
          <FadeUp key={p.url} className={`work-row ${i % 2 ? 'rev' : ''}`} as="article">
            <a href={p.url} target="_blank" rel="noreferrer" className="work-shot" aria-label={`${W.open} ${p.title}`}>
              <img src={p.image} alt={`${W.shot} ${p.title}`} loading="lazy" width="1200" height="900" />
            </a>
            <div className="work-text">
              <span className="work-num mono">{String(i + 1).padStart(2, '0')}</span>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="tags"><span>{p.type}</span><span>{p.place}</span>{page && p.industry && <span>{p.industry}</span>}{p.tech?.map((t) => <span key={t} className="tag-tech">{t}</span>)}</div>
              {page && p.problem && (
                <dl className="case">
                  <div><dt className="mono">{W.problem}</dt><dd>{p.problem}</dd></div>
                  {p.features && <div><dt className="mono">{W.features}</dt><dd><ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul></dd></div>}
                  {p.status && <div><dt className="mono">{W.status}</dt><dd>{p.status}</dd></div>}
                </dl>
              )}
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
