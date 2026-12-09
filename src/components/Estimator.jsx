import { useState } from 'react'
import { ESTIMATE, G, LANG, OFFER_HREF, formatNumber, href } from '../data.js'
import { FadeUp, Label, SplitLines } from './Reveal.jsx'
import { Arrow } from './Hero.jsx'
import { sendPrefill } from '../lead.js'

// Calculatorul rapid de cost: tip de proiect + funcții + buget → interval orientativ (nu ofertă fermă).
// Intervalele sunt în src/site.js (ESTIMATE). Butonul final trimite alegerile în formularul de proiect.
const E = G.estimator
const CUR_KEY = 'webshft-currency'
const SYMBOL = { EUR: '€', USD: '$' }
const round10 = (n) => Math.round(n / 10) * 10

function startCurrency() {
  try { const c = localStorage.getItem(CUR_KEY); if (c === 'EUR' || c === 'USD') return c } catch { /* fără stocare */ }
  return LANG === 'en' ? 'USD' : 'EUR'
}

function estimateRange(typeId, feats, cur) {
  const t = ESTIMATE.types[typeId]
  if (!t) return null
  let [lo, hi] = t.range
  for (const f of feats) {
    if (t.includes?.includes(f)) continue
    lo += ESTIMATE.features[f][0]; hi += ESTIMATE.features[f][1]
  }
  const k = cur === 'USD' ? ESTIMATE.usdRate : 1
  return { lo: round10(lo * k), hi: round10(hi * k), weeks: t.weeks }
}

export default function Estimator({ compact = false }) {
  const [type, setType] = useState(null)
  const [feats, setFeats] = useState([])
  const [budget, setBudget] = useState(null)
  const [cur, setCurState] = useState(startCurrency)
  const setCur = (c) => { setCurState(c); try { localStorage.setItem(CUR_KEY, c) } catch { /* fără stocare */ } }

  const t = E.types.find((x) => x.id === type)
  const includes = ESTIMATE.types[type]?.includes ?? []
  const r = estimateRange(type, feats, cur)
  const s = SYMBOL[cur]
  const fmt = (n) => s + formatNumber(n, LANG)
  const range = r && `${fmt(r.lo)} – ${fmt(r.hi)}`
  const budgets = E.budgets(s)

  let fit = null
  if (r && budget !== null) {
    const [bl, bh] = ESTIMATE.budgets[budget]
    fit = bh < r.lo ? 'below' : bl > r.hi ? 'above' : 'within'
  }

  const toggle = (id) => setFeats((x) => (x.includes(id) ? x.filter((y) => y !== id) : [...x, id]))

  const go = () => {
    const labels = E.features.filter((f) => feats.includes(f.id) || includes.includes(f.id)).map((f) => f.label)
    sendPrefill({
      type: E.types.indexOf(t),
      budget,
      budgetLabel: budget !== null ? budgets[budget] : '',
      features: labels,
      estimate: range ? `${range} (${cur})` : '',
      summary: t ? E.summary(t.title, labels) : '',
    }, href('acasa'))
  }

  return (
    <section className={`est wrap ${compact ? 'est-compact' : ''}`} id="estimate" aria-labelledby="est-title">
      <div className="sec-head est-head">
        <Label>{E.label}</Label>
        <SplitLines lines={E.title} className="h2" />
        <p className="muted est-lead" id="est-title">{E.lead}</p>
      </div>

      <FadeUp className="est-grid">
        <div className="est-form">
          <fieldset className="est-step">
            <legend><b>01</b> {E.s1}</legend>
            <div className="est-types">
              {E.types.map((x) => (
                <label key={x.id} className={`est-type ${type === x.id ? 'on' : ''}`}>
                  <input type="radio" name="est-type" value={x.id} checked={type === x.id} onChange={() => setType(x.id)} />
                  <b>{x.title}</b><small>{x.desc}</small>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="est-step">
            <legend><b>02</b> {E.s2} <small>{E.s2hint}</small></legend>
            <div className="est-feats">
              {E.features.map((f) => {
                const inc = includes.includes(f.id)
                const on = inc || feats.includes(f.id)
                return (
                  <label key={f.id} className={`ocheck ${on ? 'on' : ''} ${inc ? 'inc' : ''}`}>
                    <input type="checkbox" checked={on} disabled={inc} onChange={() => toggle(f.id)} />
                    <i aria-hidden="true" />{f.label}{inc && <small className="mono">{E.included}</small>}
                  </label>
                )
              })}
            </div>
          </fieldset>

          <fieldset className="est-step">
            <legend><b>03</b> {E.s3} <small>{E.s3hint}</small></legend>
            <div className="chips">
              {budgets.map((b, i) => (
                <label key={b} className={budget === i ? 'on' : ''}>
                  <input type="radio" name="est-budget" checked={budget === i} onChange={() => setBudget(i)} />{b}
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <aside className="est-out" aria-live="polite">
          <div className="est-out-top">
            <span className="mono">{E.result}</span>
            <div className="ocur" role="radiogroup" aria-label="Currency">
              {['EUR', 'USD'].map((c) => (
                <button key={c} type="button" role="radio" aria-checked={cur === c} className={cur === c ? 'on' : ''} onClick={() => setCur(c)}>{c}</button>
              ))}
            </div>
          </div>
          {r ? (
            <>
              <p className="est-range">{range}</p>
              <p className="est-meta mono">{E.vat} · {E.weeks(r.weeks)}</p>
              {fit && <p className={`est-fit ${fit}`}>{E.fit[fit]}</p>}
            </>
          ) : <p className="est-empty muted">{E.empty}</p>}
          <button type="button" className="btn btn-accent est-cta" onClick={go}>{E.cta} <Arrow /></button>
          <p className="est-note">{E.disclaimer}</p>
          <a className="est-more" href={OFFER_HREF}>{E.detailed} <b>{E.detailedB}</b></a>
        </aside>
      </FadeUp>
    </section>
  )
}
