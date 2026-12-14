// Culori, stiluri și utilitare pentru macheta din playground (src/components/Mockup.jsx).
import { LANG } from './data.js'

export const PALETTE = ['#c6ff3d', '#2563eb', '#0ea5a4', '#1f7a4d', '#c8a24a', '#ff5c39', '#e0457b', '#7b5cff', '#222222']
export const SECTION_ORDER = ['servicii', 'despre', 'produse', 'galerie', 'preturi', 'programare', 'recenzii', 'contact']

export const STYLES = {
  modern: { head: "'Inter Tight', system-ui, sans-serif", weight: 700, track: '-0.03em', radius: 16, btn: 999, upper: false },
  elegant: { head: "Georgia, 'Times New Roman', serif", weight: 400, track: '-0.01em', radius: 2, btn: 2, upper: true },
  bold: { head: "'Bricolage Grotesque Variable', 'Bricolage Grotesque', system-ui, sans-serif", weight: 800, track: '-0.04em', radius: 6, btn: 8, upper: false },
}

// ---------- culori ----------
const rgb = (hex) => {
  const h = hex.replace('#', '')
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}
const toHex = (c) => '#' + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('')
export const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return toHex(x.map((v, i) => v + (y[i] - v) * t)) }
const lum = (hex) => {
  const [r, g, b] = rgb(hex).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
export const isHex = (s) => /^#?[0-9a-f]{6}$/i.test(s || '')

export function hsl(hex) {
  let [r, g, b] = rgb(hex).map((v) => v / 255)
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2
  if (max === min) return [0, 0, l * 100]
  const d = max - min, s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
  const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4
  return [h * 60, s * 100, l * 100]
}

export function theme(color, mode) {
  const dark = mode === 'dark'
  const L = lum(color)
  const bg = dark ? '#0f0f12' : '#fbfaf7'
  // pe fundal deschis, o culoare foarte deschisă (ex. lime) nu se poate citi ca text: o închidem
  const ink = dark ? (L < 0.12 ? mix(color, '#ffffff', 0.55) : color) : (L > 0.4 ? mix(color, '#000000', 0.5) : color)
  const btn = dark && L < 0.04 ? '#f3f3ef' : color
  return {
    '--mk-p': color, '--mk-btn': btn, '--mk-on': lum(btn) > 0.45 ? '#111113' : '#ffffff', '--mk-ink': ink,
    '--mk-bg': bg, '--mk-surface': dark ? '#18181d' : '#ffffff', '--mk-text': dark ? '#f3f3ef' : '#17171b',
    '--mk-muted': dark ? '#a3a3ab' : '#65656e', '--mk-line': dark ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.08)',
    '--mk-tint': mix(color, bg, dark ? 0.86 : 0.91),
  }
}

// nume -> „numele.ro”, pentru bara de adresă
export const slug = (name) => (name || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 28) || 'site'
export const domain = (name) => `${slug(name)}.${LANG === 'en' ? 'com' : 'ro'}`
