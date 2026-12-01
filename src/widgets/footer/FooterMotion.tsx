'use client'

import type { PropsWithChildren } from 'react'
import { PLAY_ONCE } from '@shared/lib/scrollTrigger'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLayoutEffect, useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

// Footer entrances: the columns fade up, then on the teal band the wordmark letters rise one by one
// and the slogan lines follow. Everything is server-rendered in its final state; this only animates towards it.
export const FooterMotion = ({ className, children }: PropsWithChildren<{ className?: string }>) => {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = ref.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-anim="col"]', {
        y: 30,
        autoAlpha: 0,
        duration: 1,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: { trigger: root, start: 'top 85%', toggleActions: PLAY_ONCE },
      })

      gsap.timeline({
        defaults: { ease: 'expo.out' },
        scrollTrigger: { trigger: '[data-anim="band"]', start: 'top 90%', toggleActions: PLAY_ONCE },
      })
        .from('[data-anim="letter"]', { yPercent: 110, duration: 1.2, stagger: 0.06 })
        .from('[data-anim="slogan"]', { yPercent: 110, duration: 1, stagger: 0.08 }, 0.25)
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <footer ref={ref} data-header-dark id="contact" className={className}>
      {children}
    </footer>
  )
}
