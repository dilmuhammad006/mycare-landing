import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { RevealGroup } from '@shared/components/RevealGroup'
import { Baby, FlaskConical, Pill, Smartphone, Stethoscope, Syringe, UserRound } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { cn } from 'src/utils/cn'
import { HighlightsMarquee } from './HighlightsMarquee'

interface Item { text: string, name: string, role: string }

// Avatar tint + icon per card, in the same order as `highlights.items`
const AVATARS: Array<{ icon: LucideIcon, className: string }> = [
  { icon: Syringe, className: 'bg-[#DCEBFF] text-[#2F6FD1]' },
  { icon: Stethoscope, className: 'bg-[#FDDDE3] text-[#C8394F]' },
  { icon: UserRound, className: 'bg-[#E6F8F6] text-[#14645E]' },
  { icon: Baby, className: 'bg-[#FFEBD2] text-[#C46A12]' },
  { icon: FlaskConical, className: 'bg-[#EBE5FF] text-[#6A4FD1]' },
  { icon: Pill, className: 'bg-[#E3F6E3] text-[#2E8B3E]' },
]

const QuoteMark = () => (
  <svg viewBox="0 0 18 14" fill="currentColor" aria-hidden className="text-primary mb-2 h-3.5 w-[18px] rotate-180">
    <path d="M0 7.5C0 3.4 2.2.8 6.2 0L7 1.6C4.9 2.3 3.8 3.6 3.6 5.4H7V14H0zM11 7.5C11 3.4 13.2.8 17.2 0l.8 1.6c-2.1.7-3.2 2-3.4 3.8H18V14h-7z" />
  </svg>
)

const text = 'font-inter text-[14px] leading-5 tracking-[-0.42px] text-[#50576B]'

// Card whose top and bottom edges pull in by `--s` (set by the marquee) while the text keeps its size
const Card = ({ className, footer, children }: { className?: string, footer: ReactNode, children: ReactNode }) => (
  <article data-card className={cn('relative flex min-h-[268px] shrink-0 flex-col p-7', className)}>
    <div
      aria-hidden
      className="absolute inset-x-0 top-(--s,0px) bottom-(--s,0px) rounded-[28px] border border-[#EEF0F3] bg-white"
    />
    <div className="relative translate-y-(--s,0px)">{children}</div>
    <div className="relative mt-auto flex -translate-y-(--s,0px) items-center gap-3 pt-6">{footer}</div>
  </article>
)

const Person = ({ name, role, avatar }: { name: string, role: string, avatar: ReactNode }) => (
  <>
    {avatar}
    <div className="min-w-0 flex-1">
      <p className="font-inter truncate text-[14px] leading-5 font-medium tracking-[-0.42px] text-[#0F1115]">{name}</p>
      <p className="font-inter truncate text-[12px] leading-4 font-medium tracking-[-0.24px] text-[#697289]">{role}</p>
    </div>
  </>
)

// `staticOnMobile` (reviews page): phones get the featured card and the first two quotes as a still grid instead of the strip
export const Highlights = ({ staticOnMobile = false }: { staticOnMobile?: boolean }) => {
  const t = useTranslations('highlights')
  const items = t.raw('items') as Item[]

  // `className` sets the width: fixed in the marquee, full width in the phone grid
  const featuredCard = (copy: boolean, className: string) => (
    <Card
      className={className}
      footer={(
        <>
          <Person
            name={t('featured.name')}
            role={t('featured.role')}
            avatar={(
              <span className={`
                bg-primary/15 text-secondary flex size-10 shrink-0 items-center justify-center rounded-full
              `}
              >
                <Smartphone size={18} />
              </span>
            )}
          />
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#50576B]">
            <Image src="/images/small-logo.svg" alt="" width={9} height={14} />
          </span>
        </>
      )}
    >
      <p id={copy ? undefined : 'highlights-title'} className="mb-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-inter text-[32px] leading-10 font-bold tracking-[-1.6px] text-[#0F1115]">
          {t('featured.brand')}
        </span>
        <span className="font-inter text-[20px] leading-7 font-bold tracking-[-0.6px] text-[#50576B]">
          {t('featured.title')}
        </span>
      </p>
      <QuoteMark />
      <p className={text}>{t('featured.text')}</p>
    </Card>
  )

  const itemCard = (item: Item, i: number, className: string) => {
    const { icon: Icon, className: tint } = AVATARS[i % AVATARS.length]!
    return (
      <Card
        key={item.name}
        className={className}
        footer={(
          <Person
            name={item.name}
            role={item.role}
            avatar={(
              <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-full', tint)}>
                <Icon size={18} />
              </span>
            )}
          />
        )}
      >
        <QuoteMark />
        <p className={text}>{item.text}</p>
      </Card>
    )
  }

  const cards = (copy: boolean) => (
    <div aria-hidden={copy || undefined} className="flex shrink-0 items-stretch gap-4 pr-4">
      {featuredCard(copy, 'w-[min(480px,calc(100vw-56px))]')}
      {items.map((item, i) => itemCard(item, i, 'w-[280px] md:w-[304px]'))}
    </div>
  )

  return (
    <RevealGroup as="section" aria-labelledby="highlights-title" className="bg-white py-12 md:py-20" distance={24}>
      <div data-reveal className={cn(staticOnMobile && 'hidden md:block')}>
        <HighlightsMarquee>
          {cards(false)}
          {cards(true)}
        </HighlightsMarquee>
      </div>
      {staticOnMobile && (
        // The strip is display:none on phones here, so this grid is what screen readers get too
        <div data-reveal className="grid grid-cols-2 gap-3 px-4 md:hidden">
          {featuredCard(true, 'col-span-2 min-h-0')}
          {items.slice(0, 2).map((item, i) => itemCard(item, i, 'min-h-0 p-4 [&_p]:text-[12px] [&_p]:leading-4'))}
        </div>
      )}
    </RevealGroup>
  )
}
