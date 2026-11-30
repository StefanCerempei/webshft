import { motion } from 'motion/react'
import { scrollTo } from '../utils.js'

const ease = [0.22, 1, 0.36, 1]
const fade = (delay) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, ease, delay } })

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true">
        <div className="blob b1" />
        <div className="blob b2" />
        <div className="blob b3" />
        <div className="hero-grid" />
      </div>
      <div className="wrap hero-inner">
        <motion.span className="pill" {...fade(0)}><i className="pulse" />Disponibil pentru proiecte noi</motion.span>
        <motion.h1 className="hero-title" {...fade(0.08)}>
          Facem <span className="outline">shift-ul</span> către un web care <span className="accent italic">vinde.</span>
        </motion.h1>
        <motion.div className="hero-bottom" {...fade(0.18)}>
          <p className="hero-lead">
            Site-uri de prezentare, magazine online și aplicații web — rapide, memorabile și construite
            să transforme vizitatorii în clienți.
          </p>
          <div className="hero-cta">
            <a href="#contact" className="btn btn-accent btn-lg" onClick={(e) => scrollTo(e, '#contact')}>
              Cere o ofertă gratuită <Arrow />
            </a>
            <a href="#proiecte" className="btn btn-ghost btn-lg" onClick={(e) => scrollTo(e, '#proiecte')}>
              Vezi proiectele
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export function Arrow() {
  return (
    <svg className="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  )
}
