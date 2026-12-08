import { useEffect } from 'react'

const REVEAL_SELECTOR = '[data-reveal]:not(.is-visible)'

/**
 * Showcase-only motion helpers (never shipped in the npm package):
 * - scroll reveal: adds `.is-visible` to `[data-reveal]` elements when they enter the viewport.
 *   A MutationObserver picks up nodes mounted later (route changes, language switch, tabs),
 *   so nothing stays hidden after navigating between pages;
 * - spotlight: feeds the cursor position to `.spotlight-card` elements as CSS variables.
 *
 * Hidden "before reveal" states only exist while `<html>` has `.motion-ready`, which is set here.
 * If JS fails, IntersectionObserver is missing or the user prefers reduced motion, content stays visible.
 */
export function useSiteMotion() {
  useEffect(() => {
    const root = document.documentElement
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion || typeof IntersectionObserver === 'undefined' || typeof MutationObserver === 'undefined') {
      root.classList.remove('motion-ready')
      return
    }

    const intersection = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-visible')
          intersection.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.04 },
    )

    const observeWithin = (scope: ParentNode) => {
      if (scope instanceof Element && scope.matches(REVEAL_SELECTOR)) intersection.observe(scope)
      scope.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach((target) => intersection.observe(target))
    }

    observeWithin(document)

    const mutation = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (node instanceof Element) observeWithin(node)
        })
      }
    })
    mutation.observe(document.body, { childList: true, subtree: true })
    root.classList.add('motion-ready')

    return () => {
      mutation.disconnect()
      intersection.disconnect()
      root.classList.remove('motion-ready')
    }
  }, [])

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
