import { Eyebrow } from '@shared/components/Eyebrow'
import { RevealGroup } from '@shared/components/RevealGroup'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { cn } from 'src/utils/cn'

const card = 'relative overflow-hidden rounded-[10px] bg-[#F5F5F5]'
const bigTitle = 'font-inter text-[24px] leading-[1.15] font-normal tracking-[-0.04em] text-[#0F1115] lg:text-[36px]'
const small = 'font-inter text-[12px] leading-4 tracking-[-0.24px] text-[#50576B]'

// Short rule under a card title
const Rule = ({ className }: { className?: string }) => (
  <span aria-hidden className={cn('my-4 block h-px w-6 bg-[#C9CDD4]', className)} />
)

// Small service tile: title with a red marker, rule, then "where" on the left and a tag on the right
const MiniCard = ({ title, label, badge, className }: { title: string, label: string, badge: string, className?: string }) => (
  <li data-reveal className={cn(card, 'flex flex-col p-4 lg:p-5', className)}>
    <div className="flex items-start justify-between gap-3">
      <h3 className={`
        font-inter text-[14px] leading-5 font-medium tracking-[-0.42px] text-[#0F1115]
        lg:text-[16px] lg:leading-6
      `}
      >
        {title}
      </h3>
      <span aria-hidden className="mt-1.5 size-2.5 shrink-0 bg-[#FF3B30] lg:size-3" />
    </div>
    <Rule className="mt-2 mb-0" />
    <div className={`${small} mt-auto flex items-center justify-between gap-2 pt-6 text-[11px]`}>
      <span>{label}</span>
      <span className="flex items-center gap-1">
        <span aria-hidden className="size-2 bg-[#50576B]" />
        {badge}
      </span>
    </div>
  </li>
)

