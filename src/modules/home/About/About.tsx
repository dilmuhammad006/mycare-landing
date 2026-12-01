import { Eyebrow } from '@shared/components/Eyebrow'
import { geist } from '@shared/fonts'
import { useTranslations } from 'next-intl'
import { cn } from 'src/utils/cn'
import { AboutMotion } from './AboutMotion'

export const About = () => {
  const t = useTranslations('about')

  return (
    <section id="about" aria-labelledby="about-title" className="flex min-h-svh items-center bg-white px-4 py-24">
      <AboutMotion className="mx-auto grid w-full max-w-[1200px] gap-6 lg:grid-cols-[148px_1fr] lg:gap-0">
        <div>
          <Eyebrow>
            <span id="about-title">{t('eyebrow')}</span>
          </Eyebrow>
        </div>

        {/* Final (read) colour server-side; AboutMotion greys it out and darkens it with scroll */}
        <p
          data-anim="statement"
          className={cn(
            geist.className,
            `
              max-w-[980px] pt-0 text-[clamp(28px,3.89vw,56px)] leading-[1.1] font-semibold tracking-[-0.06em]
              text-[#0F1115]
              lg:pt-6
            `,
          )}
        >
          {t('statement')}
        </p>
      </AboutMotion>
    </section>
  )
}
