import type { CSSProperties } from 'react'
import { Eyebrow } from '@shared/components/Eyebrow'
import { useTranslations } from 'next-intl'
import { ServicesMotion } from './ServicesMotion'

const STEP_KEYS = ['step1', 'step2', 'step3', 'step4', 'step5'] as const

export const Services = () => {
  const t = useTranslations('services')

  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-24 bg-white px-4 py-16 md:py-24">
      <ServicesMotion className="mx-auto grid max-w-[1024px] gap-12 lg:grid-cols-[46%_1fr] lg:gap-0">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Eyebrow className="mb-5">{t('eyebrow')}</Eyebrow>

          <h2
            id="services-title"
            data-anim="heading"
            className={`
              font-inter mb-6 max-w-[420px] text-[32px] leading-[1.15] font-bold tracking-[-0.04em] text-[#0F1115]
              md:text-[40px]
            `}
          >
            {t('title')}
          </h2>

          <p
            data-anim="lead"
            className="font-inter max-w-[380px] text-[16px] leading-6 tracking-[-0.01em] text-[#50576B]"
          >
            {t('description')}
          </p>
        </div>

        <ol data-anim="steps" className="relative">
          {/* Track between the first and last circle centres; --p (0–1) is the scroll progress */}
          <div
            aria-hidden
            data-anim="track"
            style={{ '--p': 1 } as CSSProperties}
            className="absolute top-[18px] bottom-[18px] left-[17px] w-[3px] rounded-full bg-[#E5E7EB]"
          >
            <div className="bg-primary size-full origin-top scale-y-(--p) rounded-full" />
            <div
              className={`
                bg-primary absolute top-[calc(var(--p)*100%)] left-1/2 size-2.5 -translate-1/2 rounded-full
                shadow-[0_0_0_4px_rgba(48,213,199,0.2),0_0_16px_rgba(48,213,199,0.8)]
              `}
            />
          </div>

          {STEP_KEYS.map((key, index) => (
            <li
              key={key}
              data-step
              data-active="true"
              className="group relative grid grid-cols-[36px_1fr] gap-x-6 pb-16 last:pb-0 md:gap-x-8 md:pb-[70px]"
            >
              <span
                data-step-circle
                className={`
                  group-data-[active=true]:border-primary group-data-[active=true]:text-[#0F1115]
                  relative z-10 flex size-9 items-center justify-center rounded-full border border-[#E5E7EB] bg-white
                  text-[13px] font-medium text-[#9CA3AF] transition-colors duration-500
                `}
              >
                <span
                  data-step-ring
                  aria-hidden
                  className="border-primary absolute inset-0 rounded-full border opacity-0"
                />
                {String(index + 1).padStart(2, '0')}
              </span>

              <div data-step-body className="relative max-w-[480px] pt-8">
                <span
                  data-step-corner
                  aria-hidden
                  className="border-primary absolute top-8 right-0 size-2 border-t-2 border-r-2"
                />
                <h3 className={`
                  font-inter mb-2 pr-9 text-[20px] leading-8 font-bold tracking-[-0.04em] text-[#0F1115]
                  md:text-[24px]
                `}
                >
                  {t(`steps.${key}.title`)}
                </h3>
                <p className="font-inter text-[16px] leading-6 tracking-[-0.03em] text-[#50576B]">
                  {t(`steps.${key}.description`)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </ServicesMotion>
    </section>
  )
}
