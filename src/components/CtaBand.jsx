import { FadeUp } from './Reveal.jsx'
import { Arrow } from './Hero.jsx'
import { OFFER_HREF } from '../data.js'

// Bandă de final de pagină: calculator de preț + contact
export default function CtaBand() {
  return (
    <section className="cta-band wrap">
      <FadeUp className="cta-band-inner">
        <span className="cta-band-title">Proiectul tău poate fi <em>următorul.</em></span>
        <div className="cta-band-btns">
          <a href={OFFER_HREF} className="btn btn-accent btn-lg">Calculează prețul <Arrow /></a>
          <a href="/contact/" className="btn btn-ghost btn-lg">Hai să vorbim</a>
        </div>
      </FadeUp>
    </section>
  )
}
