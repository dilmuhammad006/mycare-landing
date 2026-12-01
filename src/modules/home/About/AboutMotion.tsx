'use client'

import type { PropsWithChildren } from 'react'
import { PLAY_ONCE } from '@shared/lib/scrollTrigger'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useLayoutEffect, useRef } from 'react'

gsap.registerPlugin(ScrollTrigger, SplitText)

const UNREAD = '#CACACA'
const READ = '#0F1115'

// About statement: a short entrance, then the section pins and the text darkens letter by letter
// with scroll, like it is being read. Hooks: Eyebrow's data-anim parts and data-anim="statement".
export const AboutMotion = ({ className, children }: PropsWithChildren<{ className?: string }>) => {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const root = ref.current
    const section = root?.closest('section')
    if (!root || !section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const ctx = gsap.context(() => {
      gsap.timeline({
        defaults: { ease: 'expo.out' },
        scrollTrigger: { trigger: root, start: 'top 80%', toggleActions: PLAY_ONCE },
      })
        .from('[data-anim="corner-bl"]', { x: 24, y: -12, autoAlpha: 0, duration: 1 }, 0)
        .from('[data-anim="corner-tr"]', { x: -24, y: 12, autoAlpha: 0, duration: 1 }, 0)
        .from('[data-anim="eyebrow-text"]', { y: 10, autoAlpha: 0, duration: 0.7 }, 0.15)
        .from('[data-anim="statement"]', { y: 40, autoAlpha: 0, duration: 1.2 }, 0.2)

      SplitText.create('[data-anim="statement"]', {
        type: 'words,chars',
        autoSplit: true,
        // Re-split on resize/font load; returning the tween lets SplitText clean it up each time
        onSplit: self => gsap.fromTo(self.chars, { color: UNREAD }, {
          color: READ,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: {
            trigger: section,
            start: 'center center',
            end: '+=110%',
            pin: true,
            scrub: 0.4,
          },
        }),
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
