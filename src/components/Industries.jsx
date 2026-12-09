import { useEffect, useState } from 'react'
import { G, INDUSTRIES, OFFER, OFFER_HREF, PRICES, PROJECTS, href, loadIndustries } from '../data.js'
import { FadeUp, Label, SplitLines } from './Reveal.jsx'
import { Arrow } from './Hero.jsx'
import { ListFaq } from './Faq.jsx'
import Inquiry from './Inquiry.jsx'
import { scrollTo } from '../utils.js'

// Paginile de industrie (/industrii/...) și grila cu toate industriile. Textele: src/content/growth-*.js.
const I = G.industries

const ICONS = {
  car: 'M5 17h14M6 17v2M18 17v2M4 13l2-5a2 2 0 0 1 2-1h8a2 2 0 0 1 2 1l2 5v4H4zM7.5 14h.01M16.5 14h.01',
  build: 'M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6',
  sofa: 'M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3M3 11a2 2 0 0 1 2 2v2h14v-2a2 2 0 1 1 2 2v3H3v-3a2 2 0 0 1 0-4zM6 18v2M18 18v2',
  food: 'M7 3v8M4 3v4a3 3 0 0 0 6 0V3M7 11v10M17 3c-2 2-3 4-3 7h3v11',
  beauty: 'M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8zM18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9z',
  home: 'M3 11l9-7 9 7v10H3zM9 21v-6h6v6',
  health: 'M12 21s-7-4.5-9-9.5C1.8 7.6 4.5 4 8 4c1.9 0 3.2 1 4 2.2C12.8 5 14.1 4 16 4c3.5 0 6.2 3.6 5 7.5-2 5-9 9.5-9 9.5zM12 9v6M9 12h6',
}

function Icon({ name }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  )
}

// Grila cu industriile (pagina /industrii/, prima pagină și „alte industrii”)
export function IndustryGrid({ exclude, heading = true, page = false }) {
  const list = INDUSTRIES.filter((x) => x.key !== exclude)
  return (
    <section className={`inds wrap ${page ? 'page-top' : ''}`} id="industrii">
      {!heading && <h2 className="ind-h2">{I.others}</h2>}
      {heading && (
        <div className="sec-head">
          <Label>{I.label}</Label>
          <SplitLines lines={I.title} className="h2" as={page ? 'h1' : 'h2'} />
          <p className="muted inds-lead">{I.lead}</p>
        </div>
      )}
      <div className="ind-grid">
        {list.map((x) => (
          <a key={x.key} href={href(x.key)} className="ind-card">
            <span className="ind-ico"><Icon name={x.icon} /></span>
            <b>{x.name}</b>
            <span className="muted">{x.short}</span>
            <span className="ind-go mono">{I.more} →</span>
          </a>
        ))}
      </div>
    </section>
  )
}

export function IndustryPage({ id }) {
  const [x, setX] = useState(null)
  useEffect(() => { loadIndustries().then((list) => setX(list.find((i) => i.key === id) ?? null)) }, [id])
  // până se încarcă textul: un spațiu cât primul ecran, ca pagina să nu sară
  if (!x) return <section className="ind-hero wrap page-top" style={{ minHeight: '80vh' }} aria-busy="true" />
  const project = PROJECTS.find((p) => p.title === x.project)
  const types = Object.fromEntries(OFFER.types.map((t) => [t.id, t]))
  return (
    <>
      <section className="ind-hero wrap page-top">
        <nav className="crumbs mono" aria-label="Breadcrumb">
          <a href={href('acasa')}>webshft</a><span aria-hidden="true">/</span>
          <a href={href('industrii')}>{I.label}</a><span aria-hidden="true">/</span>
          <span aria-current="page">{x.name}</span>
        </nav>
        <span className="ind-ico big"><Icon name={x.icon} /></span>
        <h1 className="ind-title">{x.h1[0]} <span className="accent">{x.h1[1]}</span></h1>
        <p className="ind-lead">{x.lead}</p>
        <div className="hero-cta">
          <a href="#inquiry" className="btn btn-accent btn-lg" onClick={(e) => scrollTo(e, '#inquiry')}>{I.cta} <Arrow /></a>
          <a href={OFFER_HREF} className="btn btn-ghost btn-lg">{I.estimate}</a>
        </div>
      </section>

      <section className="ind-sec wrap">
        <div className="ind-cols">
          <FadeUp>
            <h2 className="ind-h2"><span className="mono">01</span>{I.problems}</h2>
            <ul className="ind-list prob">
              {x.problems.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
            </ul>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="ind-h2"><span className="mono">02</span>{I.solutions}</h2>
            <ul className="ind-list sol">
              {x.solutions.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
            </ul>
          </FadeUp>
        </div>
      </section>

      <section className="ind-sec wrap">
        <h2 className="ind-h2"><span className="mono">03</span>{I.recommended}</h2>
        <div className="ind-recs">
          {x.recommend.map((r) => (
            <a key={r.title} className="ind-rec" href={`${OFFER_HREF}?tip=${r.offer}`}>
              <span className="mono muted">{types[r.offer]?.title}</span>
              <h3>{r.title}</h3>
              <p className="muted">{r.desc}</p>
              <span className="ind-price">{I.from} €{PRICES[r.offer]}</span>
            </a>
          ))}
        </div>
      </section>

      {project && (
        <section className="ind-sec wrap">
          <h2 className="ind-h2"><span className="mono">04</span>{I.example}</h2>
          <FadeUp className="ind-example">
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="ind-ex-shot">
              <img src={project.image} alt={project.title} loading="lazy" width="1200" height="900" />
            </a>
            <div>
              <h3>{project.title}</h3>
              <div className="tags"><span>{project.type}</span><span>{project.place}</span></div>
              <p>{project.desc}</p>
              <p className="muted ind-ex-note">{x.projectNote}</p>
              <a className="work-link" href={project.url} target="_blank" rel="noopener noreferrer">{I.exampleOpen} <Arrow /></a>
            </div>
          </FadeUp>
        </section>
      )}

      <ListFaq items={x.faq} title={[I.faq]} />

      <section className="inq-sec wrap" id="inquiry-wrap">
        <div className="inq-head">
          <Label>{x.name}</Label>
          <h2 className="h2 ind-cta-t">{I.ctaT}</h2>
        </div>
        <Inquiry embedded industry={x.name} />
      </section>

      <IndustryGrid exclude={x.key} heading={false} />
      <p className="wrap ind-all"><a href={href('industrii')}>{I.all} →</a></p>
    </>
  )
}
