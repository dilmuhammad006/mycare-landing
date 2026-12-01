'use client'

import { languages, MOBILE_NAV } from '@shared/constants/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'
import { useEffect } from 'react'
import { Link } from 'src/i18n/navigation'
import { cn } from 'src/utils/cn'
import { useChangeLocale, useHeaderNav } from './useHeaderNav'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

const ease = [0.22, 1, 0.36, 1] as const

export const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
  const t = useTranslations('navigation')
  const locale = useLocale()
  const changeLocale = useChangeLocale()
  const { getHref, isActive, handleClick } = useHeaderNav(onClose)

  useEffect(() => {
    if (!isOpen) {
      return
    }
    const html = document.documentElement
    html.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      html.style.overflow = ''
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease }}
          className="fixed inset-0 z-600 flex flex-col overflow-y-auto bg-white px-5 pb-8 md:hidden"
        >
          <div className="flex h-20 shrink-0 items-center justify-between">
            <Link href="/" onClick={onClose} aria-label="MyCare" className="flex items-center">
              <Image src="/images/logo.svg" alt="MyCare" width={112} height={34} className="h-8 w-auto" />
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label={t('closeMenu')}
              className="-mr-2 flex size-10 cursor-pointer items-center justify-center text-[#0F0F0F]"
            >
              <X size={22} />
            </button>
          </div>

          <nav className="mt-4 flex flex-col">
            {MOBILE_NAV.map((item, index) => (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease, delay: 0.08 + index * 0.035 }}
              >
                <Link
                  href={getHref(item) as never}
                  onClick={handleClick(item)}
                  aria-current={isActive(item) ? 'page' : undefined}
                  className={cn(
                    'font-sora block py-3 text-[26px] leading-[1.25] font-semibold tracking-[-0.04em] transition-colors',
                    isActive(item) ? 'text-[#0F0F0F]' : 'text-[#B4B4B4] active:text-[#0F0F0F]',
                  )}
                >
                  {t(item.key)}
                </Link>
              </motion.div>
            ))}
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease, delay: 0.4 }}
            className="mt-auto flex flex-col gap-6 pt-6"
          >
            <div className="flex items-center justify-center gap-7">
              {languages.map(lang => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => {
                    onClose()
                    changeLocale(lang.code)
                  }}
                  aria-pressed={locale === lang.code}
                  className={cn(
                    'flex cursor-pointer items-center gap-2 text-[14px] font-medium',
                    locale === lang.code ? 'text-[#0F0F0F]' : 'text-[#9A9A9A]',
                  )}
                >
                  <Image
                    src={`/icons/flag_${lang.code}.svg`}
                    alt=""
                    width={20}
                    height={20}
                    className="size-5 rounded-full"
                  />
                  {lang.label}
                </button>
              ))}
            </div>

            <a
              href="/app"
              className={`
                bg-primary flex h-14 items-center justify-center rounded-full text-[16px] font-medium text-white
                active:opacity-90
              `}
            >
              {t('download')}
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
