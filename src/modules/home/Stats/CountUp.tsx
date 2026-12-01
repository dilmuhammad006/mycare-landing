'use client'

import { PLAY_ONCE } from '@shared/lib/scrollTrigger'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLayoutEffect, useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

const format = (value: number) => `${new Intl.NumberFormat('en-US').format(Math.round(value))}+`

// Server-renders the final number (crawlers and no-JS see it); counts up from 0 once scrolled into view
export const CountUp = ({ value, className }: { value: number, className?: string }) => {
  const ref = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const counter = { value: 0 }
    el.textContent = format(0)

    const tween = gsap.to(counter, {
      value,
      duration: 1.8,
      ease: 'power3.out',
      onUpdate: () => {
        el.textContent = format(counter.value)
      },
      scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: PLAY_ONCE },
    })

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
      el.textContent = format(value)
    }
  }, [value])

  return (
    <span ref={ref} className={className}>
      {format(value)}
    </span>
  )
}
