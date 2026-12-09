import { useEffect, useRef } from 'react'
import { LANG } from './data.js'

// Trimite o cerere la backend-ul PHP (public/api/lead.php), care o salvează în CRM.
// Rezultat: 'ok' | 'invalid' | 'rate' | 'fail' (fail = serverul nu răspunde; atunci folosim emailul).
export async function sendLead(data) {
  try {
    const r = await fetch('/api/lead.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, lang: LANG }),
    })
    if (r.ok) return 'ok'
    if (r.status === 422) return 'invalid'
    if (r.status === 429) return 'rate'
    return 'fail'
  } catch {
    return 'fail'
  }
}

// Datele alese în calculatorul rapid de cost, preluate de formularul de proiect (pe aceeași pagină
// printr-un eveniment, pe altă pagină prin sessionStorage).
const PREFILL_KEY = 'webshft-prefill'
export const PREFILL_EVENT = 'webshft:prefill'

export function sendPrefill(data, targetHref) {
  const el = document.getElementById('inquiry')
  if (el) {
    window.dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail: data }))
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -80, duration: 1.2 })
    else el.scrollIntoView({ behavior: 'smooth' })
    return
  }
  try { sessionStorage.setItem(PREFILL_KEY, JSON.stringify(data)) } catch { /* fără stocare: formularul pornește gol */ }
  window.location.href = `${targetHref}#inquiry`
}

export function takePrefill() {
  try {
    const raw = sessionStorage.getItem(PREFILL_KEY)
    sessionStorage.removeItem(PREFILL_KEY)
    return raw ? JSON.parse(raw) : null
  } catch { return null }
}

export const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)
export const phoneOk = (s) => { const d = s.replace(/\D/g, '').length; return d >= 7 && d <= 15 }

// „exemplu.ro” → „https://exemplu.ro”; null dacă nu arată a adresă de site
export function normalizeUrl(s) {
  const t = s.trim()
  if (!t) return null
  try {
    const u = new URL(/^https?:\/\//i.test(t) ? t : `https://${t}`)
    return /\.[a-z]{2,}$/i.test(u.hostname) ? u.href : null
  } catch { return null }
}

// momentul în care formularul a apărut pe ecran (serverul respinge trimiterile făcute în sub 3 secunde)
export function useStartTime() {
  const t = useRef(0)
  useEffect(() => { t.current = Date.now() }, [])
  return t
}
