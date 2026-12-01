import type { LucideIcon } from 'lucide-react'
import { Eyebrow } from '@shared/components/Eyebrow'
import { RevealGroup } from '@shared/components/RevealGroup'
import {
  ArrowRight,
  ArrowUpRight,
  Baby,
  Check,
  HandHeart,
  HeartPulse,
  MessageSquareText,
  Star,
  Stethoscope,
  Syringe,
  UserRound,
} from 'lucide-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { cn } from 'src/utils/cn'
import { BenefitsMotion } from './BenefitsMotion'

const CHIPS: Array<{ key: string, icon: LucideIcon }> = [
  { key: 'nurse', icon: Syringe },
  { key: 'nanny', icon: UserRound },
  { key: 'massage', icon: Baby },
  { key: 'doctor', icon: Stethoscope },
  { key: 'medical', icon: HeartPulse },
  { key: 'online', icon: MessageSquareText },
  { key: 'care', icon: HandHeart },
]

const TRACK_STEPS = ['choose', 'address', 'confirm', 'treatment', 'finish', 'rate'] as const
const TRACK_DONE = 3

const cardTitle = 'font-inter text-[24px] leading-8 font-bold tracking-[-0.96px] text-[#0F1115]'
const cardText = 'font-inter text-[14px] leading-5 tracking-[-0.42px] text-[#50576B]'
// Figma "Card:shadow": 32px radius, 28px padding, a stack of very soft drop shadows
const card = `
  relative overflow-hidden rounded-[32px] bg-white p-7
  shadow-[0_1px_2px_rgba(44,45,48,0.04),0_35px_17.5px_-3px_rgba(44,45,48,0.01),0_57px_28.7px_-3.75px_rgba(44,45,48,0.01)]
`

// Dotted texture that fades in from the right (dark banner)
const dots = `
  bg-[radial-gradient(circle,rgba(255,255,255,0.28)_1px,transparent_1.5px)] bg-size-[18px_18px]
  [mask-image:radial-gradient(ellipse_at_right,black,transparent_70%)]
`

