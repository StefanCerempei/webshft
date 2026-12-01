import { ABOUT } from '../data.js'
import { Label } from './Reveal.jsx'

// Începutul paginii /despre/ (urmează cifrele și procesul, vezi pages.jsx)
export default function About() {
  return (
    <section className="terms about wrap page-top">
      <Label>Despre noi</Label>
      <h1>Despre webshft</h1>
      <p className="about-lead">{ABOUT.lead}</p>
      {ABOUT.paragraphs.map((p) => <p key={p}>{p}</p>)}
    </section>
  )
}
