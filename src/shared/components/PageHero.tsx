import { cn } from 'src/utils/cn'
import { Eyebrow } from './Eyebrow'

interface PageHeroProps {
  id: string
  eyebrow: string
  title: string
  description: string
  // Desktop width of the description block; the designs break each page's lead at a different point
  descriptionClassName?: string
}

// Intro (eyebrow, h1, short lead) that opens the inner pages: left-aligned on phones, centred from md up
export const PageHero = ({ id, eyebrow, title, description, descriptionClassName = 'md:max-w-[360px]' }: PageHeroProps) => (
  <section aria-labelledby={id} className="bg-white px-4 pt-8 md:pt-16 md:text-center">
    <Eyebrow className="mb-5">{eyebrow}</Eyebrow>
    <h1
      id={id}
      className={`
        font-inter mb-4 max-w-[800px] text-[40px] leading-[44px] font-bold tracking-[-0.05em] text-[#0F1115]
        md:mx-auto md:leading-[48px]
      `}
    >
      {title}
    </h1>
    <p className={cn('font-inter text-[16px] leading-6 tracking-[-0.48px] text-[#50576B] md:mx-auto', descriptionClassName)}>
      {description}
    </p>
  </section>
)
