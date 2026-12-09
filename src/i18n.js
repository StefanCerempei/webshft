// Limbile site-ului: română la rădăcină (/servicii/), engleză sub /en/ (/en/services/).
// Cheia unei pagini = data-page din index.html (aceeași în ambele limbi).
export const LANGS = ['ro', 'en']

export const PATHS = {
  acasa: { ro: '/', en: '/en/' },
  servicii: { ro: '/servicii/', en: '/en/services/' },
  proiecte: { ro: '/proiecte/', en: '/en/projects/' },
  crm: { ro: '/crm/', en: '/en/crm/' },
  proces: { ro: '/proces/', en: '/en/process/' },
  preturi: { ro: '/preturi/', en: '/en/pricing/' },
  contact: { ro: '/contact/', en: '/en/contact/' },
  oferta: { ro: '/oferta/', en: '/en/quote/' },
  despre: { ro: '/despre/', en: '/en/about/' },
  termeni: { ro: '/termeni/', en: '/en/terms/' },
  audit: { ro: '/audit-gratuit/', en: '/en/free-audit/' },
  industrii: { ro: '/industrii/', en: '/en/industries/' },
  // paginile de industrie (textele în src/content/industries-ro.js / industries-en.js)
  'ind-car-rental': { ro: '/industrii/inchirieri-auto/', en: '/en/industries/car-rental/' },
  'ind-construction': { ro: '/industrii/constructii/', en: '/en/industries/construction/' },
  'ind-furniture': { ro: '/industrii/producatori-mobila/', en: '/en/industries/furniture-manufacturers/' },
  'ind-restaurants': { ro: '/industrii/restaurante/', en: '/en/industries/restaurants-hospitality/' },
  'ind-beauty': { ro: '/industrii/saloane-infrumusetare/', en: '/en/industries/beauty-salons/' },
  'ind-real-estate': { ro: '/industrii/imobiliare/', en: '/en/industries/real-estate/' },
  'ind-clinics': { ro: '/industrii/clinici-medicale/', en: '/en/industries/medical-clinics/' },
}

export const langFromPath = (path) => (/^\/en(\/|$)/.test(path) ? 'en' : 'ro')

// Alegerea manuală a vizitatorului (butonul RO / EN); are prioritate față de detectarea automată
export const LANG_KEY = 'webshft-lang'

export function rememberLang(lang) {
  try { localStorage.setItem(LANG_KEY, lang) } catch { /* mod privat: doar nu reținem */ }
}

// Scriptul din <head> al fiecărei pagini (îl pune seo.js), rulat înainte de React:
// fără o alegere salvată, vizitatorii din România și Moldova (după fusul orar al dispozitivului)
// primesc română, restul engleză. Roboții nu sunt redirecționați: indexează ambele limbi prin hreflang.
export const LANG_REDIRECT_SCRIPT = `(function(){try{
var ua=navigator.userAgent||'';
if(navigator.webdriver||/bot|crawl|spider|slurp|lighthouse|headless|preview|facebookexternalhit|embedly|whatsapp|telegram/i.test(ua))return;
var cur=/^\\/en(\\/|$)/.test(location.pathname)?'en':'ro',want=null;
try{want=localStorage.getItem('${LANG_KEY}')}catch(e){}
if(want!=='ro'&&want!=='en'){var tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
want=/^Europe\\/(Bucharest|Chisinau|Tiraspol)$/.test(tz)?'ro':'en'}
if(want===cur)return;
var alt=document.querySelector('link[rel="alternate"][hreflang="'+want+'"]');
if(alt)location.replace(alt.getAttribute('href').replace(/^https?:\\/\\/[^\\/]+/,'')+location.search+location.hash);
}catch(e){}})();`
