import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { CONTACT, CURRENCIES, LANG, OFFER, PLANS, T, formatNumber } from '../data.js'

const O = T.offer
import { Label } from './Reveal.jsx'
import { Arrow } from './Hero.jsx'
import { scrollTo } from '../utils.js'
import { sendLead } from '../lead.js'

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

// Moneda: EUR implicit pe română, USD pe engleză; alegerea vizitatorului se ține minte
const CUR_KEY = 'webshft-currency'
function initialCurrency() {
  try { const c = localStorage.getItem(CUR_KEY); if (CURRENCIES[c]) return c } catch { /* fără localStorage */ }
  return LANG === 'en' ? 'USD' : 'EUR'
}
// tipul de proiect -> cheia din lista de prețuri (pachetul Business are cheia lui)
const priceKey = (id, upgrade) => (upgrade ? upgrade.toLowerCase() : id)
const digits = (s) => s.replace(/\D/g, '').length

function CurrencySwitch({ value, onChange }) {
  return (
    <div className="ocur" role="radiogroup" aria-label={O.currency}>
      {Object.entries(CURRENCIES).map(([code, c]) => (
        <button type="button" key={code} role="radio" aria-checked={value === code} className={value === code ? 'on' : ''} onClick={() => onChange(code)}>
          {c.symbol} {code}
        </button>
      ))}
    </div>
  )
}

