'use client'

import type { LucideIcon } from 'lucide-react'
import { gsap } from 'gsap'
import { Baby, FlaskConical, Hospital, Pill, Stethoscope, Syringe } from 'lucide-react'
import { useEffect, useRef } from 'react'

const SIZE = 320
const C = SIZE / 2
const NODE_R = 17
const HUB_R = 26

interface OrbitNode {
  icon: LucideIcon
  angle: number
}

const ORBITS: Array<{ radius: number, spin: 1 | -1, duration: number, nodes: OrbitNode[] }> = [
  {
    radius: 78,
    spin: 1,
    duration: 60,
    nodes: [
      { icon: Syringe, angle: -90 },
      { icon: Stethoscope, angle: 30 },
      { icon: Baby, angle: 150 },
    ],
  },
  {
    radius: 128,
    spin: -1,
    duration: 90,
    nodes: [
      { icon: FlaskConical, angle: -30 },
      { icon: Pill, angle: 90 },
      { icon: Hospital, angle: 210 },
    ],
  },
]

// "Everything in one app": service nodes orbit the MyCare hub and send pulses into it
export const PlatformOrbit = ({ className }: { className?: string }) => {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = svgRef.current
    if (!svg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true })

      ORBITS.forEach((orbit, i) => {
        const turn = 360 * orbit.spin
        tl.to(`[data-orbit="${i}"]`, { rotation: turn, svgOrigin: `${C} ${C}`, duration: orbit.duration, ease: 'none', repeat: -1 }, 0)
        // Icons turn back the other way so they stay upright
        tl.to(`[data-orbit="${i}"] [data-upright]`, { rotation: -turn, transformOrigin: '50% 50%', duration: orbit.duration, ease: 'none', repeat: -1 }, 0)
      })

      gsap.utils.toArray<SVGCircleElement>('[data-pulse]').forEach((pulse, i) => {
        const from = Number(pulse.dataset.pulse)
        tl.fromTo(pulse, { attr: { cx: from - NODE_R }, opacity: 0 }, {
          keyframes: [
            { opacity: 1, duration: 0.2 },
            { attr: { cx: HUB_R + 4 }, duration: 1.6, ease: 'power1.in' },
            { opacity: 0, duration: 0.2 },
          ],
          repeat: -1,
          repeatDelay: 1.2,
        }, i * 0.45)
      })

      // Entrance, played the first time the illustration scrolls into view
      const intro = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } })
        .from('[data-hub]', { scale: 0, svgOrigin: `${C} ${C}`, duration: 1, ease: 'back.out(2)' }, 0)
        .from('[data-ring]', { scale: 0.6, autoAlpha: 0, svgOrigin: `${C} ${C}`, duration: 1.2, stagger: 0.12 }, 0.1)
        .from('[data-node]', { scale: 0, transformOrigin: '50% 50%', duration: 0.8, ease: 'back.out(2.2)', stagger: 0.08 }, 0.35)
        .from('[data-spoke]', { autoAlpha: 0, duration: 0.8, stagger: 0.05 }, 0.5)

      tl.to('[data-hub-glow]', { scale: 1.25, opacity: 0, svgOrigin: `${C} ${C}`, duration: 2.4, ease: 'power2.out', repeat: -1 }, 0)

      // Run only while on screen
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          intro.play()
          tl.play()
        }
        else {
          tl.pause()
        }
      })
      observer.observe(svg)
      return () => observer.disconnect()
    }, svg)

    return () => ctx.revert()
  }, [])

  return (
    <svg ref={svgRef} viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden className={className}>
      <defs>
        <pattern id="po-dots" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="7" r="0.9" fill="rgba(255,255,255,0.14)" />
        </pattern>
        <radialGradient id="po-fade">
          <stop offset="0.35" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="po-mask">
          <rect width={SIZE} height={SIZE} fill="url(#po-fade)" />
        </mask>
        <radialGradient id="po-hub" cx="0.35" cy="0.3">
          <stop offset="0" stopColor="#7FF0E6" />
          <stop offset="1" stopColor="#1FA99D" />
        </radialGradient>
      </defs>

      {/* Dotted grid fading out from the centre */}
      <rect width={SIZE} height={SIZE} fill="url(#po-dots)" mask="url(#po-mask)" />

      {ORBITS.map(orbit => (
        <circle
          key={orbit.radius}
          cx={C}
          cy={C}
          r={orbit.radius}
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeDasharray="2 5"
          data-ring
        />
      ))}

      {ORBITS.map((orbit, i) => (
        <g key={orbit.radius} data-orbit={i}>
          {orbit.nodes.map(({ icon: Icon, angle }) => (
            <g key={angle} transform={`rotate(${angle} ${C} ${C}) translate(${C} ${C})`}>
              {/* Spoke and pulse run along +x towards the hub at the origin */}
              <line data-spoke x1={HUB_R} y1="0" x2={orbit.radius - NODE_R} y2="0" stroke="rgba(255,255,255,0.08)" />
              <circle data-pulse={orbit.radius} cx={orbit.radius - NODE_R} cy="0" r="2.2" fill="#30D5C7" opacity="0" />
              <g transform={`translate(${orbit.radius} 0) rotate(${-angle})`}>
                <g data-upright>
                  <g data-node>
                    <circle r={NODE_R} fill="#0B0B0C" stroke="rgba(255,255,255,0.16)" />
                    <Icon x={-8} y={-8} width={16} height={16} color="rgba(255,255,255,0.85)" strokeWidth={1.6} />
                  </g>
                </g>
              </g>
            </g>
          ))}
        </g>
      ))}

      {/* MyCare hub */}
      <g data-hub>
        <circle data-hub-glow cx={C} cy={C} r={HUB_R + 6} fill="none" stroke="#30D5C7" strokeOpacity="0.6" />
        <circle cx={C} cy={C} r={HUB_R + 10} fill="#30D5C7" opacity="0.12" />
        <circle cx={C} cy={C} r={HUB_R} fill="url(#po-hub)" />
        <image href="/images/small-logo.svg" x={C - 9} y={C - 14} width="18" height="28" />
      </g>
    </svg>
  )
}
