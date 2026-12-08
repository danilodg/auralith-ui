import { useEffect } from 'react'

/**
 * Showcase-only motion helpers (never shipped in the npm package):
 * - scroll reveal: adds `.is-visible` to `[data-reveal]` elements when they enter the viewport;
 * - spotlight: feeds the cursor position to `.spotlight-card` elements as CSS variables.
 *
 * Hidden "before reveal" states only exist while `<html>` has `.motion-ready`, which is set here.
 * If JS fails, IntersectionObserver is missing or the user prefers reduced motion, content stays visible.
 */
export function useLandingMotion(dependencyKey: string) {
  useEffect(() => {
    const root = document.documentElement
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      root.classList.remove('motion-ready')
      return
    }

    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)'))

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )

    targets.forEach((target) => observer.observe(target))
    root.classList.add('motion-ready')

    return () => {
      observer.disconnect()
    }
  }, [dependencyKey])

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    function handlePointerMove(event: PointerEvent) {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>('.spotlight-card') : null
      if (!target) return
      const rect = target.getBoundingClientRect()
      target.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
      target.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
    }

    document.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => document.removeEventListener('pointermove', handlePointerMove)
  }, [])
}
