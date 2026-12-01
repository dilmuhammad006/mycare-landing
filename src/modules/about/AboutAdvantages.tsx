import { Eyebrow } from '@shared/components/Eyebrow'
import { RevealGroup } from '@shared/components/RevealGroup'
import { useTranslations } from 'next-intl'

interface Advantage {
  title: string
  description: string
  result: string
}

// "Why MyCare?" comparison table. A real table on md+; on mobile each row collapses into a stacked
// card (title, description, result tag) and the column header row is hidden.
export const AboutAdvantages = () => {
  const t = useTranslations('aboutPage.advantages')
  const items = t.raw('items') as Advantage[]

  return (
    <section aria-labelledby="advantages-title" className="mx-auto max-w-[1200px] px-4 pb-16 md:pb-24 md:pl-7">
      <RevealGroup>
        <div data-reveal>
          <Eyebrow className="mb-5">{t('eyebrow')}</Eyebrow>
        </div>
        <h2
          id="advantages-title"
          data-reveal
          className={`
            font-inter mb-8 text-[32px] leading-[1.15] font-bold tracking-[-0.04em] text-[#0F1115]
            md:mb-14 md:text-[40px]
          `}
        >
          {t('title')}
        </h2>
      </RevealGroup>

      <RevealGroup as="table" stagger={0.08} className="font-inter w-full border-collapse text-left max-md:block">
        <thead className="max-md:sr-only">
          <tr className="border-b border-[#E5E7EB] text-[14px] leading-5 font-medium tracking-[-0.42px] text-[#697289]">
            <th scope="col" className="w-[32%] pb-7 font-medium">{t('columns.advantage')}</th>
            <th scope="col" className="pb-7 font-medium">{t('columns.description')}</th>
            <th scope="col" className="pb-7 text-right font-medium">{t('columns.result')}</th>
          </tr>
        </thead>
        <tbody className="max-md:block">
          {items.map(item => (
            <tr
              key={item.title}
              data-reveal
              className={`
                border-b border-[#E5E7EB] align-top
                last:border-b-0
                max-md:flex max-md:flex-col max-md:gap-2 max-md:py-6 max-md:first:pt-0
              `}
            >
              <th
                scope="row"
                className={`
                  pr-6 text-[18px] leading-[1.35] font-bold tracking-[-0.6px] text-[#0F1115]
                  md:py-9 md:text-[20px] md:leading-7
                `}
              >
                {item.title}
              </th>
              <td className={`
                text-[15px] leading-[1.5] tracking-[-0.48px] text-[#50576B]
                md:max-w-[530px] md:py-9 md:pr-10 md:text-[16px] md:leading-6
              `}
              >
                {item.description}
              </td>
              <td className={`
                max-md:text-primary max-md:mt-1 max-md:self-start max-md:rounded-full max-md:bg-[#F2FBFA] max-md:px-3
                max-md:py-0.5
                text-[14px] leading-6 tracking-[-0.48px] whitespace-nowrap text-[#0F1115]
                md:py-9 md:text-right md:text-[16px]
              `}
              >
                {item.result}
              </td>
            </tr>
          ))}
        </tbody>
      </RevealGroup>
    </section>
  )
}
