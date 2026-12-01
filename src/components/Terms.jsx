import { CONTACT, MAINTENANCE_FROM } from '../data.js'
import { Label } from './Reveal.jsx'

// Pagina /termeni/. Text simplu, fără clauze juridice inventate: ce e scris aici descrie
// cum funcționează site-ul. Condițiile unui proiect anume sunt în oferta și contractul lui.
const UPDATED = '1 decembrie 2026'

export default function Terms() {
  return (
    <section className="terms wrap page-top">
      <Label>Legal</Label>
      <h1>Termeni și condiții</h1>
      <p className="mono">Ultima actualizare: {UPDATED}</p>

      <h2>Despre site</h2>
      <p>Site-ul webb2go.com prezintă serviciile studioului webshft: site-uri de prezentare, magazine online, aplicații web și CRM la comandă. Folosind site-ul, ești de acord cu termenii de mai jos.</p>

      <h2>Prețuri și oferte</h2>
      <ul>
        <li>Prețurile afișate sunt prețuri de pornire („de la”), în euro, fără TVA.</li>
        <li>Calculatorul de preț de pe pagina <a href="/oferta/">Calculează prețul</a> oferă o estimare orientativă, nu o ofertă fermă.</li>
        <li>Prețul final, termenul de livrare și modul de plată se stabilesc în oferta scrisă pe care o primești după o discuție, iar pentru proiectele acceptate, în contract.</li>
        <li>Mentenanța lunară pornește de la €{MAINTENANCE_FROM} și este opțională.</li>
      </ul>

      <h2>Datele pe care ni le trimiți</h2>
      <p>Formularul de contact nu salvează date pe site: deschide aplicația ta de email cu mesajul completat, iar tu decizi dacă îl trimiți. Datele din mesajele primite (nume, email, detaliile proiectului) le folosim doar ca să îți răspundem și să pregătim oferta.</p>
      <p>Site-ul încarcă fonturi de la Google Fonts, deci browserul tău se conectează la serverele Google când deschizi pagina.</p>

      <h2>Proiecte din portofoliu</h2>
      <p>Proiectele prezentate sunt realizate de webshft pentru clienții lor. Numele, siglele și capturile aparțin clienților respectivi și sunt afișate ca exemple de lucru. Linkurile duc la site-uri externe, pentru conținutul cărora nu răspundem.</p>

      <h2>Conținutul site-ului</h2>
      <p>Textele, designul și codul acestui site aparțin webshft. Le poți cita sau trimite mai departe cu link către sursă, dar nu le poți copia integral în alt site.</p>

      <h2>Contact</h2>
      <p>Pentru orice întrebare despre acești termeni, scrie-ne la <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> sau folosește pagina de <a href="/contact/">contact</a>.</p>
    </section>
  )
}
