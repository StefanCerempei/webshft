import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CONTACT, MAINTENANCE_FROM, OFFER, PLANS } from '../data.js'
import { Label } from './Reveal.jsx'
import { Arrow } from './Hero.jsx'
import { scrollTo } from '../utils.js'

const ease = [0.22, 1, 0.36, 1]
const fade = (delay = 0) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, ease, delay } })

// /oferta?tip=magazin sau /oferta?pachet=business preselectează configuratorul
function initialFromUrl() {
  const q = new URLSearchParams(window.location.search)
  const tip = q.get('tip')
  if (OFFER.types.some((t) => t.id === tip)) return { type: tip, size: 0 }
  const pachet = q.get('pachet')?.toLowerCase()
  if (pachet === 'start') return { type: 'prezentare', size: 0 }
  if (pachet === 'business') return { type: 'prezentare', size: 1 }
  if (pachet === 'pro') return { type: 'magazin', size: 0 }
  if (pachet === 'crm') return { type: 'crm', size: 0 }
  return { type: null, size: 0 }
}

const fmt = (p) => `€${p}`

function Step({ n, title, children, hint }) {
  return (
    <motion.fieldset className="ostep" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: 0.6, ease }}>
      <legend className="ostep-head">
        <span className="ostep-num mono">{String(n).padStart(2, '0')}</span>
        <span className="ostep-title">{title}</span>
        {hint && <span className="ostep-hint mono">{hint}</span>}
      </legend>
      {children}
    </motion.fieldset>
  )
}

function Check({ on, onClick, children }) {
  return (
    <button type="button" role="checkbox" aria-checked={on} className={`ocheck ${on ? 'on' : ''}`} onClick={onClick}>
      <i aria-hidden="true" />{children}
    </button>
  )
}

