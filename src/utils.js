import { useEffect } from 'react'
import Lenis from 'lenis'

export function scrollTo(e, href) {
  if (!href?.startsWith('#')) return
  e.preventDefault()
  const el = document.querySelector(href)
  if (window.__lenis) window.__lenis.scrollTo(el ?? 0, { offset: 0, duration: 1.4 })
  else (el ?? document.body).scrollIntoView({ behavior: 'smooth' })
}

// pe paginile secundare, linkurile #sectiune duc înapoi pe prima pagină
export const homeHref = (href, home) => (home || !href.startsWith('#') ? href : `/${href}`)

// smooth scroll
export function useLenis() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.1 })
    window.__lenis = lenis
    let id
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf) }
    id = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(id); lenis.destroy(); window.__lenis = null }
  }, [])
}
