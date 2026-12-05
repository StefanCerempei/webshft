// WebMCP: unelte pe care agenții AI din browser le pot apela direct pe pagină
// (navigator.modelContext, https://webmachinelearning.github.io/webmcp/).
// În browserele fără WebMCP nu face nimic.
import { CONTACT, FAQ, MAINTENANCE_FROM, OFFER, PLANS, PROJECTS, SERVICES, href } from './data.js'

const text = (value) => ({ content: [{ type: 'text', text: typeof value === 'string' ? value : JSON.stringify(value, null, 2) }] })
const url = (path) => new URL(path, window.location.origin).href

const TOOLS = [
  {
    name: 'calculeaza_pret',
    description: 'Prețul de pornire (în euro, fără TVA) pentru un tip de proiect webshft: landing page, site de prezentare, magazin online, CRM sau aplicație web + CRM. Întoarce prețul, ce include și linkul către calculatorul cu tipul preselectat.',
    inputSchema: {
      type: 'object',
      properties: {
        tip: { type: 'string', enum: OFFER.types.map((t) => t.id), description: 'Tipul proiectului: landing, prezentare, magazin, crm sau aplicatie.' },
      },
      required: ['tip'],
    },
    annotations: { readOnlyHint: true },
    execute: async ({ tip }) => {
      const t = OFFER.types.find((x) => x.id === tip)
      if (!t) return text(`Tip necunoscut. Tipuri posibile: ${OFFER.types.map((x) => x.id).join(', ')}.`)
      return text({
        tip: t.title,
        pret_de_la: `€${t.price}`,
        moneda: 'EUR, fără TVA',
        descriere: t.desc,
        mentenanta_optionala: `de la €${MAINTENANCE_FROM}/lună`,
        nota: 'Este prețul de pornire. Oferta finală, cu preț și termen, se trimite în scris după o discuție scurtă, în maximum 24 de ore.',
        calculator: url(`${href('oferta')}?tip=${t.id}`),
      })
    },
  },
  {
    name: 'lista_servicii_si_pachete',
    description: 'Serviciile oferite de webshft și pachetele de preț (Start, Business, Pro), cu ce include fiecare.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    execute: async () => text({
      servicii: SERVICES.map((s) => ({ nume: s.title, descriere: s.desc })),
      pachete: PLANS.map((p) => ({ nume: p.name, pentru: p.for, pret_de_la: `€${p.price}`, include: p.features })),
      pagina: url(href('preturi')),
    }),
  },
  {
    name: 'lista_proiecte',
    description: 'Proiecte reale realizate de webshft (portofoliu), cu tipul proiectului, țara clientului și linkul.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    execute: async () => text(PROJECTS.map((p) => ({ nume: p.title, tip: p.type, tara: p.place, descriere: p.desc, link: p.url }))),
  },
  {
    name: 'contact_webshft',
    description: 'Datele de contact webshft (email, telefon, formular) și răspunsurile la întrebările frecvente despre termene, plată și mentenanță.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    execute: async () => text({
      email: CONTACT.email,
      telefon: CONTACT.phone,
      formular: url(href('contact')),
      raspuns: 'în maximum 24 de ore',
      intrebari_frecvente: FAQ.map((f) => ({ intrebare: f.q, raspuns: f.a })),
    }),
  },
]

export function registerWebMcpTools() {
  const mc = typeof navigator !== 'undefined' && navigator.modelContext
  if (!mc) return
  try {
    if (typeof mc.registerTool === 'function') TOOLS.forEach((t) => mc.registerTool(t))
    else if (typeof mc.provideContext === 'function') mc.provideContext({ tools: TOOLS })
  } catch (e) {
    console.warn('WebMCP: uneltele nu au putut fi înregistrate', e)
  }
}
