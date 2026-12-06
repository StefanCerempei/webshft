import { useEffect } from 'react'

export function scrollTo(e, href) {
  if (!href?.startsWith('#')) return
  e.preventDefault()
  const el = document.querySelector(href)
  if (window.__lenis) window.__lenis.scrollTo(el ?? 0, { offset: 0, duration: 1.4 })
  else (el ?? document.body).scrollIntoView({ behavior: 'smooth' })
}

// smooth scroll
export function useLenis() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // încărcat după ce pagina e afișată, ca să nu întârzie prima randare
    let lenis, id, stop = false
    const start = () => import('lenis').then(({ default: Lenis }) => {
      if (stop) return
      lenis = new Lenis({ lerp: 0.1 })
      window.__lenis = lenis
      const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf) }
      id = requestAnimationFrame(raf)
    })
    const idle = window.requestIdleCallback ? requestIdleCallback(start, { timeout: 2000 }) : setTimeout(start, 600)
    return () => {
      stop = true
      if (window.cancelIdleCallback) cancelIdleCallback(idle); else clearTimeout(idle)
      cancelAnimationFrame(id); lenis?.destroy(); window.__lenis = null
    }
  }, [])
}
