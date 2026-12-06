import { m } from 'motion/react'

const ease = [0.22, 1, 0.36, 1]

// Text care apare linie cu linie, din spatele unei măști
export function SplitLines({ lines, className, delay = 0, animate, as = 'h2', children }) {
  const Tag = m[as]
  const trigger = animate === undefined
    ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.3 } }
    : { initial: 'hidden', animate: animate ? 'show' : 'hidden' }
  return (
    <Tag className={className} aria-label={lines.join(' ')} {...trigger}>
      {lines.map((l, i) => (
        <span className="line-mask" key={i} aria-hidden="true">
          <m.span
            className="line"
            variants={{ hidden: { y: '110%' }, show: { y: '0%' } }}
            transition={{ duration: 1, ease, delay: delay + i * 0.08 }}
          >
            {l}{i === lines.length - 1 && children}
          </m.span>
        </span>
      ))}
    </Tag>
  )
}

export function FadeUp({ children, delay = 0, className, as = 'div', ...rest }) {
  const Comp = m[as]
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </Comp>
  )
}

export function Label({ children }) {
  return <span className="label"><i />{children}</span>
}

// link „vezi mai mult” către pagina completă a secțiunii
export function SeeMore({ href, children }) {
  return (
    <FadeUp className="see-more">
      <a href={href} className="see-more-link">
        <span className="sm-text">{children}</span>
        <span className="sm-go" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
      </a>
    </FadeUp>
  )
}
