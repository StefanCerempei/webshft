import { motion } from 'motion/react'
import { T, href } from '../data.js'

const H = T.hero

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
        <motion.span className="pill" {...fade(0)}><i className="pulse" />{H.pill}</motion.span>
        <motion.h1 className="hero-title" {...fade(0.08)}>
          {H.t1}<span className="outline">{H.t2}</span>{H.t3}<span className="accent italic">{H.t4}</span>
        </motion.h1>
        <motion.div className="hero-bottom" {...fade(0.18)}>
          <p className="hero-lead">
            {H.lead}
          </p>
          <div className="hero-cta">
            <a href={href('oferta')} className="btn btn-accent btn-lg">
              {H.offer} <Arrow />
            </a>
            <a href={href('proiecte')} className="btn btn-ghost btn-lg">
              {H.work}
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