export const Benefits = () => {
  const t = useTranslations('benefits')

  return (
    <section aria-labelledby="benefits-title" className="bg-white px-4 py-16 md:py-24">
      <div className="mx-auto max-w-[1200px]">
        <RevealGroup className="mb-10 md:mb-14">
          <div data-reveal>
            <Eyebrow className="mb-5">{t('eyebrow')}</Eyebrow>
          </div>
          <h2
            id="benefits-title"
            data-reveal
            className={`
              font-inter max-w-[820px] text-[34px] leading-[1.1] font-bold tracking-[-0.05em] text-[#0F1115]
              md:text-[56px]
            `}
          >
            {t.rich('title', { brand: chunks => <span className="text-primary">{chunks}</span> })}
          </h2>
        </RevealGroup>

        <BenefitsMotion className="rounded-[32px] bg-[#F9FAFB] p-2 md:rounded-[48px] md:p-4">
          <RevealGroup className="grid gap-2 md:gap-4 lg:grid-cols-[minmax(0,418.66fr)_minmax(0,733.34fr)]">
            {/* App + phone */}
            <article data-reveal className={cn(card, 'flex flex-col lg:row-span-2 lg:min-h-[644px]')}>
              <h3 className={cn(cardTitle, 'mb-2')}>{t('app.title')}</h3>
              <p className={cardText}>{t('app.description')}</p>
              <Image
                data-anim="phone"
                src="/images/phone.webp"
                alt={t('app.imageAlt')}
                width={1092}
                height={1356}
                sizes="(max-width: 1023px) 90vw, 420px"
                className={`
                  mx-auto mt-4 -mb-10 w-[112%] max-w-none self-center mix-blend-multiply
                  [mask-image:radial-gradient(ellipse_62%_58%_at_48%_48%,black_55%,transparent)]
                  lg:mt-auto lg:-mb-9
                `}
              />
            </article>

            {/* Home services */}
            <article data-reveal className={card}>
              <h3 className={cn(cardTitle, 'mb-2')}>{t('home.title')}</h3>
              <p className={cn(cardText, 'mb-8 md:mb-14')}>{t('home.description')}</p>
              <ul data-anim="chips" className="flex max-w-[460px] flex-wrap gap-x-2.5 gap-y-2">
                {CHIPS.map(({ key, icon: Icon }) => (
                  <li
                    key={key}
                    className={`
                      font-inter flex h-9 items-center gap-2 rounded-[99px] bg-[#F3F5F6] py-2.5 pr-2.5 pl-3 text-[14px]
                      leading-4 font-medium tracking-[-0.28px] text-[#0F1115]
                    `}
                  >
                    <Icon size={16} strokeWidth={1.75} className="text-primary" />
                    {t(`home.chips.${key}`)}
                  </li>
                ))}
              </ul>
            </article>

            {/* Tracking */}
            <article data-reveal className={cn(card, 'grid gap-8 md:grid-cols-[minmax(0,1fr)_257px] md:gap-6')}>
              <div className="flex flex-col">
                <h3 className={cn(cardTitle, 'mb-2')}>{t('track.title')}</h3>
                <p className={cn(cardText, 'max-w-[460px]')}>{t('track.description')}</p>
                <a
                  href="/app"
                  className={`
                    group font-inter mt-8 flex h-12 w-fit items-center gap-3 rounded-full border border-[#E5EAF0]
                    bg-white py-1 pr-1 pl-5 text-[16px] font-medium whitespace-nowrap text-[#0F1115] transition-colors
                    hover:border-primary
                    md:mt-auto
                  `}
                >
                  {t('track.cta')}
                  <span className={`
                    group-hover:bg-primary group-hover:rotate-45 group-hover:text-white
                    flex size-9 items-center justify-center rounded-full bg-[#F3F5F6] transition duration-300
                  `}
                  >
                    <ArrowUpRight size={16} />
                  </span>
                </a>
              </div>

              <ol
                data-anim="track"
                className={`
                  flex h-[258px] w-full flex-col gap-1.5 self-center overflow-hidden rounded-[18px] border
                  border-[#E5EAF0] bg-white px-1.5 pt-1.5 pb-[29px]
                  [mask-image:linear-gradient(to_bottom,black_75%,transparent)]
                `}
              >
                {TRACK_STEPS.map((step, index) => {
                  const done = index < TRACK_DONE
                  return (
                    <li
                      key={step}
                      data-row
                      className={cn(
                        `
                          font-inter relative flex h-10 shrink-0 items-center justify-between gap-3 px-3.5 text-[12px]
                          leading-4 font-medium tracking-[-0.24px]
                        `,
                        done ? 'text-[#0F1115]' : 'text-[#9CA3AF]',
                      )}
                    >
                      {index === 0 && (
                        <span
                          aria-hidden
                          data-row-highlight
                          className="absolute inset-0 -z-10 rounded-[12px] bg-[#F9FAFB]"
                        />
                      )}
                      {t(`track.steps.${step}`)}
                      <span
                        data-check={done ? 'done' : 'todo'}
                        className={cn(
                          'flex size-4 shrink-0 items-center justify-center rounded-full',
                          done ? 'bg-primary text-white' : 'border-[1.5px] border-[#D1D5DB]',
                        )}
                      >
                        {done && <Check size={10} strokeWidth={3.5} />}
                        <span className="sr-only">{done ? '✓' : ''}</span>
                      </span>
                    </li>
                  )
                })}
              </ol>
            </article>
          </RevealGroup>

          <RevealGroup className="mt-2 grid gap-2 md:mt-4 md:gap-4">
            {/* Download banner */}
            <article data-reveal className="relative overflow-hidden rounded-[32px] bg-[#16171A] p-7 md:px-10 md:py-9">
              <div aria-hidden className={`absolute inset-y-0 right-0 w-2/3 ${dots}`} />
              <div data-anim="rise" className="relative">
                <h3 className={`
                  font-inter mb-6 max-w-[520px] text-[24px] leading-8 font-bold tracking-[-0.96px] text-white
                  md:text-[28px] md:leading-[36px]
                `}
                >
                  {t('banner.title')}
                </h3>
                <a
                  href="/app"
                  className={`
                    group font-inter flex h-12 w-fit items-center gap-3 rounded-full bg-[#F3F1EE] py-1 pr-6 pl-1
                    text-[16px] font-medium text-[#0F1115]
                  `}
                >
                  <span className={`
                    bg-primary flex size-10 items-center justify-center rounded-full transition-transform duration-300
                    group-hover:-rotate-45
                  `}
                  >
                    <ArrowRight size={18} />
                  </span>
                  {t('banner.cta')}
                </a>
              </div>
            </article>

            {/* Online consultation */}
            <article data-reveal className={cn(card, 'grid gap-8 md:grid-cols-[1fr_minmax(0,340px)] md:items-center')}>
              <div>
                <h3 className={cn(cardTitle, 'mb-2')}>{t('consult.title')}</h3>
                <p className={cn(cardText, 'mb-8 max-w-[480px]')}>{t('consult.description')}</p>

                <div data-anim="rise" className="flex items-center gap-3">
                  {/* Swap for the doctor's photo when available */}
                  <div
                    aria-hidden
                    className={`
                      font-inter flex size-16 shrink-0 items-center justify-center rounded-[16px] bg-linear-to-br
                      from-[#D6F7F3] to-[#9FE7DF] text-[20px] font-semibold text-[#0E6F67]
                    `}
                  >
                    AM
                  </div>
                  <div className="font-inter min-w-0">
                    <p className="mb-1 text-[16px] leading-[1.22] font-semibold text-[#131E23]">{t('consult.doctor')}</p>
                    <div className="mb-1 flex flex-wrap gap-1.5">
                      {(t.raw('consult.tags') as string[]).map((tag, index) => (
                        <span
                          key={tag}
                          className={cn(
                            'rounded-[10px] px-2 py-[5px] text-[12px] leading-[1.1] font-semibold',
                            index === 0 ? 'text-primary bg-[#E0F9F5]' : 'bg-[#F3F5F6] text-[#5C6E75]',
                          )}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className={`
                      flex flex-wrap items-center gap-x-1.5 text-[12px] leading-[1.22] font-semibold text-[#5C6E75]
                    `}
                    >
                      <span className="flex items-center gap-1 text-[#F5B400]">
                        <Star size={13} fill="currentColor" strokeWidth={0} />
                        4.8
                      </span>
                      <span>·</span>
                      <span>{t('consult.patients')}</span>
                      <span>·</span>
                      <span className="font-normal">{t('consult.reviews')}</span>
                    </p>
                  </div>
                </div>
              </div>

              <div data-anim="status" className="font-inter">
                <p className="mb-4 text-[18px] leading-none font-semibold text-[#A1A1AA]">{t('consult.statusTitle')}</p>
                <ol className="relative">
                  {/* Track + fill up to the current step */}
                  <span aria-hidden className="absolute top-3.5 bottom-8 left-[13px] w-[3px] rounded-full bg-[#EEF0F2]" />
                  <span
                    aria-hidden
                    data-status-fill
                    className="bg-primary absolute top-3.5 left-[13px] h-[58px] w-[3px] rounded-full"
                  />

                  <li data-status-row className="relative flex gap-3.5 pb-5">
                    <span className={`
                      bg-primary relative flex size-7 shrink-0 items-center justify-center rounded-full text-white
                    `}
                    >
                      <Check size={14} strokeWidth={3} />
                    </span>
                    <div>
                      <p className="mb-1 text-[18.34px] leading-none font-semibold text-[#1C1C1E]">{t('consult.status.created')}</p>
                      <p className="text-[15px] leading-5 text-[#A1A1AA]">13:45</p>
                    </div>
                  </li>
                  <li data-status-row className="relative flex gap-3.5 pb-5">
                    <span className="relative flex size-7 shrink-0 items-center justify-center">
                      <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-[#7CC4F5]/40" />
                      <span className={`
                        relative flex size-7 items-center justify-center rounded-full border-2 border-[#7CC4F5] bg-white
                      `}
                      >
                        <span className="size-3.5 rounded-full bg-[#7CC4F5]" />
                      </span>
                    </span>
                    <div>
                      <p className="mb-1 text-[18.34px] leading-none font-semibold text-[#5BB2EE]">{t('consult.status.waiting')}</p>
                      <p className="text-[15px] leading-5 text-[#A1A1AA]">{t('consult.status.waitingNote')}</p>
                    </div>
                  </li>
                  <li data-status-row className="relative flex items-center gap-3.5 opacity-40">
                    <span className="size-7 shrink-0 rounded-full bg-[#EEF0F2]" />
                    <p className="text-[18.34px] leading-none font-semibold text-[#A1A1AA]">{t('consult.status.done')}</p>
                  </li>
                </ol>
              </div>
            </article>
          </RevealGroup>
        </BenefitsMotion>
      </div>
    </section>
  )
}
