import { RevealGroup } from '@shared/components/RevealGroup'
import { useTranslations } from 'next-intl'
import Image from 'next/image'

// Centred brand quote signed by the MyCare team, closed off by a hairline with a "+" at its middle
export const AboutQuote = () => {
  const t = useTranslations('aboutPage.quote')

  return (
    <section className="font-inter mx-auto max-w-[1200px] px-4 md:pl-7">
      <RevealGroup as="figure" className="mx-auto flex max-w-[440px] flex-col items-center pb-16 text-center md:pb-24">
        <svg data-reveal aria-hidden viewBox="0 0 24 18" className="text-primary mb-4 h-[18px] w-6">
          <path
            fill="currentColor"
            d="M0 18V10.6C0 4.9 2.4 1.4 7.3 0l1.2 2.4C5.8 3.5 4.6 5.4 4.5 8.2H9V18H0Zm15 0V10.6C15 4.9 17.4 1.4 22.3 0l1.2 2.4c-2.7 1.1-3.9 3-4 5.8H24V18h-9Z"
          />
        </svg>
        <blockquote
          data-reveal
          className="mb-8 text-[24px] leading-[1.25] font-bold tracking-[-0.05em] text-[#0F1115] md:text-[28px]"
        >
          <p>{t('text')}</p>
        </blockquote>
        <figcaption data-reveal className="flex items-center gap-3 text-left">
          <span className={`
            flex size-[42px] shrink-0 items-center justify-center rounded-full border border-[#EEF0F3] bg-white
          `}
          >
            <Image src="/images/small-logo-primary.svg" alt="" width={13} height={20} />
          </span>
          <span>
            <span className="block text-[15px] leading-5 font-medium tracking-[-0.03em] text-[#0F1115]">
              {t('author')}
            </span>
            <span className="block text-[12px] leading-4 tracking-[-0.01em] text-[#50576B]">{t('role')}</span>
          </span>
        </figcaption>
      </RevealGroup>

      {/* 1px hairline with a 9px "+" crossing its middle, per the design */}
      <div aria-hidden className="relative h-px bg-[#EAEAEA]/65">
        <span className="absolute top-1/2 left-1/2 h-px w-[9px] -translate-1/2 bg-[#1E1E1E]" />
        <span className="absolute top-1/2 left-1/2 h-[9px] w-px -translate-1/2 bg-[#1E1E1E]" />
      </div>
    </section>
  )
}
