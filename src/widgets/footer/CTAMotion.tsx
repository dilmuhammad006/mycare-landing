'use client'

import type { PropsWithChildren } from 'react'
import { PLAY_ONCE } from '@shared/lib/scrollTrigger'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLayoutEffect, useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

// On enter the spotlight flickers on over the photo, the heading lines rise in, then the copy and
// button. While on screen the cover drifts with scroll and the light beam slowly breathes.
// Everything is server-rendered in its final state; this only animates towards it.
export const CTAMotion = ({ className, children }: PropsWithChildren<{ className?: string }>) => {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = ref.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo('[data-anim="cover"]', { yPercent: -5 }, {
        yPercent: 5,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true },
      })

      const breathe = gsap.to('[data-anim="beam"]', {
        autoAlpha: 0.45,
        duration: 2.6,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        paused: true,
      })

      gsap.timeline({
        defaults: { ease: 'expo.out' },
        scrollTrigger: { trigger: root, start: 'top 70%', toggleActions: PLAY_ONCE },
        onComplete: () => {
          breathe.play()
        },
      })
        // Lamp switching on: a couple of uneven flickers, then steady
        .fromTo('[data-anim="cover"]', { autoAlpha: 0 }, {
          keyframes: { autoAlpha: [0, 0.75, 0.2, 0.9, 0.55, 1] },
          duration: 1.1,
          ease: 'none',
        }, 0)
        .from('[data-anim="cover"]', { scale: 1.08, duration: 2.4, ease: 'power2.out' }, 0)
        .fromTo('[data-anim="beam"]', { autoAlpha: 0 }, {
          keyframes: { autoAlpha: [0, 1, 0.3, 1] },
          duration: 0.9,
          ease: 'none',
        }, 0.15)
        .from('[data-anim="line"]', { yPercent: 105, skewY: 6, duration: 1.3, stagger: 0.12 }, 0.3)
        .fromTo('[data-anim="copy"]', { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, stagger: 0.1 }, 0.7)
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} data-header-dark id="cta" aria-labelledby="cta-title" className={className}>
      {children}
    </section>
  )
}
