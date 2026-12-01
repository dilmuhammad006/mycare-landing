'use client'

import type { PropsWithChildren } from 'react'
import { useLayoutEffect, useRef } from 'react'

const SPEED = 40 // px per second
const CONTAINER = 1200
const GUTTER = 16
// How many px a card's top and bottom edges pull in once it reaches the viewport edge
const SHRINK = 20

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

// Endless, draggable card strip. The children are rendered twice (second copy hidden from AT),
// so wrapping the offset by one copy's width is seamless. Cards get shorter as they near the edges.
export const HighlightsMarquee = ({ children }: PropsWithChildren) => {
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!viewport || !track) {
      return
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const cards = Array.from(track.querySelectorAll<HTMLElement>('[data-card]'))
    let boxes: Array<{ left: number, width: number }> = []
    let half = 0
    let width = 0
    let start = 0

    const measure = () => {
      width = viewport.clientWidth
      start = Math.max(GUTTER, (width - CONTAINER) / 2)
      half = track.scrollWidth / 2
      boxes = cards.map(card => ({ left: card.offsetLeft, width: card.offsetWidth }))
    }
    measure()

    let offset = 0
    let velocity = reduced ? 0 : SPEED
    let hovered = false
    let dragging = false
    let lastPointerX = 0
    let visible = false
    let frame = 0
    let last = 0

    const render = () => {
      const x = start - (((offset % half) + half) % half)
      track.style.transform = `translate3d(${x}px,0,0)`

      cards.forEach((card, i) => {
        const box = boxes[i]!
        const left = x + box.left
        const center = left + box.width / 2
        // Right side: shrink from 60% of the viewport to its edge. Left side: shrink while sliding out.
        const right = clamp((center - width * 0.6) / (width * 0.4), 0, 1.25)
        const leaving = clamp((start - left) / box.width, 0, 1)
        card.style.setProperty('--s', `${(Math.max(right, leaving) * SHRINK).toFixed(1)}px`)
      })
    }

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      if (!dragging) {
        // Ease towards the target speed so hover pauses and resumes smoothly
        const target = reduced || hovered ? 0 : SPEED
        velocity += (target - velocity) * Math.min(1, dt * 4)
        offset += velocity * dt
      }
      render()
      frame = requestAnimationFrame(tick)
    }

    const play = () => {
      if (!frame) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }
    const pause = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting
      if (visible) {
        play()
      }
      else {
        pause()
      }
    })
    observer.observe(viewport)

    const onResize = () => {
      measure()
      render()
    }
    const onEnter = () => {
      hovered = true
    }
    const onLeave = () => {
      hovered = false
    }
    const onDown = (e: PointerEvent) => {
      dragging = true
      lastPointerX = e.clientX
      viewport.setPointerCapture(e.pointerId)
    }
    const onMove = (e: PointerEvent) => {
      if (!dragging) {
        return
      }
      offset -= e.clientX - lastPointerX
      lastPointerX = e.clientX
      if (!visible || !frame) {
        render()
      }
    }
    const onUp = () => {
      dragging = false
      velocity = 0
    }

    window.addEventListener('resize', onResize)
    viewport.addEventListener('pointerenter', onEnter)
    viewport.addEventListener('pointerleave', onLeave)
    viewport.addEventListener('pointerdown', onDown)
    viewport.addEventListener('pointermove', onMove)
    viewport.addEventListener('pointerup', onUp)
    viewport.addEventListener('pointercancel', onUp)
    render()

    return () => {
      pause()
      observer.disconnect()
      window.removeEventListener('resize', onResize)
      viewport.removeEventListener('pointerenter', onEnter)
      viewport.removeEventListener('pointerleave', onLeave)
      viewport.removeEventListener('pointerdown', onDown)
      viewport.removeEventListener('pointermove', onMove)
      viewport.removeEventListener('pointerup', onUp)
      viewport.removeEventListener('pointercancel', onUp)
    }
  }, [])

  return (
    <div ref={viewportRef} className="cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing">
      {/* Inline transform matches the first rendered frame, so there is no jump on hydration */}
      <div
        ref={trackRef}
        className="flex w-max items-stretch will-change-transform"
        style={{ transform: `translate3d(max(${GUTTER}px, calc((100vw - ${CONTAINER}px) / 2)),0,0)` }}
      >
        {children}
      </div>
    </div>
  )
}
