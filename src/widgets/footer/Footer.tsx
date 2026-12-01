import { FOOTER_LINKS, SOCIAL_LINKS } from '@shared/constants/footer'
import { geist } from '@shared/fonts'
import { useTranslations } from 'next-intl'
import { Link } from 'src/i18n/navigation'
import { CTA } from './CTA'
import { FooterMotion } from './FooterMotion'
import { PartnerForm } from './PartnerForm'

const WORDMARK = 'MYCARE'

const columnTitle = 'mb-5 text-[12px] leading-4 font-medium text-[#8F8F8F] uppercase'
const columnLink = `
  text-[16px] leading-[29px] tracking-[-0.48px] text-[#CACACA] transition-colors duration-300
  hover:text-primary
  md:text-[20px] md:leading-[38px] md:tracking-[-0.6px]
`
const edge = 'mx-auto max-w-[1440px] px-4 md:px-7'

export const Footer = () => {
  const t = useTranslations('footer')

  return (
    <>
      {/* App download banner closes every page, right above the footer */}
      <CTA />
      <FooterMotion className={`${geist.className} bg-[#0A0A0A] pt-8 text-white lg:pt-20`}>
        <div className={edge}>
          <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:gap-x-10 lg:grid-cols-[1fr_210px_254px_370px] lg:gap-x-0">
            <div data-anim="col" className="hidden lg:block">
              <img
                src="/images/app-qr.svg"
                alt={t('qrAlt')}
                width={232}
                height={232}
                className="size-[232px] opacity-50"
              />
            </div>

            <nav data-anim="col" aria-label={t('linksTitle')}>
              <p className={columnTitle}>{`(${t('linksTitle')})`}</p>
              <ul>
                {FOOTER_LINKS.map(link => (
                  <li key={link.key} className={link.desktopOnly ? 'hidden lg:block' : undefined}>
                    <Link href={link.href.startsWith('#') ? `/${link.href}` : link.href} className={columnLink}>
                      {t(`links.${link.key}`)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div data-anim="col">
              <p className={columnTitle}>{`(${t('socialTitle')})`}</p>
              <ul>
                {SOCIAL_LINKS.map(link => (
                  <li key={link.label}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className={columnLink}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Desktop: partnership lead form. Phones get a single download button instead */}
            <div data-anim="col" className="col-span-2 hidden lg:col-span-1 lg:block">
              <PartnerForm />
            </div>
            <a
              data-anim="col"
              href="/app"
              className={`
                border-primary/50 col-span-2 flex h-12 items-center justify-center rounded-full border text-[16px]
                font-semibold tracking-[-0.48px] text-[#E5E5E5] transition-colors duration-300
                hover:bg-primary hover:text-[#0A0A0A]
                lg:hidden
              `}
            >
              {t('download')}
            </a>
          </div>

          <div
            data-anim="col"
            className="mt-6 flex items-end justify-between gap-4 pb-8 md:mt-16"
          >
            <div>
              <p className="mb-2 text-[11px] leading-4 font-medium text-[#8F8F8F] uppercase">
                {t('copyright', { year: new Date().getFullYear() })}
              </p>
              <p className="flex flex-wrap items-center gap-2 text-[14px] leading-5 font-medium text-white">
                <Link href="/privacy-policy" className="hover:text-primary transition-colors">{t('privacyPolicy')}</Link>
                <span aria-hidden className="size-1 rounded-full bg-white/60" />
                <Link href="/privacy-policy" className="hover:text-primary transition-colors">{t('termsConditions')}</Link>
              </p>
            </div>
            <p aria-hidden className="text-[12px] leading-4 font-medium text-[#8F8F8F] uppercase">MyCare</p>
          </div>
        </div>

        <div data-anim="band" className="bg-primary overflow-hidden text-[#0A0A0A]">
          <div className={`${edge} flex flex-col gap-6 py-6 md:flex-row md:items-end md:justify-between md:py-10`}>
            {/* Line height 0.89em is exactly Anton's cap height, so the mask hugs the letters; they rise from below it on enter */}
            <p
              aria-label="MyCare"
              className={`
                font-anton flex overflow-hidden text-[clamp(88px,18.75vw,270px)] leading-[0.89] tracking-[-0.02em]
                uppercase
              `}
            >
              {WORDMARK.split('').map((letter, i) => (
              // eslint-disable-next-line react/no-array-index-key -- letters repeat, position is the identity
                <span key={i} aria-hidden data-anim="letter" className="block">{letter}</span>
              ))}
            </p>
            <p className="text-[32px] leading-none font-semibold tracking-[-0.06em] md:text-right lg:text-[56px]">
              {t('slogan').split('\n').map(line => (
                <span key={line} className="block overflow-hidden pb-[0.08em]">
                  <span data-anim="slogan" className="block">{line}</span>
                </span>
              ))}
            </p>
          </div>
        </div>
      </FooterMotion>
    </>
  )
}

Footer.displayName = 'Footer'
