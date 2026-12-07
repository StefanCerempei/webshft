import { FadeUp } from './Reveal.jsx'
import { PAGESPEED, T } from '../data.js'

const STATS = T.stats
const R = 22
const LEN = 2 * Math.PI * R

// cerc de scor ca în raportul Google PageSpeed
function Gauge({ score, label }) {
  return (
    <div className="gauge">
      <svg viewBox="0 0 56 56" width="64" height="64" aria-hidden="true">
        <circle cx="28" cy="28" r={R} className="gauge-bg" />
        <circle cx="28" cy="28" r={R} className="gauge-val" strokeDasharray={`${(LEN * score) / 100} ${LEN}`} />
      </svg>
      <b>{score}</b>
      <span>{label}</span>
    </div>
  )
}

export default function Manifesto() {
  const S = T.speed
  return (
    <section className="manifesto wrap" id="manifest">
      <div className="stats">
        {STATS.map(([n, l], i) => (
          <FadeUp key={l} className="stat" delay={i * 0.06}><b>{n}</b><span>{l}</span></FadeUp>
        ))}
      </div>
      <FadeUp className="speed">
        <div className="speed-text">
          <span className="mono">{S.label}</span>
          <p>{S.note}</p>
          <a href={PAGESPEED.url} target="_blank" rel="noopener noreferrer">{S.live} ↗</a>
        </div>
        <div className="speed-gauges">
          {PAGESPEED.scores.map((v, i) => <Gauge key={i} score={v} label={S.metrics[i]} />)}
        </div>
      </FadeUp>
    </section>
  )
}
