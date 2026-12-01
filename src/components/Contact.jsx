import { useState } from 'react'
import { CONTACT } from '../data.js'
import { Label, SplitLines } from './Reveal.jsx'
import { Arrow } from './Hero.jsx'

const TYPES = ['Site de prezentare', 'Magazin online', 'Aplicație web', 'CRM', 'Redesign', 'SEO / Mentenanță']
const BUDGETS = ['< €500', '€500–1.500', '€1.500–3.000', '€3.000+']

export default function Contact({ page = false }) {
  const [types, setTypes] = useState([])
  const [budget, setBudget] = useState(BUDGETS[1])
  const [status, setStatus] = useState('')

  const toggle = (t) => setTypes((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]))

  // TODO: conectează la un serviciu de formulare (Formspree, Resend, API propriu)
  const submit = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const name = f.get('name')?.trim(), email = f.get('email')?.trim()
    if (!name || !/^\S+@\S+\.\S+$/.test(email)) { setStatus('Completează numele și un email valid.'); return }
    const body = `Nume: ${name}\nEmail: ${email}\nServicii: ${types.join(', ') || '—'}\nBuget: ${budget}\n\n${f.get('msg')}`
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Proiect nou – ' + name)}&body=${encodeURIComponent(body)}`
    setStatus('Mulțumim! Se deschide aplicația de email.')
  }

  return (
    <section className={`contact ${page ? 'page-top' : ''}`} id="contact">
      <div className="wrap">
        <Label>Contact</Label>
        <SplitLines lines={['Hai să construim', 'ceva ']} className="contact-title" as={page ? 'h1' : 'h2'}>
          <em className="accent">memorabil.</em>
        </SplitLines>

        <div className="contact-grid">
          <div className="contact-info">
            <p className="muted">Spune-ne pe scurt ce ai nevoie. Revenim în maximum 24 de ore cu o propunere și o estimare gratuită.</p>
            <a href="/oferta/" className="contact-calc">Vrei întâi un preț orientativ? <b>Calculează-l aici →</b></a>
            <a href={`mailto:${CONTACT.email}`} className="contact-mail">{CONTACT.email}</a>
            <a className="contact-link" href={`tel:${CONTACT.phoneHref}`}>{CONTACT.phone}</a>
            <div className="socials">
              <a href={CONTACT.instagram} target="_blank" rel="noreferrer">Instagram ↗</a>
              <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </div>
          </div>

          {/* toolname / tooldescription: formularul e expus ca unealtă WebMCP pentru agenții AI */}
          <form className="form" onSubmit={submit} noValidate
            toolname="trimite_cerere_webshft"
            tooldescription="Trimite o cerere de ofertă către webshft. Deschide aplicația de email a utilizatorului cu mesajul completat, utilizatorul decide dacă îl trimite.">
            <fieldset>
              <legend>De ce ai nevoie?</legend>
              <div className="chips">
                {TYPES.map((t) => (
                  <button type="button" key={t} className={types.includes(t) ? 'on' : ''} onClick={() => toggle(t)}>{t}</button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>Buget estimat</legend>
              <div className="chips">
                {BUDGETS.map((b) => (
                  <button type="button" key={b} className={budget === b ? 'on' : ''} onClick={() => setBudget(b)}>{b}</button>
                ))}
              </div>
            </fieldset>
            <div className="row2">
              <label className="field"><input name="name" placeholder=" " toolparamdescription="Numele persoanei care cere oferta" /><span>Nume</span></label>
              <label className="field"><input name="email" type="email" placeholder=" " toolparamdescription="Adresa de email la care webshft răspunde" /><span>Email</span></label>
            </div>
            <label className="field"><textarea id="f-msg" name="msg" rows="4" placeholder=" " toolparamdescription="Descrierea proiectului: ce tip de site sau aplicație, funcții, termen, buget" /><span>Despre proiect</span></label>
            <div className="form-foot">
              <button type="submit" className="btn btn-accent btn-lg">Trimite mesajul <Arrow /></button>
              <p className="form-status" role="status">{status}</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
