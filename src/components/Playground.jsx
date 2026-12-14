import { useEffect, useMemo, useState } from 'react'
import { m } from 'motion/react'
import { CONTACT, PLAYGROUND, PLAYGROUND_HREF } from '../data.js'
import { Label } from './Reveal.jsx'
import { Arrow } from './Hero.jsx'
import { scrollTo } from '../utils.js'
import { sendLead } from '../lead.js'
import Mockup, { Scaled } from './Mockup.jsx'
import { PALETTE, SECTION_ORDER, domain, isHex } from '../mockup.js'

const G = PLAYGROUND
const ease = [0.22, 1, 0.36, 1]
const fade = (delay = 0) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, ease, delay } })
const digits = (s) => s.replace(/\D/g, '').length
const IDS = G.industries.map((i) => i.id)
const STYLE_IDS = G.styles.map((s) => s.id)

function defaults(industry = IDS[0]) {
  const ind = G.industries.find((i) => i.id === industry)
  return { name: '', tagline: '', industry, color: ind.color, mode: 'light', style: 'modern', hero: 'split', sections: ind.sections }
}

// Alegerile stau în adresă (?n=…&i=…&c=…), ca macheta să poată fi trimisă ca link
function fromUrl() {
  const q = new URLSearchParams(window.location.search)
  const base = defaults(IDS.includes(q.get('i')) ? q.get('i') : IDS[0])
  const c = q.get('c')
  return {
    ...base,
    name: (q.get('n') || '').slice(0, 40),
    tagline: (q.get('t') || '').slice(0, 90),
    color: isHex(c) ? `#${c.replace('#', '').toLowerCase()}` : base.color,
    mode: q.get('m') === 'd' ? 'dark' : 'light',
    style: STYLE_IDS.includes(q.get('s')) ? q.get('s') : base.style,
    hero: q.get('h') === 'c' ? 'center' : 'split',
    sections: q.has('x') ? q.get('x').split(',').filter((x) => SECTION_ORDER.includes(x)) : base.sections,
  }
}
function toQuery(cfg) {
  const q = new URLSearchParams()
  if (cfg.name.trim()) q.set('n', cfg.name.trim())
  if (cfg.tagline.trim()) q.set('t', cfg.tagline.trim())
  q.set('i', cfg.industry)
  q.set('c', cfg.color.replace('#', ''))
  q.set('m', cfg.mode === 'dark' ? 'd' : 'l')
  q.set('s', cfg.style)
  q.set('h', cfg.hero === 'center' ? 'c' : 's')
  q.set('x', cfg.sections.join(','))
  return q.toString()
}

function Step({ n, title, hint, children }) {
  return (
    <fieldset className="ostep pg-step">
      <legend className="ostep-head">
        <span className="ostep-num mono">{String(n).padStart(2, '0')}</span>
        <span className="ostep-title">{title}</span>
        {hint && <span className="ostep-hint mono">{hint}</span>}
      </legend>
      {children}
    </fieldset>
  )
}

function Seg({ value, options, onChange, label }) {
  return (
    <div className="pg-seg" role="radiogroup" aria-label={label}>
      {options.map(([id, text]) => (
        <button type="button" key={id} role="radio" aria-checked={value === id} className={value === id ? 'on' : ''} onClick={() => onChange(id)}>{text}</button>
      ))}
    </div>
  )
}

const pick = (a) => a[Math.floor(Math.random() * a.length)]