// Phones and tablets: two columns in reading order. lg: a fixed 4-column bento with explicit placement.
export const ServicesBento = () => {
  const t = useTranslations('servicesPage')

  return (
    <section
      aria-labelledby="services-bento-title"
      className="mx-auto max-w-[1232px] px-4 pt-12 pb-16 md:pt-20 md:pb-24"
    >
      <RevealGroup distance={24}>
        <div data-reveal>
          <Eyebrow className="mb-5">{t('eyebrow')}</Eyebrow>
        </div>
        <h2
          id="services-bento-title"
          data-reveal
          className={`
            font-inter mb-8 text-[32px] leading-[1.15] font-bold tracking-[-0.05em] text-[#0F1115]
            md:mb-10 md:text-[40px] md:leading-[48px]
          `}
        >
          <span className="text-primary block">{t('titleBrand')}</span>
          {t('title')}
        </h2>
      </RevealGroup>

      <RevealGroup
        as="ul"
        stagger={0.06}
        distance={24}
        className="grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:grid-rows-[455px_250px_195px]"
      >
        {/* Nurse, with the teal "home care" strip on its right edge */}
        <li data-reveal className={cn(card, 'col-span-2 flex min-h-[252px] lg:col-start-1 lg:row-start-1')}>
          <div className="flex flex-1 flex-col p-4 lg:p-6">
            <h3 className={cn(bigTitle, 'mt-4 lg:mt-12')}>{t('nurse.title')}</h3>
            <Rule />
            <p className={cn(small, 'max-w-[320px] lg:text-[13px] lg:leading-5')}>{t('nurse.description')}</p>
            <div className="mt-auto flex items-end gap-4 pt-6">
              <div className={`
                relative h-[90px] w-[70px] shrink-0 overflow-hidden rounded-[6px]
                lg:h-[150px] lg:w-[118px]
              `}
              >
                <Image
                  src="/images/specialists/nurse.webp"
                  alt={t('nurse.imageAlt')}
                  fill
                  sizes="118px"
                  className="object-cover"
                />
              </div>
              <div>
                {/* Decorative signature above the name */}
                <Image
                  src="/nurse_write.svg"
                  alt=""
                  width={74}
                  height={51}
                  className="mb-1 h-auto w-11 lg:mb-2 lg:w-[74px]"
                />
                <p className={`
                  font-inter text-[12px] leading-4 font-medium tracking-[-0.24px] text-[#0F1115]
                  lg:text-[14px] lg:leading-5
                `}
                >
                  {t('nurse.name')}
                </p>
                <p className={`
                  font-inter text-[9px] leading-3 tracking-[0.02em] text-[#838B9E] uppercase
                  lg:text-[11px] lg:leading-4
                `}
                >
                  {t('nurse.role')}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-primary flex w-[42px] shrink-0 items-center justify-center lg:w-[84px]">
            <span className={`
              font-inter rotate-180 text-[13px] whitespace-nowrap text-white
              [writing-mode:vertical-rl]
              lg:text-[16px]
            `}
            >
              {t('nurse.strip')}
            </span>
          </div>
        </li>

        {/* One app, many services: watermark at the top, then the two headlines and a note */}
        <li
          data-reveal
          className={cn(
            card,
            `
              @container flex min-h-[247px] flex-col items-center bg-gradient-to-b from-[#464646] to-black px-3 pt-[22%]
              pb-6 text-center text-[#E8D9C8]
              lg:col-start-3 lg:row-start-1 lg:pb-10
            `,
          )}
        >
          {/* Watermark spans the card edge to edge and touches its top. Readex Pro "MyCare" is 3.547em wide from ink to
              ink, starts 0.094em in from its box, and its cap top sits 0.166em below a 1-line-height box. The top padding
              above (22% of the width) keeps the headline clear of it. */}
          <div aria-hidden className="@container absolute inset-x-0 top-0 overflow-hidden">
            <span
              className={`
                -mt-[0.166em] -ml-[0.094em] block text-left leading-none font-medium whitespace-nowrap text-[#4E4E4E]
                font-(family-name:--font-readex)
                text-[length:calc(100cqw/3.547)]
              `}
            >
              {t('app.watermark')}
            </span>
          </div>
          {/* Capped by the card width so long single words (ru "приложение") never overflow */}
          <h3 className={`
            font-inter mt-auto text-[min(36px,16cqw)] leading-[1.1] font-normal tracking-[-0.06em]
            lg:text-[min(65px,16cqw)]
          `}
          >
            {t('app.title')}
          </h3>
          {/* Narrow box puts each word of the subtitle on its own line */}
          <p className={`
            font-inter mt-auto max-w-[4em] text-[20px] leading-[1.2] font-normal tracking-[-0.05em]
            lg:text-[34px]
          `}
          >
            {t('app.subtitle')}
          </p>
          <Rule className="mx-auto w-[50px] bg-[#E8D9C8]/60" />
          <p className="font-inter max-w-[190px] text-[10px] leading-[1.4] tracking-[-0.05em] lg:text-[13px]">
            {t('app.description')}
          </p>
        </li>

        {/* Clear process */}
        <li
          data-reveal
          className={cn(card, `
            flex min-h-[247px] flex-col items-center px-4 pt-8 text-center
            lg:col-start-4 lg:row-start-1
          `)}
        >
          <h3 className={cn(bigTitle, 'lg:text-[32px]')}>{t('process.title')}</h3>
          <Rule className="mx-auto" />
          <p className={cn(small, 'max-w-[200px]')}>{t('process.description')}</p>
        </li>

        {/* Doctor consultation: content sits at the bottom */}
        <li
          data-reveal
          className={cn(
            card,
            `
              flex min-h-[280px] flex-col items-center justify-end px-4 pb-6 text-center
              lg:col-start-1 lg:row-span-2 lg:row-start-2
            `,
          )}
        >
          <h3 className={cn(bigTitle, 'lg:text-[32px]')}>{t('doctor.title')}</h3>
          <Rule className="mx-auto" />
          <p className={cn(small, 'max-w-[220px]')}>{t('doctor.description')}</p>
        </li>

        {/* Three steps */}
        <li
          data-reveal
          className={cn(
            card,
            'bg-primary flex min-h-[280px] flex-col p-4 text-white lg:col-start-4 lg:row-span-2 lg:row-start-2 lg:p-5',
          )}
        >
          <h3 className="font-inter text-[18px] leading-6 font-normal tracking-[-0.04em] lg:text-[24px] lg:leading-8">
            {t('steps.title')}
          </h3>
          <Rule className="mt-auto mb-auto bg-white/50" />
          <p className="font-inter text-[12px] leading-4 font-medium tracking-[-0.24px] lg:text-[13px] lg:leading-5">
            {t('steps.description')}
          </p>
        </li>

        {/* Clinic appointments */}
        <li data-reveal className={cn(card, 'col-span-2 flex flex-col p-4 lg:col-start-2 lg:row-start-2 lg:p-6')}>
          <h3 className={cn(bigTitle, 'lg:text-[28px]')}>{t('clinic.title')}</h3>
          <Rule />
          <p className={cn(small, 'max-w-[240px]')}>{t('clinic.description')}</p>
          <p className="font-inter mt-auto pt-6 text-[14px] leading-5 tracking-[-0.42px] text-[#0F1115] lg:pl-3">{t('clinic.note')}</p>
        </li>

        <MiniCard
          title={t('massage.title')}
          label={t('massage.label')}
          badge={t('massage.badge')}
          className="min-h-[120px] lg:col-start-2 lg:row-start-3"
        />
        <MiniCard
          title={t('nanny.title')}
          label={t('nanny.label')}
          badge={t('nanny.badge')}
          className="min-h-[120px] lg:col-start-3 lg:row-start-3"
        />
      </RevealGroup>
    </section>
  )
}
