// Piese comune pentru formularele noi (cerere de proiect, audit gratuit): câmp cu etichetă plutitoare,
// alegere dintr-o listă (butoane radio arătate ca „chips”), bifa de acord GDPR și capcana pentru roboți.
import { useId } from 'react'
import { TERMS_HREF } from '../data.js'

export function Field({ label, error, textarea = false, required = false, hint, className = '', ...rest }) {
  const id = useId()
  const Tag = textarea ? 'textarea' : 'input'
  return (
    <div className={`field-wrap ${className}`}>
      <label className={`field ${error ? 'bad' : ''}`} htmlFor={id}>
        <Tag id={id} placeholder=" " aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-e` : hint ? `${id}-h` : undefined}
          required={required} {...(textarea ? { rows: 4 } : {})} {...rest} />
        <span>{label}{required && <i aria-hidden="true"> *</i>}</span>
      </label>
      {error ? <small className="ferr" id={`${id}-e`} role="alert">{error}</small> : hint ? <small className="fhint" id={`${id}-h`}>{hint}</small> : null}
    </div>
  )
}

// un singur răspuns dintr-o listă; tastatura merge ca la orice grup radio (săgeți, Tab)
export function Choice({ legend, name, options, value, onChange, error, required = false }) {
  const id = useId()
  return (
    <fieldset className={`choice ${error ? 'bad' : ''}`} aria-describedby={error ? `${id}-e` : undefined}>
      <legend>{legend}{required && <i aria-hidden="true"> *</i>}</legend>
      <div className="chips">
        {options.map((o, i) => (
          <label key={o} className={value === i ? 'on' : ''}>
            <input type="radio" name={name} value={i} checked={value === i} onChange={() => onChange(i)} />
            {o}
          </label>
        ))}
      </div>
      {error && <small className="ferr" id={`${id}-e`} role="alert">{error}</small>}
    </fieldset>
  )
}

export function Consent({ text, linkText, checked, onChange, error }) {
  const id = useId()
  return (
    <div className="field-wrap">
      <label className={`consent ${error ? 'bad' : ''}`} htmlFor={id}>
        <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)}
          aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-e` : undefined} />
        <i aria-hidden="true" />
        <span>{text} <a href={`${TERMS_HREF}#date`} target="_blank" rel="noopener">{linkText}</a>.</span>
      </label>
      {error && <small className="ferr" id={`${id}-e`} role="alert">{error}</small>}
    </div>
  )
}

// câmp ascuns: oamenii nu-l văd, roboții îl completează (backend-ul ignoră atunci cererea)
export function Honeypot() {
  return (
    <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
  )
}
