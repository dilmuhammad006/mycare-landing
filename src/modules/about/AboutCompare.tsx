import type { CSSProperties } from 'react'
import { Eyebrow } from '@shared/components/Eyebrow'
import { RevealGroup } from '@shared/components/RevealGroup'
import { X } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { cn } from 'src/utils/cn'

// Left offsets of the MyCare chips on lg, from the design (each row is 64px lower)
const CHIP_X = [47, 185, 22, 176, 31, 105]

// "Old way vs MyCare": a checklist of pain points beside the same steps as MyCare does them, shown as
// zig-zagging chips next to the app on a phone
export const AboutCompare = () => {
  const t = useTranslations('aboutPage.compare')
  const oldItems = t.raw('old.items') as string[]
  const myCareItems = t.raw('mycare.items') as string[]

  return (
    <section aria-labelledby="compare-title" className="font-inter mx-auto max-w-[1200px] px-4 py-16 md:py-24">
      <RevealGroup className="mb-10 flex flex-col items-center text-center md:mb-14">
        <div data-reveal>
          <Eyebrow className="mb-5">{t('eyebrow')}</Eyebrow>
        </div>
        <h2
          id="compare-title"
          data-reveal
          className="mb-4 text-[30px] leading-[1.15] font-bold tracking-[-0.04em] text-[#0F1115] md:text-[40px]"
        >
          {t('title')}
        </h2>
        <p
          data-reveal
          className="max-w-[560px] text-[15px] leading-[1.45] tracking-[-0.02em] text-[#50576B] md:text-[16px]"
        >
          {t('description')}
        </p>
      </RevealGroup>

      <RevealGroup
        stagger={0.12}
        className={`
          grid gap-3 rounded-[32px] border border-[#EEEEEE] p-3
          lg:grid-cols-[450px_minmax(0,1fr)] lg:gap-6 lg:rounded-[48px] lg:p-6
        `}
      >
        <div
          data-reveal
          className={`
            flex flex-col gap-5 rounded-[32px] border border-[#EEF0F3] bg-[#F9FAFB] p-4
            shadow-[0_8px_24px_rgba(0,0,0,0.06)]
            lg:min-h-[461px]
          `}
        >
          <div>
            <p className="mb-1 text-[10px] leading-4 font-medium tracking-[0.04em] text-[#9CA3AF] uppercase">
              {t('old.label')}
            </p>
            <h3 className="text-[24px] leading-7 font-semibold tracking-[-0.4px] text-[#1F2937]">
              {t('old.title')}
            </h3>
          </div>
          <ul className="pb-4">
            {oldItems.map(item => (
              <li
                key={item}
                className={`
                  flex items-start gap-3 border-b border-[#ECEEF2] py-3 text-[14px] leading-5 tracking-[-0.42px]
                  text-[#4B5563]
                  first:pt-0
                  last:border-b-0
                  lg:mr-6
                `}
              >
                <span aria-hidden className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#FFE4DF]">
                  <X strokeWidth={2.25} className="size-3.5 text-[#F04438]" />
                </span>
                <span className="max-w-[334px] pt-0.5">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile: chips wrap as a compact cloud with the phone peeking up beneath them. lg: chips sit at the design's
            exact spots and the card takes the left card's height, cropping the phone (and the last chip) at its bottom */}
        <div
          data-reveal
          className="relative overflow-hidden rounded-[32px] border border-[#EEEEEE] bg-white px-4 pt-6 lg:p-0"
        >
          <h3
            className={`
              text-primary mb-4 text-[28px] leading-tight font-bold tracking-[-0.04em]
              lg:absolute lg:top-[34px] lg:left-10 lg:m-0 lg:text-[32px]
            `}
          >
            {t('mycare.title')}
          </h3>
          <ul className="flex flex-wrap gap-2 lg:block">
            {myCareItems.map((item, i) => (
              <li
                key={item}
                style={{ '--x': `${CHIP_X[i]}px`, '--y': `${100 + i * 64}px` } as CSSProperties}
                className={cn(
                  `
                    rounded-full border border-[#EEEEEE] bg-white px-3.5 py-2 text-[13px] leading-[18px] font-medium
                    tracking-[-0.24px] text-[#828282]
                    lg:absolute lg:top-(--y) lg:left-(--x) lg:z-10 lg:w-max lg:px-4 lg:py-2.5 lg:text-[16px]
                    lg:whitespace-pre-line
                  `,
                )}
              >
                {item}
              </li>
            ))}
          </ul>
          {/* Mobile crops the phone to its top part; on lg the wrapper steps aside and the phone pins to the corner */}
          <div className="mt-6 h-[230px] overflow-hidden lg:static lg:m-0 lg:h-auto lg:overflow-visible">
            <Image
              src="/phone_logo.webp"
              alt={t('mycare.imageAlt')}
              width={1385}
              height={1844}
              sizes="(min-width: 1024px) 340px, 260px"
              className="mx-auto w-[66%] max-w-[260px] lg:absolute lg:right-5 lg:bottom-0 lg:w-[340px] lg:max-w-none"
            />
          </div>
        </div>
      </RevealGroup>
    </section>
  )
}