function Step({ n, title, children, hint, side }) {
  return (
    <m.fieldset className="ostep" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: 0.6, ease }}>
      <legend className="ostep-head">
        <span className="ostep-num mono">{String(n).padStart(2, '0')}</span>
        <span className="ostep-title">{title}</span>
        {hint && <span className="ostep-hint mono">{hint}</span>}
        {side && <span className="ostep-side">{side}</span>}
      </legend>
      {children}
    </m.fieldset>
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
  const [maint, setMaint] = useState(1)
  const [status, setStatus] = useState('')
  const [bad, setBad] = useState([])
  const [cur, setCurState] = useState(initialCurrency)
  const setCur = (c) => { setCurState(c); try { localStorage.setItem(CUR_KEY, c) } catch { /* fără localStorage */ } }
  const C = CURRENCIES[cur]
  const fmt = (n) => `${C.symbol}${formatNumber(n, LANG)}`
  const price = (id, upgrade) => C.prices[priceKey(id, upgrade)]
  const maintFrom = fmt(C.maintenance)

  // pe telefon, bara cu prețul dispare când formularul e deja pe ecran (altfel acoperă butonul)
  const asideRef = useRef(null)
  const [asideVisible, setAsideVisible] = useState(false)
  useEffect(() => {
    const el = asideRef.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setAsideVisible(e.isIntersecting), { threshold: 0.05 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  // pe telefon ascundem și butonul WhatsApp cât timp formularul e pe ecran, ca să nu acopere „Trimite”
  useEffect(() => {
    document.body.classList.toggle('osum-in', asideVisible)
    return () => document.body.classList.remove('osum-in')
  }, [asideVisible])
  const errs = [O.err, O.errPhone, O.errType, O.rate]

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
  const plan = t ? { name: upPlan ? `${t.title} · ${O.package} ${upPlan.name}` : t.title, price: price(t.id, upPlan?.name) } : null

  const summary = t ? [
    [O.sum.project, t.title],
    [sizeOpts.q.replace('?', ''), sizeOpts.options[size].label],
    [O.sum.extras, extras.length ? extras.join(', ') : '—'],
    [O.sum.have, content.length ? content.join(', ') : '—'],
    [O.sum.maint, OFFER.maintenance[maint].label],
  ] : []

  const configText = () => [
    O.estimate(plan.name, fmt(plan.price)),
    ...summary.map(([k, v]) => `${k}: ${v}`),
  ].join('\n')

  const [busy, setBusy] = useState(false)

  // trimite cererea în CRM (api/lead.php); dacă serverul nu răspunde, deschide emailul ca rezervă
  const submit = async (e) => {
    e.preventDefault()
    if (busy) return
    if (!t) { setStatus(O.errType); return }
    const form = e.currentTarget
    const f = new FormData(form)
    const name = f.get('name')?.trim() || '', email = f.get('email')?.trim() || '', phone = f.get('phone')?.trim() || '', msg = f.get('msg')?.trim() || ''
    const wrong = [!name && 'name', !/^\S+@\S+\.\S+$/.test(email) && 'email', (digits(phone) < 7 || digits(phone) > 15) && 'phone'].filter(Boolean)
    setBad(wrong)
    if (wrong.length) {
      setStatus(wrong.length === 1 && wrong[0] === 'phone' ? O.errPhone : O.err)
      form.querySelector(`[name="${wrong[0]}"]`)?.focus()
      return
    }
    setBusy(true); setStatus(O.sending)
    const res = await sendLead({
      source: 'oferta', name, email, phone, message: msg, website: f.get('website'),
      project: plan.name, estimate: `${fmt(plan.price)} (${cur})`, details: configText(),
    })
    setBusy(false)
    if (res === 'ok') { setStatus(O.thanks); setBad([]); form.reset(); return }
    if (res === 'invalid') { setStatus(O.err); return }
    if (res === 'rate') { setStatus(O.rate); return }
    const body = `${O.body.name}: ${name}\n${O.body.email}: ${email}\n${O.body.phone}: ${phone || '—'}\n\n${configText()}\n\n${msg}`
    setStatus(O.fallback)
    window.location.assign(`mailto:${CONTACT.email}?subject=${encodeURIComponent(O.subject(t.title, name))}&body=${encodeURIComponent(body)}`)
  }

  const copy = async () => {
    if (!t) return
    try { await navigator.clipboard.writeText(configText()); setStatus(O.copied) }
    catch { setStatus(O.copyFail) }
  }

  return (
    <>
      <section className="offer-hero wrap" id="top">
        <m.div {...fade(0)}><Label>{O.label}</Label></m.div>
        <m.h1 className="offer-title" {...fade(0.06)}>
          {O.t1}<span className="accent italic">{O.t2}</span>
        </m.h1>
        <m.p className="offer-lead" {...fade(0.14)}>
          {O.lead}
        </m.p>
        <m.ol className="offer-how" {...fade(0.22)}>
          {O.how.map((h, i) => <li key={h}><b>{i + 1}</b>{h}</li>)}
        </m.ol>
      </section>

      <section className="offer wrap" aria-label={O.aria}>
        <div className="offer-steps">
          <Step n={1} title={O.s1} side={<CurrencySwitch value={cur} onChange={setCur} />}>
            <div className="otypes">
              {OFFER.types.map((x) => {
                return (
                  <button type="button" key={x.id} className={`otype ${type === x.id ? 'on' : ''}`} aria-pressed={type === x.id} onClick={() => pickType(x.id)}>
                    <span className="otype-title">{x.title}</span>
                    <span className="otype-desc">{x.desc}</span>
                    {x.example && <span className="otype-ex mono">{O.ex} {x.example}</span>}
                    <span className="otype-price mono">{T.from} {fmt(price(x.id))}</span>
                  </button>
                )
              })}
            </div>
          </Step>

          <AnimatePresence>
            {t && (
              <m.div key="more" className="offer-more" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Step n={2} title={sizeOpts.q}>
                  <div className="osizes">
                    {sizeOpts.options.map((o, i) => (
                      <button type="button" key={o.label} className={`osize ${size === i ? 'on' : ''}`} aria-pressed={size === i} onClick={() => setSize(i)}>
                        <b>{o.label}</b><span>{o.hint}</span>
                      </button>
                    ))}
                  </div>
                </Step>

                <Step n={3} title={O.s3} hint={O.s3hint}>
                  <div className="ochecks">
                    {extraOpts.map((x) => (
                      <Check key={x.label} on={extras.includes(x.label)} onClick={() => toggle(setExtras)(x.label)}>{x.label}</Check>
                    ))}
                  </div>
                </Step>

                <Step n={4} title={O.s4} hint={O.s4hint}>
                  <div className="ochecks">
                    {OFFER.content.map((x) => (
                      <Check key={x} on={content.includes(x)} onClick={() => toggle(setContent)(x)}>{x}</Check>
                    ))}
                  </div>
                </Step>

                <Step n={5} title={O.s5}>
                  <div className="osizes two">
                    {OFFER.maintenance.map((o, i) => (
                      <button type="button" key={o.label} className={`osize ${maint === i ? 'on' : ''}`} aria-pressed={maint === i} onClick={() => setMaint(i)}>
                        <b>{o.label}{o.monthly && <em className="mono"> {T.from} {maintFrom}{O.perMonth}</em>}</b><span>{o.hint}</span>
                      </button>
                    ))}
                  </div>
                </Step>
              </m.div>
            )}
          </AnimatePresence>
        </div>

        <aside className="offer-aside" id="rezumat" ref={asideRef}>
          <div className="osum">
            <div className="osum-top"><span className="mono osum-label">{O.yours}</span><CurrencySwitch value={cur} onChange={setCur} /></div>
            {plan ? (
              <>
                <div className="osum-price">
                  <small className="mono">{T.from}</small>
                  <AnimatePresence mode="popLayout" initial={false}>
                    <m.b key={plan.name + cur} initial={{ y: '60%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-60%', opacity: 0 }} transition={{ duration: 0.5, ease }}>
                      {fmt(plan.price)}
                    </m.b>
                  </AnimatePresence>
                </div>
                <p className="osum-plan"><b>{plan.name}</b> · {O.once}
                  {maint === 1 && <><br />{O.plusMaint} {maintFrom}{O.perMonth}</>}
                </p>
                <dl className="osum-list">
                  {summary.slice(0, 3).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                </dl>
                <p className="osum-note">{O.note}</p>
              </>
            ) : (
              <p className="osum-empty">{O.empty}</p>
            )}

            <form className="osum-form" onSubmit={submit} noValidate>
              {[['name', 'text', 'name', O.name], ['email', 'email', 'email', O.email], ['phone', 'tel', 'tel', O.phone]].map(([n, type, ac, label]) => (
                <label key={n} className={`field ${bad.includes(n) ? 'bad' : ''}`}>
                  <input name={n} type={type} placeholder=" " autoComplete={ac} required aria-invalid={bad.includes(n)} inputMode={n === 'phone' ? 'tel' : undefined}
                    onInput={() => bad.includes(n) && setBad((b) => b.filter((x) => x !== n))} />
                  <span>{label} <i aria-hidden="true">*</i></span>
                </label>
              ))}
              <label className="field"><textarea name="msg" rows="1" placeholder=" " /><span>{O.msg}</span></label>
              <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <button type="submit" className="btn btn-accent btn-lg" disabled={!t || busy}>{O.send} <Arrow /></button>
              <button type="button" className="osum-copy mono" onClick={copy} disabled={!t}>{O.copy}</button>
              <p className={`form-status ${errs.includes(status) ? 'err' : ''}`} role="status">{status}</p>
            </form>
          </div>
        </aside>
      </section>

      {/* bară fixă pe mobil, cu prețul la vedere */}
      <AnimatePresence>
        {plan && !asideVisible && (
          <m.a href="#rezumat" className="offer-bar" initial={{ y: '120%' }} animate={{ y: 0 }} exit={{ y: '120%' }} transition={{ duration: 0.5, ease }}
            onClick={(e) => scrollTo(e, '#rezumat')}>
            <span><small className="mono">{t.title} · {T.from}</small><b>{fmt(plan.price)}</b></span>
            <span className="btn btn-accent">{O.ask}</span>
          </m.a>
        )}
      </AnimatePresence>
    </>
  )
}