export default function Offer() {
  const [init] = useState(initialFromUrl)
  const [type, setType] = useState(init.type)
  const [size, setSize] = useState(init.size)
  const [extras, setExtras] = useState([])
  const [content, setContent] = useState([])
  const [timeline, setTimeline] = useState(OFFER.timeline[1])
  const [maint, setMaint] = useState(1)
  const [status, setStatus] = useState('')

  const t = OFFER.types.find((x) => x.id === type)
  const sizeOpts = t ? OFFER.sizes[t.id] : null
  const extraOpts = t ? OFFER.extras[t.id] : []

  const pickType = (id) => {
    if (id === type) return
    setType(id); setSize(0); setExtras([])
  }
  const toggle = (set) => (v) => set((s) => (s.includes(v) ? s.filter((x) => x !== v) : [...s, v]))

  // estimarea: prețul tipului; la site de prezentare urcă la pachetul `upgrade` dacă dimensiunea sau o funcție o cere
  const needsUp = t?.upgrade && (sizeOpts.options[size]?.up || extraOpts.some((e) => e.up && extras.includes(e.label)))
  const upPlan = needsUp ? PLANS.find((p) => p.name === t.upgrade) : null
  const plan = t ? { name: upPlan ? `${t.title} · pachet ${upPlan.name}` : t.title, price: upPlan ? upPlan.price : t.price } : null

  const summary = t ? [
    ['Proiect', t.title],
    [sizeOpts.q.replace('?', ''), sizeOpts.options[size].label],
    ['Funcții extra', extras.length ? extras.join(', ') : '—'],
    ['Am deja', content.length ? content.join(', ') : '—'],
    ['Termen', timeline],
    ['Mentenanță', OFFER.maintenance[maint].label],
  ] : []

  const configText = () => [
    `Estimare: ${plan.name}, de la ${fmt(plan.price)}`,
    ...summary.map(([k, v]) => `${k}: ${v}`),
  ].join('\n')

  // TODO: conectează la un serviciu de formulare (Formspree, Resend, API propriu)
  const submit = (e) => {
    e.preventDefault()
    if (!t) { setStatus('Alege mai întâi tipul de proiect.'); return }
    const f = new FormData(e.currentTarget)
    const name = f.get('name')?.trim(), email = f.get('email')?.trim(), phone = f.get('phone')?.trim()
    if (!name || !/^\S+@\S+\.\S+$/.test(email)) { setStatus('Completează numele și un email valid.'); return }
    const body = `Nume: ${name}\nEmail: ${email}\nTelefon: ${phone || '—'}\n\n${configText()}\n\n${f.get('msg') || ''}`
    window.location.assign(`mailto:${CONTACT.email}?subject=${encodeURIComponent(`Cerere ofertă – ${t.title} – ${name}`)}&body=${encodeURIComponent(body)}`)
    setStatus('Mulțumim! Se deschide aplicația de email.')
  }

  const copy = async () => {
    if (!t) return
    try { await navigator.clipboard.writeText(configText()); setStatus('Configurația a fost copiată.') }
    catch { setStatus('Nu am putut copia. Trimite cererea prin email.') }
  }

  return (
    <>
      <section className="offer-hero wrap" id="top">
        <motion.div {...fade(0)}><Label>Configurator de proiect</Label></motion.div>
        <motion.h1 className="offer-title" {...fade(0.06)}>
          Cât costă <span className="accent italic">proiectul tău?</span>
        </motion.h1>
        <motion.p className="offer-lead" {...fade(0.14)}>
          Alege ce îți trebuie și vezi pe loc pachetul potrivit și prețul de pornire. Trimite-ne configurația
          și revenim în maximum 24 de ore cu oferta finală, gratuit și fără obligații.
        </motion.p>
        <motion.ol className="offer-how" {...fade(0.22)}>
          <li><b>1</b>Alegi tipul și funcțiile</li>
          <li><b>2</b>Vezi pachetul și prețul</li>
          <li><b>3</b>Primești oferta în 24h</li>
        </motion.ol>
      </section>

      <section className="offer wrap" aria-label="Configurator">
        <div className="offer-steps">
          <Step n={1} title="Ce construim?">
            <div className="otypes">
              {OFFER.types.map((x) => {
                return (
                  <button type="button" key={x.id} className={`otype ${type === x.id ? 'on' : ''}`} aria-pressed={type === x.id} onClick={() => pickType(x.id)}>
                    <span className="otype-title">{x.title}</span>
                    <span className="otype-desc">{x.desc}</span>
                    {x.example && <span className="otype-ex mono">Ex.: {x.example}</span>}
                    <span className="otype-price mono">de la {fmt(x.price)}</span>
                  </button>
                )
              })}
            </div>
          </Step>

          <AnimatePresence mode="popLayout">
            {t && (
              <motion.div key={t.id} className="offer-more" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Step n={2} title={sizeOpts.q}>
                  <div className="osizes">
                    {sizeOpts.options.map((o, i) => (
                      <button type="button" key={o.label} className={`osize ${size === i ? 'on' : ''}`} aria-pressed={size === i} onClick={() => setSize(i)}>
                        <b>{o.label}</b><span>{o.hint}</span>
                      </button>
                    ))}
                  </div>
                </Step>

                <Step n={3} title="Funcții extra" hint="alege oricâte">
                  <div className="ochecks">
                    {extraOpts.map((x) => (
                      <Check key={x.label} on={extras.includes(x.label)} onClick={() => toggle(setExtras)(x.label)}>{x.label}</Check>
                    ))}
                  </div>
                </Step>

                <Step n={4} title="Ce ai deja?" hint="opțional">
                  <div className="ochecks">
                    {OFFER.content.map((x) => (
                      <Check key={x} on={content.includes(x)} onClick={() => toggle(setContent)(x)}>{x}</Check>
                    ))}
                  </div>
                </Step>

                <Step n={5} title="Când vrei să fie gata?">
                  <div className="chips">
                    {OFFER.timeline.map((x) => (
                      <button type="button" key={x} className={timeline === x ? 'on' : ''} aria-pressed={timeline === x} onClick={() => setTimeline(x)}>{x}</button>
                    ))}
                  </div>
                </Step>

                <Step n={6} title="Mentenanță după lansare">
                  <div className="osizes two">
                    {OFFER.maintenance.map((o, i) => (
                      <button type="button" key={o.label} className={`osize ${maint === i ? 'on' : ''}`} aria-pressed={maint === i} onClick={() => setMaint(i)}>
                        <b>{o.label}{o.monthly && <em className="mono"> de la {fmt(MAINTENANCE_FROM)}/lună</em>}</b><span>{o.hint}</span>
                      </button>
                    ))}
                  </div>
                </Step>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <aside className="offer-aside" id="rezumat">
          <div className="osum">
            <span className="mono osum-label">Estimarea ta</span>
            {plan ? (
              <>
                <div className="osum-price">
                  <small className="mono">de la</small>
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.b key={plan.name} initial={{ y: '60%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-60%', opacity: 0 }} transition={{ duration: 0.5, ease }}>
                      {fmt(plan.price)}
                    </motion.b>
                  </AnimatePresence>
                </div>
                <p className="osum-plan"><b>{plan.name}</b> · plată unică, fără TVA
                  {maint === 1 && <><br />+ mentenanță de la {fmt(MAINTENANCE_FROM)}/lună</>}
                </p>
                <dl className="osum-list">
                  {summary.slice(0, 3).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                </dl>
                <p className="osum-note">Este prețul de pornire al pachetului. Funcțiile extra și detaliile le stabilim împreună, iar oferta finală o primești după o discuție scurtă.</p>
              </>
            ) : (
              <p className="osum-empty">Alege un tip de proiect ca să vezi pachetul potrivit și prețul de pornire.</p>
            )}

            <form className="osum-form" onSubmit={submit} noValidate>
              <label className="field"><input name="name" placeholder=" " autoComplete="name" /><span>Nume</span></label>
              <label className="field"><input name="email" type="email" placeholder=" " autoComplete="email" /><span>Email</span></label>
              <label className="field"><input name="phone" type="tel" placeholder=" " autoComplete="tel" /><span>Telefon (opțional)</span></label>
              <label className="field"><textarea name="msg" rows="2" placeholder=" " /><span>Detalii (opțional)</span></label>
              <button type="submit" className="btn btn-accent btn-lg" disabled={!t}>Trimite cererea <Arrow /></button>
              <button type="button" className="osum-copy mono" onClick={copy} disabled={!t}>Copiază configurația</button>
              <p className="form-status" role="status">{status}</p>
            </form>
          </div>
        </aside>
      </section>

      {/* bară fixă pe mobil, cu prețul la vedere */}
      <AnimatePresence>
        {plan && (
          <motion.a href="#rezumat" className="offer-bar" initial={{ y: '120%' }} animate={{ y: 0 }} exit={{ y: '120%' }} transition={{ duration: 0.5, ease }}
            onClick={(e) => scrollTo(e, '#rezumat')}>
            <span><small className="mono">{t.title} · de la</small><b>{fmt(plan.price)}</b></span>
            <span className="btn btn-accent">Cere oferta</span>
          </motion.a>
        )}
      </AnimatePresence>
    </>
  )
}
