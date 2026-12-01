'use client'

import type { PropsWithChildren } from 'react'
import { PLAY_ONCE } from '@shared/lib/scrollTrigger'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLayoutEffect, useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

// Inner entrances for the Benefits bento (the cards themselves are revealed by RevealGroup).
// Everything is server-rendered in its final state; this only animates towards it.
export const BenefitsMotion = ({ className, children }: PropsWithChildren<{ className?: string }>) => {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const root = ref.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const onView = (selector: string, build: (tl: gsap.core.Timeline, el: HTMLElement) => void) =>
      gsap.utils.toArray<HTMLElement>(selector).forEach((el) => {
        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: { trigger: el, start: 'top 82%', toggleActions: PLAY_ONCE },
        })
        build(tl, el)
      })

    const ctx = gsap.context(() => {
      // Phone floats up into the card
      onView('[data-anim="phone"]', (tl, el) => {
        tl.from(el, { yPercent: 18, autoAlpha: 0, duration: 1.6 }, 0.2)
      })

      // Service chips pop in one after another
      onView('[data-anim="chips"]', (tl, el) => {
        tl.from(el.children, { y: 16, scale: 0.9, autoAlpha: 0, duration: 0.7, stagger: 0.06, ease: 'back.out(2)' }, 0.3)
      })

      // Tracking checklist: rows slide in, then the done steps tick off in order
      onView('[data-anim="track"]', (tl, el) => {
        const q = gsap.utils.selector(el)
        tl.from(q('[data-row]'), { x: 20, autoAlpha: 0, duration: 0.6, stagger: 0.08 }, 0.2)
          .from(q('[data-check="done"]'), { scale: 0, duration: 0.45, stagger: 0.28, ease: 'back.out(3)' }, 0.7)
          .from(q('[data-row-highlight]'), { scaleX: 0, transformOrigin: 'left', duration: 0.8 }, 0.5)
      })

      // Order status: the line grows to the current step
      onView('[data-anim="status"]', (tl, el) => {
        const q = gsap.utils.selector(el)
        tl.from(q('[data-status-row]'), { y: 14, autoAlpha: 0, duration: 0.6, stagger: 0.15 }, 0.2)
          .from(q('[data-status-fill]'), { scaleY: 0, transformOrigin: 'top', duration: 0.9, ease: 'power2.inOut' }, 0.5)
      })

      // Doctor card and banner copy
      onView('[data-anim="rise"]', (tl, el) => {
        tl.from(el, { y: 20, autoAlpha: 0, duration: 0.9 }, 0.25)
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
