import { useEffect, useState } from 'react'
import { GOOGLE_REVIEWS, LANG, T } from '../data.js'
import { FadeUp, Label, SplitLines } from './Reveal.jsx'
import { Arrow } from './Hero.jsx'

// Recenziile din Google se iau prin /api/reviews.php (cheia Places API stă pe server, în webshft-config.php).
// Dacă endpointul nu e configurat sau nu răspunde, rămân recenziile scrise manual în src/site.js.
const STATIC = {
  rating: GOOGLE_REVIEWS.list.length ? GOOGLE_REVIEWS.list.reduce((s, r) => s + r.rating, 0) / GOOGLE_REVIEWS.list.length : 0,
  count: GOOGLE_REVIEWS.list.length,
  reviews: GOOGLE_REVIEWS.list,
}

function Stars({ value, size = 16 }) {
  return (
    <span className="stars" role="img" aria-label={`${value.toFixed(1)} / 5`} style={{ '--s': `${size}px` }}>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, value - i))
        return (
          <svg key={i} viewBox="0 0 24 24" aria-hidden="true">
            <defs><linearGradient id={`st${i}-${fill}`}><stop offset={fill} stopColor="currentColor" /><stop offset={fill} stopColor="rgba(255,255,255,0.14)" /></linearGradient></defs>
            <path fill={`url(#st${i}-${fill})`} d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
          </svg>
        )
      })}
    </span>
  )
}

export function GoogleG({ size = 18 }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.5-4.5 2.4-7.2 2.4-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
    </svg>
  )
}

const fmtDate = (r) => {
  if (r.time) return r.time // text relativ trimis de Google („acum 2 luni”)
  if (!r.date) return ''
  const d = new Date(`${r.date}-01T00:00:00`)
  return isNaN(d) ? r.date : d.toLocaleDateString(LANG === 'en' ? 'en-US' : 'ro-RO', { month: 'long', year: 'numeric' })
}

function Card({ r, i }) {
  const R = T.reviews
  const [open, setOpen] = useState(false)
  const long = (r.text || '').length > 260
  return (
    <FadeUp className="review-card" delay={(i % 3) * 0.06}>
      <div className="review-top">
        <Stars value={r.rating} />
        <GoogleG />
      </div>
      {r.text && <p className={long && !open ? 'clamp' : ''}>{r.text}</p>}
      {long && <button className="review-more" onClick={() => setOpen(!open)}>{open ? R.less : R.more}</button>}
      <div className="review-author">
        {r.photo
          ? <img src={r.photo} alt="" width="36" height="36" loading="lazy" referrerPolicy="no-referrer" />
          : <i aria-hidden="true">{(r.author || '?').trim().charAt(0).toUpperCase()}</i>}
        <span><b>{r.author}</b><small>{fmtDate(r) || R.from}</small></span>
      </div>
    </FadeUp>
  )
}

export default function Reviews() {
  const R = T.reviews
  const [data, setData] = useState(STATIC)
  const [links, setLinks] = useState({ write: GOOGLE_REVIEWS.writeUrl, maps: GOOGLE_REVIEWS.mapsUrl })

  useEffect(() => {
    const ctrl = new AbortController()
    fetch(`/api/reviews.php?lang=${LANG}`, { signal: ctrl.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((d) => {
        if (!d?.ok) return
        if (d.reviews?.length) setData({ rating: d.rating || 0, count: d.count || d.reviews.length, reviews: d.reviews })
        setLinks((l) => ({ write: l.write || d.writeUrl || '', maps: l.maps || d.url || '' }))
      })
      .catch(() => {})
    return () => ctrl.abort()
  }, [])

  const has = data.reviews.length > 0
  if (!has && !links.write && !links.maps) return null

  return (
    <section className="reviews wrap" id="recenzii">
      <div className="reviews-head">
        <div>
          <Label>{R.label}</Label>
          <SplitLines lines={R.title} className="h2" />
        </div>
        <FadeUp className="reviews-summary">
          {has && (
            <div className="reviews-score">
              <b>{data.rating.toFixed(1).replace('.', LANG === 'en' ? '.' : ',')}</b>
              <span><Stars value={data.rating} size={18} /><small>{R.count(data.count)}</small></span>
            </div>
          )}
          <div className="reviews-actions">
            {links.write && <a href={links.write} target="_blank" rel="noopener noreferrer" className="btn btn-accent">{R.rate} <Arrow /></a>}
            {links.maps && <a href={links.maps} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><GoogleG size={16} /> {R.all}</a>}
          </div>
        </FadeUp>
      </div>
      {has
        ? <div className="reviews-grid">{data.reviews.slice(0, 6).map((r, i) => <Card key={(r.author || '') + i} r={r} i={i} />)}</div>
        : <FadeUp className="reviews-empty"><GoogleG size={28} /><p>{R.empty}</p></FadeUp>}
    </section>
  )
}
