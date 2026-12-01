'use client'

import { useEffect, useRef } from 'react'

const COUNT = 5200
const INTRO_MS = 1800 // particles spark in and the sphere expands the first time it is seen
const TILT = 0.32 // radians the sphere leans towards the viewer, so both poles show

// Screen-space bands (in sphere radii, +y = down) where each half fades in from the dark gap
const WHITE_FROM = -0.02
const WHITE_TO = -0.3
const ORANGE_FROM = 0.06
const ORANGE_TO = 0.32

const DEEP_ORANGE = [226, 96, 28]
const PEACH = [255, 222, 186]
const YELLOW = [232, 196, 72]

const smooth = (t: number) => {
  const c = Math.min(1, Math.max(0, t))
  return c * c * (3 - 2 * c)
}
const mix = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t))

// A thin shell (hollow middle, bright rim) with points spread evenly by latitude,
// so they bunch up into bright caps at the poles
const createPoints = () =>
  Array.from({ length: COUNT }, () => {
    const lat = (Math.random() * 2 - 1) * (Math.PI / 2)
    const lon = Math.random() * Math.PI * 2
    const radius = 0.965 + Math.random() * 0.035
    return {
      x: Math.cos(lat) * Math.cos(lon) * radius,
      y: Math.sin(lat) * radius,
      z: Math.cos(lat) * Math.sin(lon) * radius,
      glint: Math.random(), // per-point brightness / occasional sparkle
      tint: Math.random(), // picks the odd yellow speck in the orange half
    }
  })

export const ParticleSphere = ({ className }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) {
      return
    }

    const points = createPoints()
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const tiltCos = Math.cos(TILT)
    const tiltSin = Math.sin(TILT)
    let angle = 0
    let introStart: number | null = reduceMotion ? 0 : null
    let frame = 0
    let visible = false
    let size = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      size = canvas.clientWidth
      canvas.width = size * dpr
      canvas.height = size * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = () => {
      const intro = introStart === null ? 0 : reduceMotion ? 1 : Math.min(1, (performance.now() - introStart) / INTRO_MS)
      const expand = 1 - (1 - intro) ** 4 // ease-out
      const half = size / 2
      const radius = half * 0.94 * (0.55 + 0.45 * expand)
      const cos = Math.cos(angle)
      const sin = Math.sin(angle)
      ctx.clearRect(0, 0, size, size)
      ctx.globalCompositeOperation = 'lighter'

      for (const p of points) {
        // Spin around the sphere's own axis, then tilt it towards the viewer
        const rx = p.x * cos - p.z * sin
        const rz = p.x * sin + p.z * cos
        const y = p.y * tiltCos - rz * tiltSin
        const z = p.y * tiltSin + rz * tiltCos
        const depth = (z + 1) / 2 // 0 = back, 1 = front

        let color: number[]
        let alpha: number
        if (y < 0) {
          // Cool half: grey-to-white specks
          const shade = 165 + p.glint * 90
          color = [shade, shade, shade]
          alpha = smooth((y - WHITE_FROM) / (WHITE_TO - WHITE_FROM)) * (0.5 + 0.5 * p.glint)
        }
        else {
          // Warm half: deep orange by the gap, heating up to peach at the bottom pole
          color = p.tint < 0.1 ? YELLOW : mix(DEEP_ORANGE, PEACH, smooth((y - 0.62) / 0.36))
          alpha = smooth((y - ORANGE_FROM) / (ORANGE_TO - ORANGE_FROM)) * (0.55 + 0.45 * p.glint)
        }
        // Each point sparks in at its own moment during the intro
        alpha *= smooth(intro * 1.5 - p.glint * 0.5)
        if (alpha < 0.02) {
          continue
        }

        ctx.fillStyle = `rgba(${color[0]},${color[1]},${color[2]},${alpha * (0.45 + 0.55 * depth)})`
        const dot = 0.7 + depth * 0.8 + (p.glint > 0.97 ? 0.9 : 0)
        ctx.fillRect(half + rx * radius, half + y * radius, dot, dot)
      }
    }

    const tick = () => {
      angle += 0.003
      draw()
      frame = visible ? requestAnimationFrame(tick) : 0
    }

    // Only animate while on screen
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && introStart === null) {
        introStart = performance.now()
      }
      if (visible && !frame && !reduceMotion) {
        frame = requestAnimationFrame(tick)
      }
    })

    const resizeObserver = new ResizeObserver(() => {
      resize()
      draw()
    })

    resize()
    draw()
    observer.observe(canvas)
    resizeObserver.observe(canvas)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      resizeObserver.disconnect()
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden className={className} />
}
