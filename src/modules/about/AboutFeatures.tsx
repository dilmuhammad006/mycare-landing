import { Eyebrow } from '@shared/components/Eyebrow'
import { RevealGroup } from '@shared/components/RevealGroup'
import { satoshi } from '@shared/fonts'
import { useLocale, useTranslations } from 'next-intl'
import { cn } from 'src/utils/cn'
import { AboutFeaturesWheel } from './AboutFeaturesWheel'

export interface Feature {
  value: string
  title: string
  description: string
}

// Intro statement, then a pinned stage: brand slogan on the left, a dial on the right that turns through
// every service as you scroll and comes to rest on "all in one app"
export const AboutFeatures = () => {
  const t = useTranslations('aboutPage.features')
  const slogan = t.raw('slogan') as string[]
  // Satoshi has no Cyrillic glyphs
  const displayFont = useLocale() === 'ru' ? 'font-manrope font-semibold' : satoshi.className

  return (
    <section aria-labelledby="features-title" className="font-inter overflow-x-clip pt-12 md:pt-16">
      <RevealGroup className="mx-auto max-w-[1200px] px-4 md:pl-7">
        <div data-reveal>
          <Eyebrow className="mb-6 md:mb-8">{t('eyebrow')}</Eyebrow>
        </div>
        <h2
          id="features-title"
          data-reveal
          className={`
            max-w-[1010px] text-[30px] leading-[1.15] font-bold tracking-[-0.04em] text-[#0F1115]
            md:pl-10 md:text-[40px] md:leading-[1.15]
          `}
        >
          {t('title')}
        </h2>
      </RevealGroup>

      <AboutFeaturesWheel
        items={t.raw('items') as Feature[]}
        valueClassName={displayFont}
        slogan={(
          <p className={cn(displayFont, 'text-[34px] leading-[1.05] tracking-[-0.03em] uppercase md:text-[48px]')}>
            <span className="block w-min text-[#0B7A6B]">{slogan[0]}</span>
            <span className="mt-6 block w-min pl-10 text-[#4A4A4A] md:mt-12 md:pl-[72px]">{slogan[1]}</span>
          </p>
        )}
      />
    </section>
  )
}
