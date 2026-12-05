import { ABOUT, T } from '../data.js'
import { Label } from './Reveal.jsx'

// Începutul paginii /despre/ (urmează cifrele și procesul, vezi pages.jsx)
export default function About() {
  return (
    <section className="terms about wrap page-top">
      <Label>{T.about.label}</Label>
      <h1>{T.about.title}</h1>
      <p className="about-lead">{ABOUT.lead}</p>
      {ABOUT.paragraphs.map((p) => <p key={p}>{p}</p>)}
    </section>
  )
}
