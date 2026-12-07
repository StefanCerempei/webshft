import { LANG } from './data.js'

// Trimite o cerere la backend-ul PHP (public/api/lead.php), care o salvează în CRM.
// Rezultat: 'ok' | 'invalid' | 'rate' | 'fail' (fail = serverul nu răspunde; atunci folosim emailul).
export async function sendLead(data) {
  try {
    const r = await fetch('/api/lead.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, lang: LANG }),
    })
    if (r.ok) return 'ok'
    if (r.status === 422) return 'invalid'
    if (r.status === 429) return 'rate'
    return 'fail'
  } catch {
    return 'fail'
  }
}
