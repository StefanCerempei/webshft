import { LANG, T } from '../data.js'
import { LANGS, PATHS, rememberLang } from '../i18n.js'

// Comutator RO / EN: duce la aceeași pagină în cealaltă limbă și reține alegerea,
// ca detectarea automată după locație să nu o mai schimbe.
export default function LangSwitch({ page = 'acasa', className = '' }) {
  const key = PATHS[page] ? page : 'acasa'
  const search = typeof window !== 'undefined' ? window.location.search : ''
  return (
    <div className={`lang-switch ${className}`} role="group" aria-label={T.lang.label}>
      {LANGS.map((l) => (
        <a key={l} href={PATHS[key][l] + search} hrefLang={l} lang={l}
          className={l === LANG ? 'on' : ''} aria-current={l === LANG ? 'true' : undefined}
          title={l === LANG ? undefined : T.lang.switchTo}
          onClick={() => rememberLang(l)}>
          {l.toUpperCase()}
        </a>
      ))}
    </div>
  )
}
