// Sigla webshft (doar semnul, fără fundal). Aceeași formă ca public/logo.svg și public/favicon.svg.
export default function LogoMark({ size = 30 }) {
  return (
    <svg className="logo-mark" viewBox="185 181 438 446" width={size} height={size} aria-hidden="true" focusable="false">
      <rect x="197" y="193" width="358" height="358" fill="#c4f56a" /><rect x="257" y="268" width="134" height="45" fill="#111318" /><rect x="313" y="350" width="134" height="45" fill="#111318" /><rect x="361" y="432" width="135" height="45" fill="#111318" /><rect x="372" y="443" width="113" height="23" fill="#f5f5f0" /><path d="M570 242H619V615H245V567H570Z" fill="#f5f5f0" /><rect x="589" y="186" width="30" height="30" fill="#777d86" /><rect x="189" y="593" width="30" height="30" fill="#777d86" />
    </svg>
  )
}
