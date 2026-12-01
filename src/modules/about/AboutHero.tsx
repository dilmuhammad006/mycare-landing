import { useTranslations } from 'next-intl'
import { cn } from 'src/utils/cn'
import { AboutHeroMotion } from './AboutHeroMotion'

// Each line steps in from the left like the design's staircase: lead lines grey, main lines dark.
// Mobile steps are shallower so the longest line (ru: "медицинская помощь") still fits on one row.
const INDENTS = ['', 'pl-[5vw] md:pl-[100px]', 'pl-[10vw] md:pl-[200px]', 'pl-[5vw] md:pl-[100px]']

export const AboutHero = () => {
  const t = useTranslations('aboutPage.title')
  const lines = [
    ...(t.raw('lead') as string[]).map(text => ({ text, muted: true })),
    ...(t.raw('main') as string[]).map(text => ({ text, muted: false })),
  ]

  return (
    <AboutHeroMotion className="mx-auto max-w-[1200px] px-4 pt-8 pb-12 md:pt-16 md:pb-20 md:pl-7 lg:pb-[190px]">
      <h1
        id="about-title"
        className={`
          font-inter text-[7vw] leading-[0.97] font-normal tracking-[-0.05em] uppercase
          md:text-[clamp(34px,6.25vw,90px)]
        `}
      >
        {lines.map((line, i) => (
          <span key={line.text} className={cn('-mb-[0.06em] block overflow-hidden pb-[0.06em]', INDENTS[i])}>
            <span data-anim="line" className={cn('block', line.muted ? 'text-[#ADADAD]' : 'text-[#262A2D]')}>
              {line.text}
            </span>
          </span>
        ))}
      </h1>
    </AboutHeroMotion>
  )
}
