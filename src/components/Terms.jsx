import { TERMS, T, href } from '../data.js'
import { Label } from './Reveal.jsx'

// Pagina /termeni/. Textul e în TERMS din data.js (folosit și pentru versiunea Markdown).
// Căile (/oferta/, /contact/) și emailul din text devin linkuri.
const path = (k) => href(k).replace(/\//g, '\\/')
const LINKS = new RegExp(`(${path('oferta')}|${path('contact')}|[\\w.]+@[\\w.]+\\.[a-z]+)`)

function Linked({ text }) {
  // split cu grup de captură: pozițiile impare sunt potrivirile
  return text.split(LINKS).map((part, i) => (i % 2
    ? <a key={i} href={part.includes('@') ? `mailto:${part}` : part}>{part}</a>
    : part))
}

export default function Terms() {
  return (
    <section className="terms wrap page-top">
      <Label>{T.terms.label}</Label>
      <h1>{T.terms.title}</h1>
      <p className="mono">{T.terms.updated}: {TERMS.updated}</p>
      {TERMS.sections.map((s) => (
        <div key={s.title} id={s.id}>
          <h2>{s.title}</h2>
          {s.text?.map((t) => <p key={t}><Linked text={t} /></p>)}
          {s.list && <ul>{s.list.map((t) => <li key={t}><Linked text={t} /></li>)}</ul>}
        </div>
      ))}
    </section>
  )
}
