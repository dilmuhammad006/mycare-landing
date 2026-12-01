import type { LucideIcon } from 'lucide-react'
import { RevealGroup } from '@shared/components/RevealGroup'
import { satoshi } from '@shared/fonts'
import { ArrowUpRight, Baby, FlaskConical, HandHeart, Hospital, Pill, Stethoscope, Syringe } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { cn } from 'src/utils/cn'

const SERVICES: Array<{ key: string, icon: LucideIcon }> = [
  { key: 'nurse', icon: Syringe },
  { key: 'doctor', icon: Stethoscope },
  { key: 'clinic', icon: Hospital },
  { key: 'nanny', icon: Baby },
  { key: 'massage', icon: HandHeart },
  { key: 'laboratory', icon: FlaskConical },
  { key: 'pharmacy', icon: Pill },
]

// Editorial index of services: each row sweeps teal on hover and opens the app (smart store link)
export const ServiceList = () => {
  const t = useTranslations('serviceList')
  // Satoshi has no Cyrillic glyphs
  const titleFont = useLocale() === 'ru' ? 'font-manrope font-semibold' : satoshi.className
  const heading = t('title')

  return (
    <section
      data-header-dark
      aria-labelledby="service-list-title"
      className="bg-[#0A0A0A] pt-20 pb-10 md:pt-28 md:pb-16"
    >
      <RevealGroup distance={160} stagger={0.04} className="mb-14 flex justify-center px-4 md:mb-20">
        <h2
          id="service-list-title"
          aria-label={heading}
          className={`
            font-anton relative flex overflow-hidden text-[clamp(56px,9.5vw,150px)] leading-[0.95] text-[#D4D4D4]
            uppercase
          `}
        >
          {heading.split('').map((char, index) => (
            // eslint-disable-next-line react/no-array-index-key -- letters repeat, position is the identity
            <span key={index} data-reveal aria-hidden className="inline-block whitespace-pre">
              {char}
            </span>
          ))}
          <span
            data-reveal
            aria-hidden
            className="text-primary font-inter ml-2 self-start pt-[0.4em] text-[14px] md:text-[18px]"
          >
            (
            {String(SERVICES.length).padStart(2, '0')}
            )
          </span>
        </h2>
      </RevealGroup>

      <RevealGroup as="ul" stagger={0.08} className="border-b border-white/10">
        {SERVICES.map(({ key, icon: Icon }, index) => (
          <li key={key} data-reveal className="border-t border-white/10">
            <a
              href="/app"
              className={`
                group relative grid grid-cols-[44px_1fr_40px] items-center gap-x-4 gap-y-2 overflow-hidden px-5 py-6
                md:grid-cols-[96px_48px_minmax(0,1fr)_minmax(0,1.15fr)_48px] md:gap-x-8 md:px-10 md:py-8
                lg:px-14
              `}
            >
              {/* Teal sweep behind the row on hover / keyboard focus */}
              <span
                aria-hidden
                className={`
                  bg-primary absolute inset-0 origin-left scale-x-0 transition-transform duration-500
                  ease-[cubic-bezier(0.22,1,0.36,1)]
                  group-hover:scale-x-100
                  group-focus-visible:scale-x-100
                `}
              />

              <span className={cn(satoshi.className, `
                relative text-[18px] text-[#5E5E5E] transition-colors duration-300
                group-hover:text-[#0A0A0A]/60
                md:text-[26px]
              `)}
              >
                {String(index + 1).padStart(2, '0')}
                <span className="text-primary transition-colors duration-300 group-hover:text-[#0A0A0A]">.</span>
              </span>

              <span className={`
                relative hidden size-12 items-center justify-center rounded-full border border-white/15 text-white/70
                transition-colors duration-300
                group-hover:border-[#0A0A0A]/20 group-hover:text-[#0A0A0A]
                md:flex
              `}
              >
                <Icon size={20} strokeWidth={1.6} />
              </span>

              <p className={`
                relative col-span-2 col-start-2 row-start-2 max-w-[360px] text-[14px] leading-[1.45] text-[#8E8E93]
                transition-colors duration-300
                group-hover:text-[#0A0A0A]/70
                md:col-span-1 md:col-start-3 md:row-start-1 md:text-[15px]
              `}
              >
                {t(`items.${key}.description`)}
              </p>

              <h3 className={cn(titleFont, `
                relative text-[20px] leading-tight tracking-[-0.03em] text-[#D9D9D9] transition-colors duration-300
                group-hover:text-[#0A0A0A]
                md:text-[30px]
              `)}
              >
                {t(`items.${key}.title`)}
                <span className="sr-only">
                  {' — '}
                  {t('order')}
                </span>
              </h3>

              <span className={`
                relative flex size-10 items-center justify-center justify-self-end rounded-full border border-white/15
                text-white/80 transition duration-300
                group-hover:rotate-45 group-hover:border-[#0A0A0A] group-hover:bg-[#0A0A0A] group-hover:text-white
                md:size-12
              `}
              >
                <ArrowUpRight size={20} strokeWidth={1.8} />
              </span>
            </a>
          </li>
        ))}
      </RevealGroup>
    </section>
  )
}
