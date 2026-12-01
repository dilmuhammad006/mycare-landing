import { Eyebrow } from '@shared/components/Eyebrow'
import { RevealGroup } from '@shared/components/RevealGroup'
import { Plus } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { PHONE_NUMBER } from 'src/constants/app'

interface SpecialistCard {
  name: string
  tag: string
  caption: string
}

// Photo per card, in the same order as `aboutPage.join.cards`
const PHOTOS = [
  '/avatars/hamshira.png',
  '/avatars/shifokor.png',
  '/avatars/enaga.png',
  '/avatars/massaj.png',
]

// Recruiting block: pitch + apply button on the left, a 2×2 grid of specialist photo cards on the right.
// Stacks on mobile with the cards still two per row.
export const AboutJoin = () => {
  const t = useTranslations('aboutPage.join')
  const cards = t.raw('cards') as SpecialistCard[]
  const applyHref = PHONE_NUMBER ? `tel:${PHONE_NUMBER.replace(/[^+\d]/g, '')}` : '/app'

  return (
    <section
      aria-labelledby="join-title"
      className={`
        mx-auto grid max-w-[1200px] gap-10 px-4 pb-16
        md:pb-24 md:pl-7
        lg:grid-cols-[minmax(0,1fr)_452px] lg:items-center lg:gap-16 lg:pb-32
      `}
    >
      <RevealGroup className="font-inter max-w-[560px]">
        {/* Mobile design frames the label like other sections; desktop keeps the plain caps label */}
        <div data-reveal className="mb-4 md:hidden">
          <Eyebrow>{t('eyebrowMobile')}</Eyebrow>
        </div>
        <p
          data-reveal
          className="mb-3 hidden text-[18px] leading-6 font-medium tracking-[-0.04em] text-[#090909] uppercase md:block"
        >
          {t('eyebrow')}
        </p>
        <h2
          id="join-title"
          data-reveal
          className={`
            mb-5 text-[32px] leading-[1.1] font-bold tracking-[-0.05em] text-[#090909]
            md:mb-12 md:text-[60px] md:font-semibold md:tracking-[-0.06em]
          `}
        >
          {t('title')}
        </h2>

        <div data-reveal className="relative max-w-[423px]">
          <Plus aria-hidden strokeWidth={1.25} className="absolute top-0 -right-6 hidden size-5 text-[#B5B5B5] md:block" />
          <h3 className="mb-2 text-[18px] leading-[1.3] font-medium tracking-[-0.04em] text-[#090909]">
            {t('subtitle')}
          </h3>
          <p className="text-[15px] leading-[1.4] font-medium tracking-[-0.04em] text-[#0A0A0A]/60">
            {t('description')}
          </p>
        </div>

        <div data-reveal className="mt-3 mb-6 md:mt-5 md:mb-10">
          <a
            href={applyHref}
            className={`
              bg-primary inline-flex h-[27px] items-center gap-2 rounded-full px-3 text-[12px] font-medium
              tracking-[-0.02em] text-white transition-opacity duration-300
              hover:opacity-85
            `}
          >
            {t('cta')}
            <span aria-hidden className="size-1.5 rounded-full bg-white" />
          </a>
        </div>

        <p
          data-reveal
          className={`
            max-w-[423px] text-[18px] leading-[1.25] font-medium tracking-[-0.04em] text-[#0A0A0A]/60
            md:text-[22px] md:leading-[1.2]
          `}
        >
          {t('quote')}
          {' '}
          <em className="font-normal">{t('quoteAccent')}</em>
        </p>
        <Plus aria-hidden strokeWidth={1.25} className="mt-6 hidden size-5 text-[#B5B5B5] md:block" />
      </RevealGroup>

      <RevealGroup as="ul" stagger={0.08} className="grid grid-cols-2 gap-3 lg:gap-1">
        {cards.map((card, i) => (
          <li
            key={card.name}
            data-reveal
            className="relative aspect-[224/323] overflow-hidden rounded-xl bg-[#2A2A2A] text-white md:rounded-2xl"
          >
            <Image
              src={PHOTOS[i]}
              alt=""
              fill
              sizes="(min-width: 1024px) 224px, 50vw"
              className="object-cover"
            />
            {/* Shades top and bottom so the white labels stay readable on light photos */}
            <span
              aria-hidden
              className={`
                absolute inset-0
                bg-[linear-gradient(to_bottom,rgba(0,0,0,0.35),transparent_28%,transparent_62%,rgba(0,0,0,0.45))]
              `}
            />
            <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3 md:p-4">
              <span aria-hidden className="bg-primary flex size-4 shrink-0 items-center justify-center rounded-full">
                <Plus strokeWidth={3} className="size-2.5 text-white" />
              </span>
              <span className="text-right">
                <span className="block text-[10px] leading-tight font-semibold tracking-[-0.02em] md:text-[13px]">
                  {card.tag}
                </span>
                <span className="block text-[9px] leading-tight font-medium text-white/75 md:text-[11px]">
                  {card.caption}
                </span>
              </span>
            </div>
            <h3
              className={`
                absolute inset-x-0 bottom-0 p-3 text-[15px] leading-[1.2] font-semibold tracking-[-0.04em]
                md:p-4 md:text-[22px] md:leading-[1.2]
              `}
            >
              {card.name}
            </h3>
          </li>
        ))}
      </RevealGroup>
    </section>
  )
}
