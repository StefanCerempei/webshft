import { useState } from 'react'
import { CONTACT, T, href } from '../data.js'
import { Label, SplitLines } from './Reveal.jsx'
import { Arrow } from './Hero.jsx'
import { sendLead } from '../lead.js'

const C = T.contact
const TYPES = C.types
const BUDGETS = C.budgets

export default function Contact({ page = false }) {
  const [types, setTypes] = useState([])
  const [budget, setBudget] = useState(BUDGETS[1])
  const [status, setStatus] = useState('')

  const toggle = (t) => setTypes((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]))

  const [busy, setBusy] = useState(false)

  // trimite cererea în CRM (api/lead.php); dacă serverul nu răspunde, deschide emailul ca rezervă
  const submit = async (e) => {
    e.preventDefault()
    if (busy) return
    const form = e.currentTarget
    const f = new FormData(form)
    const name = f.get('name')?.trim(), email = f.get('email')?.trim(), msg = f.get('msg')?.trim() || ''
    if (!name || !/^\S+@\S+\.\S+$/.test(email)) { setStatus(C.err); return }
    setBusy(true); setStatus(C.sending)
    const res = await sendLead({ source: 'contact', name, email, services: types, budget, message: msg, website: f.get('website') })
    setBusy(false)
    if (res === 'ok') { setStatus(C.thanks); form.reset(); setTypes([]); return }
    if (res === 'invalid') { setStatus(C.err); return }
    if (res === 'rate') { setStatus(C.rate); return }
    const L = C.body
    const body = `${L.name}: ${name}\n${L.email}: ${email}\n${L.services}: ${types.join(', ') || '—'}\n${L.budget}: ${budget}\n\n${msg}`
    setStatus(C.fallback)
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(C.subject(name))}&body=${encodeURIComponent(body)}`
  }

  return (
    <section className={`contact ${page ? 'page-top' : ''}`} id="contact">
      <div className="wrap">
        <Label>Contact</Label>
        <SplitLines lines={C.title} className="contact-title" as={page ? 'h1' : 'h2'}>
          <em className="accent">{C.em}</em>
        </SplitLines>

        <div className="contact-grid">
          <div className="contact-info">
            <p className="muted">{C.lead}</p>
            <a href={href('oferta')} className="contact-calc">{C.calc} <b>{C.calcB}</b></a>
            <a href={`mailto:${CONTACT.email}`} className="contact-mail">{CONTACT.email}</a>
            <a className="contact-link" href={`tel:${CONTACT.phoneHref}`}>{CONTACT.phone}</a>
            <div className="socials">
              <a href={CONTACT.instagram} target="_blank" rel="noreferrer">Instagram ↗</a>
              <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href={CONTACT.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            </div>
          </div>

          {/* toolname / tooldescription: formularul e expus ca unealtă WebMCP pentru agenții AI */}
          <form className="form" onSubmit={submit} noValidate
            toolname="trimite_cerere_webshft"
            tooldescription={C.tool}>
            <fieldset>
              <legend>{C.need}</legend>
              <div className="chips">
                {TYPES.map((t) => (
                  <button type="button" key={t} className={types.includes(t) ? 'on' : ''} onClick={() => toggle(t)}>{t}</button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>{C.budget}</legend>
              <div className="chips">
                {BUDGETS.map((b) => (
                  <button type="button" key={b} className={budget === b ? 'on' : ''} onClick={() => setBudget(b)}>{b}</button>
                ))}
              </div>
            </fieldset>
            <div className="row2">
              <label className="field"><input name="name" placeholder=" " toolparamdescription={C.toolName} /><span>{C.name}</span></label>
              <label className="field"><input name="email" type="email" placeholder=" " toolparamdescription={C.toolEmail} /><span>{C.email}</span></label>
            </div>
            <label className="field"><textarea id="f-msg" name="msg" rows="4" placeholder=" " toolparamdescription={C.toolMsg} /><span>{C.about}</span></label>
            {/* capcană pentru roboți: oamenii nu văd câmpul și îl lasă gol */}
            <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div className="form-foot">
              <button type="submit" className="btn btn-accent btn-lg" disabled={busy}>{C.send} <Arrow /></button>
              <p className="form-status" role="status">{status}</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
