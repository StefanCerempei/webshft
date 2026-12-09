// Hero-ul paginii principale, ca HTML static. seo.js îl pune direct în index.html la build (și în dev),
// înaintea aplicației React, ca titlul mare să apară imediat, fără să aștepte JavaScript-ul.
// Animația de intrare e în CSS (.hero-in în index.css). Textele vin din src/content/*.js (T.hero).
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

const ARROW = '<svg class="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>'

// Primul ecran: titlul și butoanele în stânga, în dreapta un site și un CRM făcute de noi (RELOQ, proiect real),
// iar dedesubt doar cifre verificabile (T.hero.trust). „Consultanță gratuită” duce la secțiunea #consult de mai jos.
export function heroHtml(H, href) {
  const trust = (H.trust ?? []).map(([v, l]) => `<li><b>${esc(v)}</b><span>${esc(l)}</span></li>`).join('')
  return `<section class="hero" id="top">`
    + `<div class="hero-bg" aria-hidden="true"><div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div><div class="hero-grid"></div></div>`
    + `<div class="wrap hero-inner hero-split">`
    + `<div class="hero-copy">`
    + `<span class="pill hero-in" style="--d:0s"><i class="pulse"></i>${esc(H.pill)}</span>`
    + `<h1 class="hero-title hero-rise">${esc(H.t1)}<span class="outline">${esc(H.t2)}</span>${esc(H.t3)}<span class="accent italic">${esc(H.t4)}</span></h1>`
    + `<p class="hero-lead hero-in" style="--d:.12s">${esc(H.lead)}</p>`
    + `<div class="hero-cta hero-in" style="--d:.2s">`
    + `<a href="#consult" class="btn btn-accent btn-lg">${esc(H.offer)} ${ARROW}</a>`
    + `<a href="${href('proiecte')}" class="btn btn-ghost btn-lg">${esc(H.work)}</a>`
    + `</div>`
    + `<a href="${href('oferta')}" class="hero-price hero-in" style="--d:.26s">${esc(H.price)} →</a>`
    + `</div>`
    + `<div class="hero-visual hero-in" style="--d:.3s">`
    + `<figure class="hv-site"><div class="hv-bar" aria-hidden="true"><i></i><i></i><i></i><span>app.reloqmove.com</span></div>`
    + `<img src="/hero/site.webp" width="640" height="480" alt="${esc(H.site)}" decoding="async" fetchpriority="low" /></figure>`
    + `<figure class="hv-crm"><div class="hv-bar" aria-hidden="true"><i></i><i></i><i></i><span>${esc(H.crmLabel)}</span></div>`
    + `<img src="/hero/crm.webp" width="960" height="520" alt="${esc(H.crm)}" decoding="async" loading="lazy" /></figure>`
    + `<span class="hv-tag mono" aria-hidden="true"><i class="pulse"></i>${esc(H.live)} · RELOQ</span>`
    + `</div>`
    + `</div>`
    + (trust ? `<ul class="wrap hero-trust hero-in" style="--d:.34s">${trust}</ul>` : '')
    + `</section>`
}
