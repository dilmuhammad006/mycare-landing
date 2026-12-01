'use client'

import type { PropsWithChildren } from 'react'
import { useEffect, useRef } from 'react'

// Native horizontal scroller (touch, trackpad, keyboard) that mouse users can also drag.
// A drag that actually moved swallows the click it ends with, so it doesn't open the card underneath.
export const BlogSlider = ({ className, children }: PropsWithChildren<{ className?: string }>) => {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) {
      return
    }

    let startX = 0
    let startScroll = 0
    let dragging = false
    let moved = false

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) {
        return
      }
      dragging = true
      moved = false
      startX = e.clientX
      startScroll = el.scrollLeft
      // Snapping would fight the drag; it is restored on release
      el.style.scrollSnapType = 'none'
    }
    const onMove = (e: PointerEvent) => {
      if (dragging) {
        // Capture only once it is a real drag: capturing on press retargets the click to the
        // scroller, so a plain click would never reach the card link
        if (!moved && Math.abs(e.clientX - startX) > 5) {
          moved = true
          el.setPointerCapture(e.pointerId)
        }
        el.scrollLeft = startScroll - (e.clientX - startX)
      }
    }
    const onUp = () => {
      if (dragging) {
        dragging = false
        el.style.scrollSnapType = ''
      }
    }
    const onClick = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault()
        e.stopPropagation()
        moved = false
      }
    }
    // Images are draggable by default, which would hijack the gesture
    const onDragStart = (e: DragEvent) => e.preventDefault()

    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onUp)
    el.addEventListener('dragstart', onDragStart)
    el.addEventListener('click', onClick, true)

    return () => {
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('pointercancel', onUp)
      el.removeEventListener('dragstart', onDragStart)
      el.removeEventListener('click', onClick, true)
    }
  }, [])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
