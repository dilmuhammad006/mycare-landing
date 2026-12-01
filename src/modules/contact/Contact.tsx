import { Eyebrow } from '@shared/components/Eyebrow'
import { SOCIAL_LINKS } from '@shared/constants/footer'
import { ArrowUpRight, MapPinned, Smartphone } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { ContactForm } from './ContactForm'

const INFO_ICONS = [MapPinned, Smartphone]

const small = 'font-inter text-[14px] leading-5 tracking-[-0.42px]'

export const Contact = () => {
  const t = useTranslations('contactPage')
  const tAbout = useTranslations('aboutPage')
  const info = t.raw('info') as Array<{ label: string, value: string }>

  return (
    <section
      aria-labelledby="contact-title"
      className="bg-white pt-10 pb-16 md:pt-16 md:pb-24"
    >
      <div className="mx-auto grid max-w-[1200px] gap-6 px-4 lg:grid-cols-[1fr_500px] lg:gap-16 lg:px-8">
        <div className="flex flex-col">
          <div>
            <Eyebrow className="mb-5">{t('eyebrow')}</Eyebrow>
          </div>
          <h1
            id="contact-title"
            className="font-inter mb-4 text-[40px] leading-[48px] font-bold tracking-[-0.05em] text-[#0F1115]"
          >
            {(t.raw('title') as string[]).map(line => <span key={line} className="block">{line}</span>)}
          </h1>
          {/* Phones get a shorter lead and skip the socials and info rows below */}
          <p className={`
            font-inter max-w-[475px] text-[14px] leading-5 tracking-[-0.42px] text-[#50576B]
            lg:text-[16px] lg:leading-6 lg:tracking-[-0.48px]
          `}
          >
            <span className="lg:hidden">{t('descriptionMobile')}</span>
            <span className="hidden lg:inline">{t('description')}</span>
          </p>

          <div className="mt-6 lg:mt-20">
            <p className={`
              font-inter mb-1 text-[16px] leading-6 font-bold tracking-[-0.48px] text-[#0F1115]
              lg:mb-3 lg:text-[20px] lg:leading-7 lg:tracking-[-0.6px]
            `}
            >
              {t('appLabel')}
            </p>
            <p className={`
              font-inter mb-1 text-[24px] leading-8 font-bold tracking-[-0.05em] text-[#0F1115]
              lg:mb-3 lg:text-[32px] lg:leading-10
            `}
            >
              mycare.uz
            </p>
            <p className={`${small} text-[#50576B]`}>{t('appNote')}</p>
          </div>

          <div className="mt-20 hidden grid-cols-[150px_1fr] items-end gap-10 lg:grid">
            <nav aria-label={t('socialTitle')}>
              <ul className="flex flex-col gap-2">
                {SOCIAL_LINKS.map(link => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${small}
                        hover:text-primary
                        flex items-center gap-2 font-medium text-[#0F1115] transition-colors
                      `}
                    >
                      <ArrowUpRight aria-hidden size={14} />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <ul className="flex flex-col gap-6">
              {info.map((item, i) => {
                const Icon = INFO_ICONS[i % INFO_ICONS.length]!
                return (
                  <li key={item.label} className="flex items-start gap-4">
                    <span className={`
                      bg-primary flex size-12 shrink-0 items-center justify-center rounded-full text-white
                    `}
                    >
                      <Icon aria-hidden size={18} />
                    </span>
                    <span className="pt-1">
                      <span className={`${small} mb-2 block text-[#50576B]`}>{item.label}</span>
                      <span className={`${small} block font-medium text-[#0F1115]`}>{item.value}</span>
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <ContactForm services={tAbout.raw('services') as string[]} />
      </div>
    </section>
  )
}
