// Hero-ul paginii principale e HTML static (src/hero-html.js, pus în pagină de seo.js), ca să apară
// instant. Aici rămâne doar săgeata folosită în mai multe componente.
export function Arrow() {
  return (
    <svg className="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  )
}
