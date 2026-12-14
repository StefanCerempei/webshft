import { useEffect, useState } from 'react'
import { PLAYGROUND, PLAYGROUND_HREF } from '../data.js'
import { FadeUp, Label } from './Reveal.jsx'
import { Arrow } from './Hero.jsx'
import Mockup, { Scaled } from './Mockup.jsx'
import { PALETTE, domain } from '../mockup.js'

const G = PLAYGROUND
const SHOW = [
  { industry: 'restaurant', color: '#c8a24a', mode: 'light', style: 'elegant' },
  { industry: 'beauty', color: '#e0457b', mode: 'light', style: 'modern' },
  { industry: 'constructii', color: '#ff5c39', mode: 'dark', style: 'bold' },
  { industry: 'clinica', color: '#2563eb', mode: 'light', style: 'modern' },
]

// Pe prima pagină: vizitatorul scrie numele și vede macheta schimbându-se; butonul duce în playground cu numele completat
export default function PlaygroundTeaser() {
  const [name, setName] = useState('')
  const [i, setI] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setI((x) => (x + 1) % SHOW.length), 2800)
    return () => clearInterval(id)
  }, [])
  const s = SHOW[i]
  const ind = G.industries.find((d) => d.id === s.industry)
  const cfg = { name, tagline: '', hero: 'split', sections: [], ...s }

  return (
    <section className="pgt wrap" id="playground">
      <FadeUp className="pgt-inner">
        <div className="pgt-text">
          <Label>{G.teaser.label}</Label>
          <h2 className="pgt-title">{G.teaser.title}</h2>
          <p>{G.teaser.lead}</p>
          <form className="pgt-form" action={PLAYGROUND_HREF} method="get">
            <input type="hidden" name="i" value={s.industry} />
            <input type="hidden" name="c" value={s.color.slice(1)} />
            <input name="n" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} placeholder={G.teaser.ph} aria-label={G.teaser.ph} />
            <button type="submit" className="btn btn-accent">{G.teaser.go} <Arrow /></button>
          </form>
          <div className="pgt-dots" aria-hidden="true">{PALETTE.slice(0, 6).map((c) => <i key={c} style={{ background: c }} />)}</div>
        </div>
        <div className="pgt-vis" aria-hidden="true">
          <div className="pg-frame desktop pgt-frame">
            <div className="pg-chrome"><span><i /><i /><i /></span><b className="mono">{domain(name || ind.name)}</b></div>
            <div className="pgt-view"><Scaled width={1200}><Mockup cfg={cfg} /></Scaled></div>
          </div>
        </div>
      </FadeUp>
    </section>
  )
}
