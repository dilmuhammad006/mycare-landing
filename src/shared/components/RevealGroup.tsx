'use client'

import type { ElementType, HTMLAttributes, PropsWithChildren } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLayoutEffect, useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

interface RevealGroupProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType
  className?: string
  // Vertical offset each item rises from
  distance?: number
  stagger?: number
}

// Reveals descendants marked `data-reveal` as they scroll into view, batching the ones that
// arrive together. Server-rendered content stays visible without JS or with reduced motion.
export const RevealGroup = ({
  as: Tag = 'div',
  className,
  distance = 40,
  stagger = 0.1,
  children,
  ...rest
}: PropsWithChildren<RevealGroupProps>) => {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = ref.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('[data-reveal]')
      gsap.set(items, { y: distance, autoAlpha: 0, scale: 0.97 })

      ScrollTrigger.batch(items, {
        start: 'top 88%',
        once: true,
        onEnter: batch => gsap.to(batch, {
          y: 0,
          autoAlpha: 1,
          scale: 1,
          duration: 1.1,
          ease: 'expo.out',
          stagger,
          overwrite: true,
        }),
      })
    }, root)

    return () => ctx.revert()
  }, [distance, stagger])

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  )
}
