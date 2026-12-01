'use client'

import type { PropsWithChildren } from 'react'
import { gsap } from 'gsap'
import { useLayoutEffect, useRef } from 'react'

// Heading lines rise out of their masks one after another on load (the hero is above the fold, so no
// scroll trigger). Server-rendered in its final state; this only animates towards it.
export const AboutHeroMotion = ({ className, children }: PropsWithChildren<{ className?: string }>) => {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = ref.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-anim="line"]', { yPercent: 110, duration: 1.3, stagger: 0.12, ease: 'expo.out', delay: 0.15 })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} aria-labelledby="about-title" className={className}>
      {children}
    </section>
  )
}
