import { useState } from 'react'
import { m } from 'motion/react'
import { CRM, PRICES, T, href } from '../data.js'

const C = T.crm
import { FadeUp, Label, SeeMore, SplitLines } from './Reveal.jsx'
import { Arrow } from './Hero.jsx'

function CrmShowcase() {
  const { name, url, shots } = CRM.showcase
  const [active, setActive] = useState(0)
  return (
    <FadeUp>
      <div className="crm-tabs" role="tablist" aria-label={`${C.shots} ${name}`}>
        {shots.map((s, i) => (
          <button key={s.src} type="button" role="tab" aria-selected={i === active} onClick={() => setActive(i)}>
            {s.label}
          </button>
        ))}
        <span className="crm-live mono">{name}, {C.live}</span>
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
      <CrmProject />
    </FadeUp>
  )
}

// Detalii despre proiectul din captură: ce e, ce am construit, modulele și ce rezolvă
function CrmProject() {
  const { name, url, about, facts, modules, results, stack } = CRM.showcase
  const [open, setOpen] = useState(false)
  return (
    <div className={`crm-project-wrap ${open ? 'open' : ''}`}>
    <m.div className="crm-project" id="crm-project" initial={false} animate={{ height: open ? 'auto' : 300 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
      <div className="crm-project-main">
        <span className="mono muted">{C.project}</span>
        <h3>{name}</h3>
        <p>{about}</p>
        <dl className="crm-facts">
          {facts.map(([k, v, link]) => (
            <div key={k} className={link ? 'crm-fact-wide' : undefined}>
              <dt className="mono">{k}</dt>
              <dd>{link ? <a href={link} target="_blank" rel="noopener noreferrer">{v} ↗</a> : v}</dd>
            </div>
          ))}
        </dl>
        <a href={url} target="_blank" rel="noreferrer" className="btn btn-ghost">{C.open} <Arrow /></a>
      </div>
      <div className="crm-project-side">
        <span className="mono muted">{C.modules} · {modules.length}</span>
        <ul className="crm-modules">{modules.map((m) => <li key={m}>{m}</li>)}</ul>
        <span className="mono muted">{C.results}</span>
        <ul className="crm-results">{results.map((r) => <li key={r}>{r}</li>)}</ul>
      </div>
      <div className="crm-stack">
        <span className="mono muted">{C.stack}</span>
        <dl>
          {stack.map(([g, items]) => (
            <div key={g}>
              <dt className="mono">{g}</dt>
              <dd>{items.map((t) => <span key={t}>{t}</span>)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </m.div>
    <button type="button" className="crm-project-toggle" aria-expanded={open} aria-controls="crm-project" onClick={() => setOpen(!open)}>
      {open ? C.less : C.more} <i aria-hidden="true">↓</i>
    </button>
    </div>
  )
}

export default function Crm({ page = false }) {
  return (
    <section className={`crm wrap ${page ? 'page-top' : ''}`} id="crm">
      <div className="crm-head">
        <div>
          <Label>{C.label}</Label>
          <SplitLines lines={C.title} className="h2" as={page ? 'h1' : 'h2'} />
        </div>
        <FadeUp as="p" className="crm-lead">
          {C.lead}
        </FadeUp>
      </div>

      <FadeUp className="crm-prices">
        <a href={`${href('oferta')}?tip=crm`}>
          <span className="mono">{C.separate}</span>
          <b>{T.from} €{PRICES.crm}</b>
          <small>{C.separateDesc}</small>
        </a>
        <a href={`${href('oferta')}?tip=aplicatie`} className="hot">
          <span className="mono">{C.combo}</span>
          <b>{T.from} €{PRICES.aplicatie}</b>
          <small>{C.comboDesc}</small>
        </a>
      </FadeUp>

      <CrmShowcase />

      {!page && <SeeMore href={href('crm')}>{C.seeMore}</SeeMore>}

      {page && <>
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
          <span className="mono muted">{C.usedBy}</span>
          <div className="crm-clients">
            {CRM.clients.map((c) => (
              <a key={c.url} href={c.url} target="_blank" rel="noreferrer">{c.name} <Arrow /></a>
            ))}
          </div>
        </div>
        <a href={`${href('oferta')}?tip=crm`} className="btn btn-accent btn-lg">{C.want} <Arrow /></a>
      </FadeUp>
      </>}
    </section>
  )
}