export default function Playground() {
  const [cfg, setCfg] = useState(fromUrl)
  const [device, setDevice] = useState(() => (window.matchMedia('(max-width: 760px)').matches ? 'mobile' : 'desktop'))
  const [note, setNote] = useState('')
  const set = (patch) => setCfg((c) => ({ ...c, ...patch }))
  const ind = G.industries.find((i) => i.id === cfg.industry)

  const query = useMemo(() => toQuery(cfg), [cfg])
  const link = `${window.location.origin}${PLAYGROUND_HREF}?${query}`
  useEffect(() => { window.history.replaceState(null, '', `?${query}`) }, [query])

  const pickIndustry = (id) => {
    if (id === cfg.industry) return
    const d = G.industries.find((i) => i.id === id)
    // culoarea sugerată a domeniului, doar dacă vizitatorul n-a ales deja una a lui
    setCfg((c) => ({ ...c, industry: id, sections: d.sections, color: c.color === ind.color ? d.color : c.color }))
  }
  const toggleSection = (k) => set({ sections: cfg.sections.includes(k) ? cfg.sections.filter((x) => x !== k) : [...cfg.sections, k] })
  const random = () => {
    const d = pick(G.industries)
    setCfg((c) => ({ ...c, industry: d.id, sections: d.sections, color: pick(PALETTE.filter((p) => p !== c.color)), mode: pick(['light', 'dark']), style: pick(STYLE_IDS), hero: pick(['split', 'center']) }))
  }
  const reset = () => setCfg(defaults())

  const share = async () => {
    try { await navigator.clipboard.writeText(link); setNote(G.shared) } catch { setNote(G.shareFail) }
    setTimeout(() => setNote(''), 3500)
  }

  // ---------- trimiterea machetei ----------
  const shownName = cfg.name.trim() || ind.name
  const summary = [
    [G.sum.name, shownName],
    [G.sum.tagline, cfg.tagline.trim() || '—'],
    [G.sum.industry, ind.label],
    [G.sum.color, `${cfg.color} · ${cfg.mode === 'dark' ? G.dark : G.light}`],
    [G.sum.style, G.styles.find((s) => s.id === cfg.style).label],
    [G.sum.hero, cfg.hero === 'center' ? G.heroCenter : G.heroSplit],
    [G.sum.sections, cfg.sections.length ? SECTION_ORDER.filter((k) => cfg.sections.includes(k)).map((k) => G.sectionNames[k]).join(', ') : '—'],
    [G.sum.link, link],
  ]
  const details = summary.map(([k, v]) => `${k}: ${v}`).join('\n')

  const [status, setStatus] = useState('')
  const [bad, setBad] = useState([])
  const [busy, setBusy] = useState(false)
  const errs = [G.err, G.rate]

  const submit = async (e) => {
    e.preventDefault()
    if (busy) return
    const form = e.currentTarget
    const f = new FormData(form)
    const name = f.get('name')?.trim() || '', email = f.get('email')?.trim() || '', phone = f.get('phone')?.trim() || '', msg = f.get('msg')?.trim() || ''
    const wrong = [!name && 'name', !/^\S+@\S+\.\S+$/.test(email) && 'email', (digits(phone) < 7 || digits(phone) > 15) && 'phone'].filter(Boolean)
    setBad(wrong)
    if (wrong.length) { setStatus(G.err); form.querySelector(`[name="${wrong[0]}"]`)?.focus(); return }
    setBusy(true); setStatus(G.sending)
    const res = await sendLead({ source: 'playground', name, email, phone, message: msg, website: f.get('website'), project: G.project(shownName), details })
    setBusy(false)
    if (res === 'ok') { setStatus(G.thanks); setBad([]); form.reset(); return }
    if (res === 'invalid') { setStatus(G.err); return }
    if (res === 'rate') { setStatus(G.rate); return }
    setStatus(G.fallback)
    const body = `${G.fname}: ${name}\n${G.email}: ${email}\n${G.phone}: ${phone}\n\n${details}\n\n${msg}`
    window.location.assign(`mailto:${CONTACT.email}?subject=${encodeURIComponent(G.subject(shownName))}&body=${encodeURIComponent(body)}`)
  }

  const customColor = !PALETTE.includes(cfg.color)

  return (
    <>
      <section className="offer-hero wrap" id="top">
        <m.div {...fade(0)}><Label>{G.label}</Label></m.div>
        <m.h1 className="offer-title pg-title" {...fade(0.06)}>{G.t1}<span className="accent italic">{G.t2}</span></m.h1>
        <m.p className="offer-lead" {...fade(0.14)}>{G.lead}</m.p>
        <m.ol className="offer-how" {...fade(0.22)}>{G.how.map((h, i) => <li key={h}><b>{i + 1}</b>{h}</li>)}</m.ol>
      </section>

      <section className="pg wrap" aria-label={G.aria}>
        <div className="pg-stage" id="macheta">
          <div className="pg-bar">
            <Seg label={G.preview} value={device} onChange={setDevice} options={[['desktop', G.desktop], ['mobile', G.mobile]]} />
            <div className="pg-bar-r">
              <button type="button" className="pg-tool mono" onClick={random}>✦ {G.random}</button>
              <button type="button" className="pg-tool pg-share mono" onClick={share}>{G.share}</button>
            </div>
          </div>
          <div className={`pg-frame ${device}`}>
            {device === 'desktop' ? (
              <div className="pg-chrome"><span><i /><i /><i /></span><b className="mono">{domain(shownName)}</b></div>
            ) : <div className="pg-notch" />}
            <div className="pg-view" data-lenis-prevent>
              <Scaled width={device === 'desktop' ? 1200 : 390}><Mockup cfg={cfg} device={device} /></Scaled>
            </div>
          </div>
          <p className="pg-note" role="status">{note || G.previewNote}</p>
        </div>

        <div className="pg-controls">
          <Step n={1} title={G.s1}>
            <div className="pg-fields">
              <label className="field">
                <input value={cfg.name} maxLength={40} placeholder=" " onChange={(e) => set({ name: e.target.value })} />
                <span>{G.name}</span>
              </label>
              <label className="field">
                <input value={cfg.tagline} maxLength={90} placeholder=" " onChange={(e) => set({ tagline: e.target.value })} />
                <span>{G.tagline}</span>
              </label>
            </div>
          </Step>

          <Step n={2} title={G.s2}>
            <div className="pg-inds">
              {G.industries.map((d) => (
                <button type="button" key={d.id} className={`pg-ind ${cfg.industry === d.id ? 'on' : ''}`} aria-pressed={cfg.industry === d.id} onClick={() => pickIndustry(d.id)}>
                  <i style={{ background: d.color }} />{d.label}
                </button>
              ))}
            </div>
          </Step>

          <Step n={3} title={G.s3}>
            <div className="pg-colors" role="radiogroup" aria-label={G.s3}>
              {PALETTE.map((c) => (
                <button type="button" key={c} role="radio" aria-checked={cfg.color === c} aria-label={c} className={`pg-sw ${cfg.color === c ? 'on' : ''}`} style={{ '--c': c }} onClick={() => set({ color: c })} />
              ))}
              <label className={`pg-sw pg-custom ${customColor ? 'on' : ''}`} style={{ '--c': customColor ? cfg.color : 'transparent' }} title={G.custom}>
                <input type="color" value={cfg.color} aria-label={G.custom} onChange={(e) => set({ color: e.target.value })} />
                {!customColor && <span aria-hidden="true">+</span>}
              </label>
            </div>
            <div className="pg-row">
              <span className="mono muted">{G.mode}</span>
              <Seg label={G.mode} value={cfg.mode} onChange={(v) => set({ mode: v })} options={[['light', G.light], ['dark', G.dark]]} />
            </div>
          </Step>

          <Step n={4} title={G.s4}>
            <div className="osizes pg-styles">
              {G.styles.map((s) => (
                <button type="button" key={s.id} className={`osize pg-style-${s.id} ${cfg.style === s.id ? 'on' : ''}`} aria-pressed={cfg.style === s.id} onClick={() => set({ style: s.id })}>
                  <b>{s.label}</b><span>{s.hint}</span>
                </button>
              ))}
            </div>
            <div className="pg-row">
              <span className="mono muted">{G.hero}</span>
              <Seg label={G.hero} value={cfg.hero} onChange={(v) => set({ hero: v })} options={[['split', G.heroSplit], ['center', G.heroCenter]]} />
            </div>
          </Step>

          <Step n={5} title={G.s5} hint={G.s5hint}>
            <div className="ochecks">
              {SECTION_ORDER.map((k) => (
                <button type="button" key={k} role="checkbox" aria-checked={cfg.sections.includes(k)} className={`ocheck ${cfg.sections.includes(k) ? 'on' : ''}`} onClick={() => toggleSection(k)}>
                  <i aria-hidden="true" />{G.sectionNames[k]}
                </button>
              ))}
            </div>
          </Step>

          <div className="pg-actions">
            <a href="#trimite" className="btn btn-accent btn-lg" onClick={(e) => scrollTo(e, '#trimite')}>{G.want} <Arrow /></a>
            <div className="pg-links">
              <button type="button" className="osum-copy mono pg-share-m" onClick={share}>{G.share}</button>
              <button type="button" className="osum-copy mono" onClick={reset}>{G.reset}</button>
            </div>
            <p className="pg-note pg-note-m" role="status">{note}</p>
          </div>
        </div>
      </section>

      <section className="pg-send wrap" id="trimite">
        <div className="osum pg-send-card">
          <div>
            <h2 className="pg-send-title">{G.formTitle}</h2>
            <p className="pg-send-lead">{G.formLead}</p>
            <dl className="osum-list">
              {summary.slice(0, 7).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </div>
          <form className="osum-form" onSubmit={submit} noValidate>
            {[['name', 'text', 'name', G.fname], ['email', 'email', 'email', G.email], ['phone', 'tel', 'tel', G.phone]].map(([n, type, ac, label]) => (
              <label key={n} className={`field ${bad.includes(n) ? 'bad' : ''}`}>
                <input name={n} type={type} placeholder=" " autoComplete={ac} required aria-invalid={bad.includes(n)} inputMode={n === 'phone' ? 'tel' : undefined}
                  onInput={() => bad.includes(n) && setBad((b) => b.filter((x) => x !== n))} />
                <span>{label} <i aria-hidden="true">*</i></span>
              </label>
            ))}
            <label className="field"><textarea name="msg" rows="1" placeholder=" " /><span>{G.msg}</span></label>
            <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <button type="submit" className="btn btn-accent btn-lg" disabled={busy}>{G.send} <Arrow /></button>
            <p className={`form-status ${errs.includes(status) ? 'err' : ''}`} role="status">{status}</p>
          </form>
        </div>
      </section>

    </>
  )
}
