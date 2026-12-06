// Hero-ul paginii principale, ca HTML static. seo.js îl pune direct în index.html la build (și în dev),
// înaintea aplicației React, ca titlul mare să apară imediat, fără să aștepte JavaScript-ul.
// Animația de intrare e în CSS (.hero-in în index.css). Textele vin din src/content/*.js (T.hero).
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

const ARROW = '<svg class="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>'

export function heroHtml(H, href) {
  return `<section class="hero" id="top">`
    + `<div class="hero-bg" aria-hidden="true"><div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div><div class="hero-grid"></div></div>`
    + `<div class="wrap hero-inner">`
    + `<span class="pill hero-in" style="--d:0s"><i class="pulse"></i>${esc(H.pill)}</span>`
    + `<h1 class="hero-title hero-rise">${esc(H.t1)}<span class="outline">${esc(H.t2)}</span>${esc(H.t3)}<span class="accent italic">${esc(H.t4)}</span></h1>`
    + `<div class="hero-bottom hero-in" style="--d:.18s">`
    + `<p class="hero-lead">${esc(H.lead)}</p>`
    + `<div class="hero-cta">`
    + `<a href="${href('oferta')}" class="btn btn-accent btn-lg">${esc(H.offer)} ${ARROW}</a>`
    + `<a href="${href('proiecte')}" class="btn btn-ghost btn-lg">${esc(H.work)}</a>`
    + `</div></div></div></section>`
}
