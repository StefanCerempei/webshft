import { FadeUp } from './Reveal.jsx'

const STATS = [['<1s', 'timp de încărcare țintă'], ['95+', 'scor Lighthouse'], ['100%', 'cod custom, fără șabloane'], ['24h', 'răspuns la orice cerere']]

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
