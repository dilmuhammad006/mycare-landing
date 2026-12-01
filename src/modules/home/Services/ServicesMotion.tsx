'use client'

import type { PropsWithChildren } from 'react'
import { PLAY_ONCE } from '@shared/lib/scrollTrigger'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useLayoutEffect, useRef } from 'react'

gsap.registerPlugin(ScrollTrigger, SplitText)

// Drives all motion for the server-rendered Services markup (found via data-anim / data-step hooks).
// Without JS, or with reduced motion, the section simply renders in its final state.
export const ServicesMotion = ({ className, children }: PropsWithChildren<{ className?: string }>) => {
  const rootRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const ctx = gsap.context(() => {
      // Intro column: brackets fly in, heading lines rise out of a mask, lead fades up
      const heading = SplitText.create('[data-anim="heading"]', { type: 'lines', mask: 'lines', autoSplit: true })
      gsap.timeline({
        defaults: { ease: 'expo.out' },
        scrollTrigger: { trigger: root, start: 'top 75%', toggleActions: PLAY_ONCE },
      })
        .from('[data-anim="corner-bl"]', { x: 24, y: -12, autoAlpha: 0, duration: 1 }, 0)
        .from('[data-anim="corner-tr"]', { x: -24, y: 12, autoAlpha: 0, duration: 1 }, 0)
        .from('[data-anim="eyebrow-text"]', { y: 10, autoAlpha: 0, duration: 0.7 }, 0.15)
        .from(heading.lines, { yPercent: 110, duration: 1.2, stagger: 0.1 }, 0.2)
        .from('[data-anim="lead"]', { y: 24, autoAlpha: 0, duration: 1 }, 0.5)

      // Timeline progress: --p drives both the fill height and the glowing tip
      const list = root.querySelector('[data-anim="steps"]')
      gsap.fromTo('[data-anim="track"]', { '--p': 0 }, {
        '--p': 1,
        'ease': 'none',
        'scrollTrigger': { trigger: list, start: 'top 60%', end: 'bottom 60%', scrub: 0.5 },
      })

      // Each step plays in when the line reaches it and rewinds when scrolling back up
      gsap.utils.toArray<HTMLElement>('[data-step]').forEach((step) => {
        const q = gsap.utils.selector(step)
        step.dataset.active = 'false'

        const tl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } })
          .fromTo(q('[data-step-circle]'), { scale: 0.85 }, { scale: 1, duration: 0.7, ease: 'back.out(3)' }, 0)
          .fromTo(q('[data-step-ring]'), { scale: 1, autoAlpha: 0.6 }, {
            scale: 2.2,
            autoAlpha: 0,
            duration: 0.9,
            ease: 'power2.out',
            immediateRender: false,
          }, 0)
          .fromTo(q('[data-step-body]'), { y: 20, autoAlpha: 0.3 }, { y: 0, autoAlpha: 1, duration: 0.9 }, 0.05)
          .fromTo(q('[data-step-corner]'), { scale: 0 }, { scale: 1, duration: 0.6, transformOrigin: 'top right' }, 0.25)

        ScrollTrigger.create({
          trigger: step,
          start: 'top 60%',
          onEnter: () => {
            step.dataset.active = 'true'
            tl.play()
          },
          onLeaveBack: () => {
            step.dataset.active = 'false'
            tl.reverse()
          },
        })
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  )
}
