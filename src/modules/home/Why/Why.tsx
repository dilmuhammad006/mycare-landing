import { Eyebrow } from '@shared/components/Eyebrow'
import { RevealGroup } from '@shared/components/RevealGroup'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { ParticleSphere } from './ParticleSphere'
import { PlatformOrbit } from './PlatformOrbit'
import { WhyMotion } from './WhyMotion'

const card = `
  relative flex aspect-[386.67/600] w-[min(78vw,calc(62svh*0.6445))] shrink-0 flex-col overflow-hidden rounded-[10px]
  md:w-auto md:max-w-none md:shrink
`

export const Why = () => {
  const t = useTranslations('why')

  return (
    <section aria-labelledby="why-title" className="overflow-hidden bg-white py-16 md:py-24">
      <RevealGroup className="mx-auto max-w-[1200px]">
        <div className="px-4 lg:px-0">
          <div data-reveal>
            <Eyebrow className="mb-5">{t('eyebrow')}</Eyebrow>
          </div>
          <h2
            id="why-title"
            data-reveal
            className={`
              font-inter mb-10 max-w-[740px] text-[32px] leading-[1.15] font-bold tracking-[-0.04em] text-[#0F1115]
              md:mb-12 md:text-[40px]
            `}
          >
            {t('title')}
          </h2>
        </div>

        {/* Mobile: a row that WhyMotion scrolls sideways as you scroll down; md+: three equal columns */}
        <WhyMotion className="relative flex gap-4 px-4 md:grid md:grid-cols-3 md:gap-5 lg:px-0">
          <article data-reveal className={`${card} items-center bg-black px-8 pt-[72px] text-center`}>
            <h3
              data-anim="fade"
              className="font-inter mb-1 text-[18px] leading-[22px] font-semibold tracking-[-0.1px] text-white"
            >
              {t('smart.title')}
            </h3>
            <p
              data-anim="fade"
              className="font-inter max-w-[306px] text-[15px] leading-4 font-medium tracking-[-0.1px] text-[#8E8E93]"
            >
              {t('smart.description')}
            </p>
            <PlatformOrbit className="mt-auto mb-[8%] aspect-square w-full max-w-[330px]" />
          </article>

          <article
            data-reveal
            className={`${card}
              border border-[#F9F9F9] bg-linear-to-b from-white via-white to-[#30D5C7]/80 px-4 pt-5
              shadow-[inset_0_0_4px_rgba(0,0,0,0.05)]
            `}
          >
            {/* Background matches the photo's top edge, so the full-width, bottom-aligned photo blends in */}
            <div className="relative flex-1 overflow-hidden rounded-t-[4px] bg-[#2CB7AF]">
              {/* Zooms out as the card scrolls through the viewport (CSS scroll-driven; static where unsupported) */}
              <style href="why-nurse-zoom" precedence="default">
                {'@keyframes why-nurse-zoom{from{transform:scale(1.06)}to{transform:scale(1)}}'}
              </style>
              <div data-anim="rise-img" className="absolute inset-0">
                <Image
                  src="/images/nurse.webp"
                  alt={t('always.imageAlt')}
                  width={696}
                  height={996}
                  sizes="(max-width: 767px) 80vw, 355px"
                  className={`
                    absolute inset-x-0 bottom-0 h-auto w-full origin-bottom animate-[why-nurse-zoom_linear_both]
                    [mask-image:linear-gradient(to_bottom,transparent,black_12%)]
                    [animation-range:entry_0%_cover_60%]
                    [animation-timeline:view()]
                  `}
                />
              </div>
              <div className="relative flex flex-col items-center pt-7 text-center text-white">
                <p data-anim="fade" className="font-inter mb-1.5 text-[12px] font-semibold text-white/75">{t('always.eyebrow')}</p>
                <p className={`
                  font-inter text-[52px] leading-[45px] font-semibold tracking-[-1.35px] uppercase
                  md:text-[58px] md:leading-[50px] md:tracking-[-1.5px]
                `}
                >
                  {t('always.title').split('\n').map(line => (
                    // Padding keeps the tight line-height from clipping glyphs inside the mask
                    <span key={line} className="-my-[0.1em] block overflow-hidden py-[0.1em]">
                      <span data-anim="line" className="block">{line}</span>
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </article>

          <article data-reveal className={`${card} bg-black px-6 pt-10 pb-6`}>
            <span
              aria-hidden
              data-anim="corner"
              className="border-primary absolute top-[18px] right-[18px] size-[18px] border-t-2 border-r-2"
            />
            <h3 className={`
              font-inter mb-4 text-[40px] leading-none font-medium tracking-[-0.03em] text-white
              md:text-[48px]
            `}
            >
              <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                <span data-anim="line" className="block">{t('ai.title')}</span>
              </span>
            </h3>
            <p
              data-anim="fade"
              className="font-inter max-w-[300px] text-[15px] leading-[1.35] text-[#9A9A9A] md:text-[16px]"
            >
              {t('ai.description')}
            </p>
            <div className="mx-auto mt-auto mb-[24%] w-[62%]">
              <ParticleSphere className="block aspect-square w-full" />
            </div>
          </article>
        </WhyMotion>
      </RevealGroup>
    </section>
  )
}
