import { FadeUp } from './Reveal.jsx'
import { T } from '../data.js'

const STATS = T.stats

export default function Manifesto() {
  return (
    <section className="manifesto wrap" id="manifest">
      <div className="stats">
        {STATS.map(([n, l], i) => (
          <FadeUp key={l} className="stat" delay={i * 0.06}><b>{n}</b><span>{l}</span></FadeUp>
        ))}
      </div>
    </section>
  )
}
