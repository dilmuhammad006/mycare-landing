import { House } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Link } from 'src/i18n/navigation'

const link = 'transition-colors hover:text-[#0F1115]'

// Home / Blog[ / current article]. The last crumb is the current page and is not a link.
export const Breadcrumbs = ({ current }: { current?: string }) => {
  const t = useTranslations('blogPage')

  return (
    <nav aria-label={t('breadcrumbs')}>
      <ol className={`
        font-inter flex items-start gap-3 text-[14px] leading-5 font-medium tracking-[-0.42px] text-[#50576B]
      `}
      >
        <li>
          <Link href="/" className={`flex items-center gap-1 ${link}`}>
            <House aria-hidden size={14} strokeWidth={1.75} />
            {t('home')}
          </Link>
        </li>
        <li aria-hidden className="text-[#ADB3C0]">/</li>
        <li>
          {current
            ? <Link href="/blog" className={link}>{t('blog')}</Link>
            : <span aria-current="page" className="text-black">{t('blog')}</span>}
        </li>
        {current && (
          <>
            <li aria-hidden className="text-[#ADB3C0]">/</li>
            <li aria-current="page" className="min-w-0 flex-1 text-black">{current}</li>
          </>
        )}
      </ol>
    </nav>
  )
}
