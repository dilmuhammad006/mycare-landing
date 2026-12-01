'use client'

import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { cn } from 'src/utils/cn'

// Cover per service, in the same order as `aboutPage.services`. One shared photo for now; give a
// service its own screen by swapping its entry.
const COVERS = Array.from({ length: 7 }, () => '/about_phone.webp')
const UNIQUE_COVERS = Array.from(new Set(COVERS))
const INTERVAL = 3500

// Service list with the matching app screen beside it. Cycles on its own until the visitor
// hovers or picks a service.
export const AboutServices = () => {
  const t = useTranslations('aboutPage')
  const services = t.raw('services') as string[]
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    const id = window.setInterval(() => setActive(i => (i + 1) % services.length), INTERVAL)
    return () => window.clearInterval(id)
  }, [paused, services.length])

  return (
    <section
      aria-label={t('servicesTitle')}
      className={`
        mx-auto grid max-w-[1200px] gap-6 px-4 pb-16
        md:gap-8 md:pb-20 md:pl-7
        lg:grid-cols-[372px_minmax(0,1fr)] lg:gap-0 lg:pb-32
      `}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="flex flex-col justify-between gap-6 md:gap-10">
        <ul className="flex flex-col gap-3 md:gap-4 lg:pt-6">
          {services.map((service, i) => (
            <li key={service}>
              <button
                type="button"
                aria-pressed={i === active}
                onClick={() => {
                  setActive(i)
                  setPaused(true)
                }}
                className={cn(
                  `
                    font-inter text-left text-[16px] leading-[1.2] tracking-[-0.05em] transition-colors duration-300
                    md:text-[18px]
                  `,
                  i === active ? 'text-primary' : 'hover:text-primary text-[#262A2D]',
                )}
              >
                {service}
              </button>
            </li>
          ))}
        </ul>

        <p className="flex max-w-[320px] gap-2.5">
          <span aria-hidden className="bg-primary mt-[3px] size-2.5 shrink-0" />
          <span className="font-inter text-[12px] leading-[1.4] tracking-[-0.01em] text-[#616161] uppercase">
            {t('note')}
          </span>
        </p>
      </div>

      {/* Card colour matches the photo's own background, so the photo has no visible edge */}
      <div className="relative aspect-[792/644] overflow-hidden rounded-xl bg-[#F7F7F7]">
        {UNIQUE_COVERS.map(src => (
          <Image
            key={src}
            src={src}
            alt={src === COVERS[active] ? t('imageAlt') : ''}
            fill
            sizes="(min-width: 1024px) 600px, 100vw"
            className={cn(
              'object-contain object-bottom transition-opacity duration-700',
              src === COVERS[active] ? 'opacity-100' : 'opacity-0',
            )}
          />
        ))}
      </div>
    </section>
  )
}
