'use client'

import type { ReactNode } from 'react'
import type { Feature } from './AboutFeatures'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLayoutEffect, useRef, useState } from 'react'
import { cn } from 'src/utils/cn'

gsap.registerPlugin(ScrollTrigger)

// Dial geometry, in SVG units (viewBox 540×540)
const C = 270
const R = 250
const STEP = 30
// Dot colour by distance (in steps) from the active slot on the dial's left edge
const SHADES = ['#0F1115', '#6B6B6B', '#B5B5B5', '#E6E6E6']

// One dot every STEP degrees around the whole dial. Feature k starts at 180° - k·STEP, so turning the
// dial by k·STEP brings it to the active slot at 180° (9 o'clock).
const DOT_ANGLES = Array.from({ length: 360 / STEP }, (_, i) => 180 - i * STEP)

const dotStyle = (angle: number, rotation: number) => {
  const offset = ((((angle + rotation - 180) % 360) + 540) % 360) - 180
  const distance = Math.min(Math.abs(offset) / STEP, SHADES.length - 1)
  const lower = Math.floor(distance)
  const fill = lower >= SHADES.length - 1
    ? SHADES[SHADES.length - 1]
    : gsap.utils.interpolate(SHADES[lower], SHADES[lower + 1], distance - lower)
  return { fill, r: distance < 1 ? 8 - distance : 7 }
}

interface Props {
  items: Feature[]
  slogan: ReactNode
  valueClassName?: string
}

// Pins the stage while scrolling turns the dial one service per step; the info beside the active dot
// follows. Server-rendered (and left, with reduced motion) at the final step.
export const AboutFeaturesWheel = ({ items, slogan, valueClassName }: Props) => {
  const last = items.length - 1
  const total = last * STEP
  const stageRef = useRef<HTMLDivElement>(null)
  const dialRef = useRef<SVGGElement>(null)
  const [active, setActive] = useState(last)

  useLayoutEffect(() => {
    const stage = stageRef.current
    const dial = dialRef.current
    if (!stage || !dial || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    const dots = Array.from(dial.querySelectorAll<SVGCircleElement>('[data-dot]'))
    const state = { rotation: 0 }

    const paint = () => {
      dial.setAttribute('transform', `rotate(${state.rotation} ${C} ${C})`)
      dots.forEach((dot, i) => {
        const { fill, r } = dotStyle(DOT_ANGLES[i], state.rotation)
        dot.setAttribute('fill', fill)
        dot.setAttribute('r', String(r))
      })
      setActive(Math.round(state.rotation / STEP))
    }

    const ctx = gsap.context(() => {
      // Stepped rather than snapped: each service holds for a stretch of scroll, then the dial eases
      // one notch on, so wherever the scroll stops a dot is sitting in the active slot
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'center center',
          end: () => `+=${window.innerHeight * 0.6 * last}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      })
      for (let step = 1; step <= last; step++) {
        tl.to(state, { rotation: step * STEP, duration: 1, ease: 'power2.inOut', onUpdate: paint }, '+=0.6')
      }
      tl.to({}, { duration: 0.6 })
      paint()
    }, stage)

    return () => ctx.revert()
  }, [last, total])

  return (
    <div
      ref={stageRef}
      className={`
        mx-auto flex max-w-[1200px] flex-col gap-4 px-4 pt-6 pb-8
        [--gap:20px]
        [--shift:80px]
        [--w:440px]
        md:pl-7
        lg:relative lg:h-[640px] lg:flex-row lg:items-center lg:py-0 lg:[--gap:40px]
        lg:[--shift:clamp(0px,calc((100vw-1200px)/2),120px)] lg:[--w:540px]
      `}
    >
      {/* Mobile design drops the slogan and keeps just the dial */}
      <div className="relative z-10 hidden lg:block">{slogan}</div>

      <div className="relative h-[420px] lg:absolute lg:inset-y-0 lg:right-0 lg:left-7 lg:h-auto">
        <svg
          aria-hidden
          viewBox="0 0 540 540"
          className={`
            absolute top-1/2 right-[calc(-1*(var(--shift)+var(--w)/2))] size-(--w) -translate-y-1/2 overflow-visible
          `}
        >
          <circle cx={C} cy={C} r={R} fill="none" stroke="#E6E6E6" strokeWidth="1" />
          <g ref={dialRef} transform={`rotate(${total} ${C} ${C})`}>
            <circle cx={C} cy={C} r={R - 22} fill="none" stroke="#D9D9D9" strokeWidth="1" strokeDasharray="6 6" />
            {DOT_ANGLES.map((angle) => {
              const rad = (angle * Math.PI) / 180
              const { fill, r } = dotStyle(angle, total)
              return (
                <circle
                  key={angle}
                  data-dot
                  cx={C + R * Math.cos(rad)}
                  cy={C + R * Math.sin(rad)}
                  r={r}
                  fill={fill}
                />
              )
            })}
          </g>
        </svg>

        {/* Title row sits level with the active dot; the big value hangs above it, the description below */}
        <ul className={`
          absolute top-1/2 right-[calc(var(--w)*0.463+var(--gap)-var(--shift))] -translate-y-1/2 text-right
        `}
        >
          {items.map((item, i) => (
            <li
              key={item.title}
              aria-hidden={i !== active}
              className={cn(
                'absolute top-0 right-0 -translate-y-1/2 transition-all ease-out',
                // The outgoing item clears out before the incoming one arrives, so they never overlap
                i === active
                  ? 'opacity-100 delay-200 duration-500'
                  : 'pointer-events-none translate-y-[calc(-50%+12px)] opacity-0 duration-200',
              )}
            >
              <p
                className={cn(
                  valueClassName,
                  `
                    absolute right-0 bottom-full mb-1 text-[34px] leading-none tracking-[-0.04em] whitespace-nowrap
                    text-[#0F1115]
                    lg:mb-2 lg:text-[48px]
                  `,
                )}
              >
                {item.value}
              </p>
              <h3 className={`
                text-[17px] leading-tight font-medium tracking-[-0.04em] whitespace-nowrap text-[#0F1115]
                lg:text-[20px]
              `}
              >
                {item.title}
              </h3>
              <p className={`
                absolute top-full right-0 mt-2 w-[170px] text-[13px] leading-[1.45] tracking-[-0.02em] text-[#7A7A7A]
                lg:w-[200px] lg:text-[14px]
              `}
              >
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
