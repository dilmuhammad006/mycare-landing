import { geist } from '@shared/fonts'
import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'
import { APP_STORE_URL, GOOGLE_PLAY_URL } from 'src/constants/app'
import { cn } from 'src/utils/cn'
import { CTAMotion } from './CTAMotion'

// Each line rises out of its own mask; the bottom padding keeps Anton's tall glyphs unclipped
const Lines = ({ text }: { text: string }) => text.split('\n').map(line => (
  <span key={line} className="-mb-[0.2em] block overflow-hidden pb-[0.2em]">
    <span data-anim="line" className="block">{line}</span>
  </span>
))

const label = 'text-[10px] leading-4 font-medium text-[#8F8F8F] uppercase'
const value = 'text-[14px] leading-5 font-semibold tracking-[-0.42px]'

export const CTA = () => {
  const t = useTranslations('cta')
  // Cyrillic falls back to Oswald, which sets wider than Anton: scale it down so the lines stay clear of the hand
  const isRu = useLocale() === 'ru'

  return (
    <CTAMotion className={`${geist.className} relative isolate overflow-hidden bg-[#0A0A0A]`}>
      {/* Cover keeps its own proportions and stays centred; the photo's dark edges blend into the background */}
      <div aria-hidden className="absolute inset-0 -z-10 flex items-start justify-center lg:items-center">
        {/* Edges fade out on all sides so the photo never shows a box against the background. On phones the top
            fades over a longer stretch: the beam is brightest at the photo's top edge, which would otherwise show as a cut */}
        <div
          className={`
            relative w-[150vw] max-w-[1200px] shrink-0
            [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent),linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]
            [mask-composite:intersect]
            lg:w-[1440px] lg:max-w-none
            lg:[mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent),linear-gradient(to_bottom,transparent,black_12%,black_85%,transparent)]
          `}
        >
          <Image
            data-anim="cover"
            src="/footer.webp"
            alt=""
            width={1440}
            height={726}
            sizes="(min-width: 1024px) 1440px, 150vw"
            className="h-auto w-full max-w-none"
          />
          {/* Extra glow over the photo's light beam, kept to a plain gradient that reaches zero at every edge (a blur
              filter here gets clipped by the parent mask and shows a hard top line); it flickers on, then breathes */}
          <div
            data-anim="beam"
            className={`
              absolute top-[8%] left-[34%] h-[64%] w-[26%]
              bg-[radial-gradient(closest-side,rgba(205,235,240,0.16),rgba(205,235,240,0.05)_55%,transparent)]
            `}
          />
        </div>
      </div>
      {/* Figma "Gradient:mask": fades the photo into the page black at the top and bottom (desktop only; on
          phones the photo's own mask is enough) */}
      <div
        aria-hidden
        className={`
          absolute inset-0 -z-10 hidden bg-[linear-gradient(to_bottom,#0A0A0A,transparent_22%,transparent_70%,#0A0A0A)]
          lg:block
        `}
      />

      {/* Phones and tablets: heading split either side of the hand, then site and store links */}
      <div className="px-4 pb-2 lg:hidden">
        <h2
          className={`
            font-anton flex min-h-[min(75vw,605px)] items-center justify-between leading-none text-[#CACACA] uppercase
            ${isRu ? 'text-[clamp(25px,7.5vw,53px)]' : 'text-[clamp(30px,9vw,64px)]'}
          `}
        >
          <span className="block">
            <Lines text={t('mobileLead')} />
          </span>
          <span className="block text-right">
            <Lines text={t('mobileTitle')} />
          </span>
        </h2>

        <div data-anim="copy" className="flex items-center justify-between gap-4 py-4">
          <p className="flex items-center gap-2.5">
            <span className={label}>{`(${t('siteLabel')})`}</span>
            <a href="/" className={`${value} text-primary`}>mycare.uz</a>
          </p>
          <p className="flex items-center gap-2.5 text-white">
            <span className={label}>{`(${t('appLabel')})`}</span>
            <span className={value}>
              <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">App Store</a>
              {' · '}
              <a href={GOOGLE_PLAY_URL} target="_blank" rel="noopener noreferrer">Google Play</a>
            </span>
          </p>
        </div>
      </div>

      {/* Desktop */}
      <div className={`
        mx-auto hidden min-h-[752px] max-w-[1200px] items-start justify-between px-4 pt-20
        lg:flex
        xl:px-0
      `}
      >
        <h2
          id="cta-title"
          className={cn('font-anton leading-none text-[#CACACA] uppercase', isRu ? 'text-[116px]' : 'text-[140px]')}
        >
          <Lines text={t('title')} />
        </h2>

        <div className="mt-[116px] w-full max-w-[400px]">
          <p
            data-anim="copy"
            className="mb-6 text-[24px] leading-[1.05] font-medium tracking-[-0.05em] text-[#8F8F8F]"
          >
            <span className="mb-3 block">{t('question')}</span>
            {t('description')}
          </p>
          <a
            data-anim="copy"
            href="/app"
            className={`
              group border-primary text-primary relative flex h-16 items-center justify-center overflow-hidden
              rounded-full border bg-[#011917] px-5 py-4 text-[24px] leading-6 font-semibold tracking-[-0.04em]
              uppercase transition duration-300
              hover:bg-primary hover:text-[#0A0A0A]
            `}
          >
            {t('button')}
          </a>
        </div>
      </div>
    </CTAMotion>
  )
}

CTA.displayName = 'CTA'
