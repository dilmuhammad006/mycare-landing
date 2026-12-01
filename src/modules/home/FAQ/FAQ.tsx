import { Eyebrow } from '@shared/components/Eyebrow'
import { RevealGroup } from '@shared/components/RevealGroup'
import { ArrowUpRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { PHONE_NUMBER } from 'src/constants/app'
import { FaqAccordion } from './FaqAccordion'

export const FAQ = () => {
  const t = useTranslations('faq')
  const items = t.raw('questions') as Array<{ question: string, answer: string }>
  const contactHref = PHONE_NUMBER ? `tel:${PHONE_NUMBER.replace(/[^+\d]/g, '')}` : '/app'

  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24 bg-white px-4 py-16 md:py-24">
      {/* Mobile order: intro, questions, support card. Desktop: intro + support stacked on the left, questions on the right */}
      <div className={`
        mx-auto grid max-w-[1200px] gap-10
        lg:grid-cols-[minmax(0,1fr)_606px] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-10
      `}
      >
        <RevealGroup>
          <div data-reveal>
            <Eyebrow className="mb-5">{t('eyebrow')}</Eyebrow>
          </div>
          <h2
            id="faq-title"
            data-reveal
            className={`
              font-inter mb-5 text-[34px] leading-[1.1] font-bold tracking-[-0.05em] whitespace-pre-line text-[#0F1115]
              md:text-[48px]
            `}
          >
            {t('title')}
          </h2>
          <p
            data-reveal
            className={`
              font-inter max-w-[400px] text-[16px] leading-[1.45] tracking-[-0.48px] text-[#50576B]
              md:text-[18px]
            `}
          >
            {t('description')}
          </p>

        </RevealGroup>

        <RevealGroup stagger={0.06} className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <FaqAccordion items={items} />
        </RevealGroup>

        <RevealGroup className="lg:col-start-1 lg:row-start-2 lg:self-end">
          {/* Support card: bottom of the left column on desktop, after the questions on mobile */}
          <div
            data-reveal
            className="flex max-w-[450px] flex-col gap-5 rounded-[28px] bg-[#F9FAFB] p-7"
          >
            <div>
              <p className="font-inter mb-1 text-[20px] leading-7 font-bold tracking-[-0.6px] text-[#0F1115]">
                {t('support.title')}
              </p>
              <p className="font-inter text-[14px] leading-5 tracking-[-0.42px] text-[#50576B]">
                {t('support.description')}
              </p>
            </div>
            <a
              href={contactHref}
              className={`
                group font-inter flex h-11 w-fit items-center gap-3 rounded-full bg-white py-1 pr-1 pl-5 text-[14px]
                font-medium text-[#0F1115] shadow-[0_2px_10px_rgba(15,17,21,0.06)]
              `}
            >
              {t('support.cta')}
              <span className={`
                group-hover:bg-primary group-hover:rotate-45 group-hover:text-white
                flex size-9 items-center justify-center rounded-full bg-[#F3F5F6] transition duration-300
              `}
              >
                <ArrowUpRight size={14} />
              </span>
            </a>
          </div>
        </RevealGroup>
      </div>
    </section>
  )
}
