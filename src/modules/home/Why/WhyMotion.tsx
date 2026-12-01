'use client'

import type { PropsWithChildren } from 'react'
import { PLAY_ONCE } from '@shared/lib/scrollTrigger'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLayoutEffect, useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

// Wraps the Why cards track.
// - Mobile: pins the section and turns vertical scroll into a horizontal pass through the cards.
// - Every size: plays each card's inner entrance once it scrolls in (the card itself is revealed by RevealGroup).
//   Hooks: data-anim="line" (rises out of an overflow-hidden parent), "fade", "corner", "rise-img".
export const WhyMotion = ({ className, children }: PropsWithChildren<{ className?: string }>) => {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const track = ref.current
    const section = track?.closest('section')
    if (!track || !section) {
      return
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mm = gsap.matchMedia()

    // User-driven, so it stays on with reduced motion
    mm.add('(max-width: 767px)', () => {
      // How far the last card must travel to sit fully in view with the same side padding as the first
      const distance = () => {
        const last = track.lastElementChild as HTMLElement
        const padding = Number.parseFloat(getComputedStyle(track).paddingLeft)
        return Math.max(0, last.offsetLeft + last.offsetWidth + padding - track.clientWidth)
      }
      const cards = track.children.length
      gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'center center',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          // Settle on the nearest card when the finger stops
          snap: { snapTo: 1 / (cards - 1), directional: false, delay: 0.1, duration: 0.4, ease: 'power1.inOut' },
          invalidateOnRefresh: true,
        },
      })
    })

    const ctx = gsap.context(() => {
      if (reduceMotion) {
        return
      }
      gsap.utils.toArray<HTMLElement>('article').forEach((card) => {
        const q = gsap.utils.selector(card)
        // Starts a beat after the card itself begins to rise (RevealGroup)
        gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: PLAY_ONCE },
        })
          .from(q('[data-anim="rise-img"]'), { yPercent: 16, autoAlpha: 0, duration: 1.6 }, 0.3)
          .from(q('[data-anim="line"]'), { yPercent: 110, duration: 1.2, stagger: 0.12 }, 0.4)
          .from(q('[data-anim="fade"]'), { y: 18, autoAlpha: 0, duration: 1.1, stagger: 0.12 }, 0.5)
          .from(q('[data-anim="corner"]'), { scale: 0, transformOrigin: 'top right', duration: 0.9 }, 0.6)
      })
    }, track)

    return () => {
      ctx.revert()
      mm.revert()
    }
  }, [])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
