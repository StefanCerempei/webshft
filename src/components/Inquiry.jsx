import { useEffect, useRef, useState } from 'react'
import { CONTACT, G, WA_HREF } from '../data.js'
import { Label, SplitLines } from './Reveal.jsx'
import { Arrow } from './Hero.jsx'
import { Choice, Consent, Field, Honeypot } from './FormBits.jsx'
import { PREFILL_EVENT, isEmail, phoneOk, sendLead, takePrefill, useStartTime } from '../lead.js'

// Formularul de proiect în 3 pași (Proiect → Detalii → Contact). Se salvează în CRM prin api/lead.php
// (source: 'inquiry'). Protecție: câmp capcană, timp minim de completare, limită pe IP (pe server).
const Q = G.inquiry
const STEPS = Q.steps

export default function Inquiry({ embedded = false, industry = '' }) {
  const [step, setStep] = useState(0)
  const [v, setV] = useState({ type: null, budget: null, deadline: null, company: '', country: '', desc: '', name: '', email: '', phone: '', consent: false })
  const [extra, setExtra] = useState(null) // ce vine din calculatorul rapid
  const [err, setErr] = useState({})
  const [state, setState] = useState('') // '' | 'sending' | 'ok' | 'rate' | 'fail'
  const startedRef = useStartTime()
  const formRef = useRef(null)
  const set = (k) => (x) => { setV((s) => ({ ...s, [k]: x?.target ? x.target.value : x })); setErr((e) => ({ ...e, [k]: undefined })) }

  // preluarea alegerilor din calculatorul de cost
  useEffect(() => {
    const apply = (d) => {
      if (!d) return
      setV((s) => ({ ...s, type: d.type >= 0 ? d.type : s.type, budget: d.budget ?? s.budget }))
      setExtra(d); setStep(0); setState('')
    }
    apply(takePrefill())
    const on = (e) => apply(e.detail)
    window.addEventListener(PREFILL_EVENT, on)
    return () => window.removeEventListener(PREFILL_EVENT, on)
  }, [])

  const check = (i) => {
    const e = {}
    if (i === 0 && v.type === null) e.type = Q.err.type
    if (i === 1 && v.desc.trim().length < 20) e.desc = Q.err.desc
    if (i === 2) {
      if (!v.name.trim()) e.name = Q.err.name
      if (!isEmail(v.email.trim())) e.email = Q.err.email
      if (v.phone.trim() && !phoneOk(v.phone)) e.phone = Q.err.phone
      if (!v.consent) e.consent = Q.err.consent
    }
    setErr(e)
    if (Object.keys(e).length) {
      // focus pe primul câmp cu probleme
      requestAnimationFrame(() => formRef.current?.querySelector('[aria-invalid="true"], .bad input')?.focus())
      return false
    }
    return true
  }

  const focusTop = () => requestAnimationFrame(() => formRef.current?.querySelector('.inq-step-title')?.focus())
  const next = () => { if (check(step)) { setStep(step + 1); focusTop() } }
  const back = () => { setStep(step - 1); setErr({}); focusTop() }

  const submit = async (e) => {
    e.preventDefault()
    if (step < 2) return next()
    if (!check(2) || state === 'sending') return
    setState('sending')
    const details = [
      industry && `${Q.industry}: ${industry}`,
      extra?.summary && `${Q.prefill}: ${extra.summary}`,
    ].filter(Boolean).join('\n')
    const res = await sendLead({
      source: 'inquiry',
      name: v.name.trim(), email: v.email.trim(), phone: v.phone.trim(),
      company: v.company.trim(), country: v.country.trim(),
      project: Q.types[v.type],
      // bugetul ales în calculator rămâne în moneda de acolo (EUR sau USD)
      budget: v.budget === null ? '' : v.budget === extra?.budget && extra?.budgetLabel ? extra.budgetLabel : Q.budgets[v.budget],
      deadline: v.deadline !== null ? Q.deadlines[v.deadline] : '',
      services: extra?.features ?? [], estimate: extra?.estimate ?? '',
      details, message: v.desc.trim(), consent: v.consent,
      elapsed: Date.now() - startedRef.current,
      website: new FormData(e.currentTarget).get('website'),
    })
    setState(res === 'invalid' ? 'fail' : res)
  }

  const reset = () => {
    setV({ type: null, budget: null, deadline: null, company: '', country: '', desc: '', name: '', email: '', phone: '', consent: false })
    setExtra(null); setStep(0); setState(''); startedRef.current = Date.now()
  }

  const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent(Q.mailSubject(v.name || '—'))}&body=${encodeURIComponent(`${Q.types[v.type] ?? ''}\n${v.desc}`)}`

  const form = state === 'ok' ? (
    <div className="inq-done" role="status">
      <span className="inq-ok" aria-hidden="true">✓</span>
      <h3>{Q.okTitle}</h3>
      <p className="muted">{Q.okText}</p>
      <div className="inq-done-btns">
        <a className="btn btn-ghost" href={WA_HREF} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <button type="button" className="btn btn-ghost" onClick={reset}>{Q.again}</button>
      </div>
    </div>
  ) : (
    <form className="inq-form" ref={formRef} onSubmit={submit} noValidate>
      <ol className="inq-progress" aria-label={Q.stepOf(step + 1, STEPS.length)}>
        {STEPS.map((s, i) => (
          <li key={s} className={i === step ? 'cur' : i < step ? 'done' : ''} aria-current={i === step ? 'step' : undefined}>
            <b>{i < step ? '✓' : i + 1}</b><span>{s}</span>
          </li>
        ))}
      </ol>
      <div className="inq-bar" aria-hidden="true"><i style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} /></div>
      <p className="inq-step-title mono" tabIndex={-1}>{Q.stepOf(step + 1, STEPS.length)} · {STEPS[step]}</p>

      {extra?.summary && step === 0 && (
        <p className="inq-prefill"><span className="mono">{Q.prefill}</span> {extra.summary}{extra.estimate && <b> · {extra.estimate}</b>}</p>
      )}

      {step === 0 && (
        <div className="inq-fields">
          <Choice legend={Q.type} name="inq-type" options={Q.types} value={v.type} onChange={set('type')} error={err.type} required />
          <Choice legend={Q.budget} name="inq-budget" options={Q.budgets} value={v.budget} onChange={set('budget')} />
          <Choice legend={Q.deadline} name="inq-deadline" options={Q.deadlines} value={v.deadline} onChange={set('deadline')} />
        </div>
      )}
      {step === 1 && (
        <div className="inq-fields">
          <div className="row2">
            <Field label={Q.company} value={v.company} onChange={set('company')} autoComplete="organization" maxLength={160} />
            <Field label={Q.country} value={v.country} onChange={set('country')} autoComplete="country-name" list="inq-countries" maxLength={80} />
            <datalist id="inq-countries">{Q.countries.map((c) => <option key={c} value={c} />)}</datalist>
          </div>
          <Field label={Q.desc} textarea value={v.desc} onChange={set('desc')} error={err.desc} hint={Q.descHint} required maxLength={5000} />
        </div>
      )}
      {step === 2 && (
        <div className="inq-fields">
          <Field label={Q.name} value={v.name} onChange={set('name')} error={err.name} autoComplete="name" required maxLength={120} />
          <div className="row2">
            <Field label={Q.email} type="email" value={v.email} onChange={set('email')} error={err.email} autoComplete="email" inputMode="email" required maxLength={190} />
            <Field label={Q.phone} type="tel" value={v.phone} onChange={set('phone')} error={err.phone} autoComplete="tel" inputMode="tel" maxLength={40} />
          </div>
          <Consent text={Q.consent} linkText={Q.consentLink} checked={v.consent} onChange={set('consent')} error={err.consent} />
        </div>
      )}
      <Honeypot />

      <div className="inq-nav">
        {step > 0 && <button type="button" className="btn btn-ghost" onClick={back}>← {Q.back}</button>}
        <button type="submit" className="btn btn-accent" disabled={state === 'sending'}>
          {step < 2 ? Q.next : state === 'sending' ? Q.sending : Q.send} <Arrow />
        </button>
      </div>
      {(state === 'rate' || state === 'fail') && (
        <p className="form-status err" role="alert">{state === 'rate' ? Q.rate : Q.fail} <a href={mailto}>{CONTACT.email}</a></p>
      )}
    </form>
  )

  if (embedded) return <div className="inq inq-embedded" id="inquiry">{form}</div>

  return (
    <section className="inq-sec wrap" id="inquiry" aria-label={Q.label}>
      <div className="inq-head">
        <Label>{Q.label}</Label>
        <SplitLines lines={Q.title} className="h2" />
        <p className="muted">{Q.lead}</p>
      </div>
      <div className="inq">{form}</div>
    </section>
  )
}
