import { useRef, useState } from 'react'
import { BOOKING_URL, CONTACT, G, href } from '../data.js'
import { FadeUp, Label, SplitLines } from './Reveal.jsx'
import { Arrow } from './Hero.jsx'
import { Choice, Consent, Field, Honeypot } from './FormBits.jsx'
import { isEmail, normalizeUrl, sendLead, useStartTime } from '../lead.js'
import { scrollTo } from '../utils.js'

// Auditul gratuit (formular scurt, source: 'audit') și secțiunea „Consultanță gratuită” (apel de 20 de minute).
const A = G.audit
const K = G.consult

export function AuditForm() {
  const [v, setV] = useState({ url: '', name: '', email: '', objective: null, consent: false })
  const [err, setErr] = useState({})
  const [state, setState] = useState('')
  const startedRef = useStartTime()
  const ref = useRef(null)
  const set = (k) => (x) => { setV((s) => ({ ...s, [k]: x?.target ? x.target.value : x })); setErr((e) => ({ ...e, [k]: undefined })) }

  const submit = async (e) => {
    e.preventDefault()
    if (state === 'sending') return
    const url = normalizeUrl(v.url)
    const er = {}
    if (!url) er.url = A.err.url
    if (!v.name.trim()) er.name = A.err.name
    if (!isEmail(v.email.trim())) er.email = A.err.email
    if (!v.consent) er.consent = A.err.consent
    setErr(er)
    if (Object.keys(er).length) { requestAnimationFrame(() => ref.current?.querySelector('[aria-invalid="true"]')?.focus()); return }
    setState('sending')
    const res = await sendLead({
      source: 'audit', site_url: url, name: v.name.trim(), email: v.email.trim(),
      objective: v.objective !== null ? A.objectives[v.objective] : '', project: A.page,
      consent: true, elapsed: Date.now() - startedRef.current, website: new FormData(e.currentTarget).get('website'),
    })
    setState(res === 'invalid' ? 'fail' : res)
  }

  if (state === 'ok') {
    return (
      <div className="inq-done audit-done" role="status">
        <span className="inq-ok" aria-hidden="true">✓</span>
        <h3>{A.okTitle}</h3>
        <p className="muted">{A.okText}</p>
      </div>
    )
  }

  return (
    <form className="audit-form" ref={ref} onSubmit={submit} noValidate>
      <Field label={A.url} value={v.url} onChange={set('url')} error={err.url} inputMode="url" autoComplete="url" required maxLength={255} />
      <div className="row2">
        <Field label={A.name} value={v.name} onChange={set('name')} error={err.name} autoComplete="name" required maxLength={120} />
        <Field label={A.email} type="email" value={v.email} onChange={set('email')} error={err.email} autoComplete="email" inputMode="email" required maxLength={190} />
      </div>
      <Choice legend={A.objective} name="audit-obj" options={A.objectives} value={v.objective} onChange={set('objective')} />
      <Consent text={A.consent} linkText={G.inquiry.consentLink} checked={v.consent} onChange={set('consent')} error={err.consent} />
      <Honeypot />
      <div className="form-foot">
        <button type="submit" className="btn btn-accent" disabled={state === 'sending'}>{state === 'sending' ? A.sending : A.send} <Arrow /></button>
      </div>
      {(state === 'rate' || state === 'fail') && (
        <p className="form-status err" role="alert">{state === 'rate' ? A.rate : A.fail} <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
      )}
    </form>
  )
}

// Ce verificăm la audit
function AuditChecks() {
  return (
    <ul className="audit-checks">
      {A.checks.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}
    </ul>
  )
}

// Pagina /audit-gratuit/
export function AuditPage() {
  return (
    <section className="audit wrap page-top" id="audit">
      <div className="audit-grid">
        <div>
          <Label>{A.label}</Label>
          <h1 className="h2 audit-title">{A.title[0]} <span className="accent">{A.title[1]}</span></h1>
          <p className="muted audit-lead">{A.lead}</p>
          <AuditChecks />
        </div>
        <div className="audit-card"><AuditForm /></div>
      </div>
    </section>
  )
}

// Pașii de după primul mesaj
export function AfterContact() {
  return (
    <div className="after">
      <span className="mono after-t">{K.afterT}</span>
      <ol>
        {K.after.map(([t, d], i) => <li key={t}><b>0{i + 1}</b><div><h3>{t}</h3><p>{d}</p></div></li>)}
      </ol>
    </div>
  )
}

// Apelul de 20 de minute: cu BOOKING_URL (src/site.js) deschide pagina de programare; fără el, cerere pe WhatsApp.
// Nu afișăm ore libere inventate.
export function BookCall() {
  const wa = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(K.waMsg)}`
  return (
    <div className="consult-card call">
      <span className="consult-ico" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M16 3v4M8 3v4M3 11h18" /></svg>
      </span>
      <h3>{K.call}</h3>
      <p className="muted">{K.callText}</p>
      {BOOKING_URL
        ? <a className="btn btn-accent" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">{K.pick} <Arrow /></a>
        : <>
          <a className="btn btn-accent" href={wa} target="_blank" rel="noopener noreferrer">{K.request} <Arrow /></a>
          <small className="muted">{K.noSlots}</small>
        </>}
      <a className="consult-alt" href="#inquiry" onClick={(e) => document.getElementById('inquiry') && scrollTo(e, '#inquiry')}>{K.orForm} →</a>
    </div>
  )
}

// Secțiunea de pe prima pagină: apel gratuit + audit gratuit + ce urmează
export default function Consult() {
  return (
    <section className="consult wrap" id="consult">
      <div className="sec-head">
        <Label>{K.label}</Label>
        <SplitLines lines={K.title} className="h2" />
      </div>
      <FadeUp className="consult-grid">
        <BookCall />
        <div className="consult-card audit-mini">
          <span className="consult-ico" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>
          </span>
          <h3>{K.auditT}</h3>
          <p className="muted">{A.title.join(' ')} {K.auditText}</p>
          <AuditChecks />
          <a className="btn btn-ghost" href={href('audit')}>{K.auditB} <Arrow /></a>
        </div>
      </FadeUp>
      <FadeUp><AfterContact /></FadeUp>
    </section>
  )
}
