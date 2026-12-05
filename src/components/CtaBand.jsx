import { FadeUp } from './Reveal.jsx'
import { Arrow } from './Hero.jsx'
import { OFFER_HREF, T, href } from '../data.js'

// Bandă de final de pagină: calculator de preț + contact
export default function CtaBand() {
  return (
    <section className="cta-band wrap">
      <FadeUp className="cta-band-inner">
        <span className="cta-band-title">{T.cta.t1}<em>{T.cta.t2}</em></span>
        <div className="cta-band-btns">
          <a href={OFFER_HREF} className="btn btn-accent btn-lg">{T.cta.offer} <Arrow /></a>
          <a href={href('contact')} className="btn btn-ghost btn-lg">{T.cta.talk}</a>
        </div>
      </FadeUp>
    </section>
  )
}
