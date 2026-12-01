'use client'

import { languages } from '@shared/constants/navigation'
import { ChevronDown } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'
import { useRef, useState } from 'react'
import { cn } from 'src/utils/cn'
import { useChangeLocale, useDismiss } from './useHeaderNav'

export const LanguageSwitcher = () => {
  const t = useTranslations('navigation')
  const locale = useLocale()
  const changeLocale = useChangeLocale()
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useDismiss(ref, isOpen, () => setIsOpen(false))

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(open => !open)}
        aria-label={t('language')}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={`
          focus-visible:outline-primary focus-visible:outline-2
          flex h-12 cursor-pointer items-center gap-1 rounded-lg text-[15px] font-medium text-[#7C7C7C] capitalize
          outline-offset-4 transition-colors
          group-data-[dark=true]/header:text-[#8F8F8F] group-data-[dark=true]/header:hover:text-white
          hover:text-[#0F0F0F]
        `}
      >
        {locale}
        <ChevronDown size={16} className={cn('transition-transform duration-300', isOpen && 'rotate-180')} />
      </button>

      <ul
        role="listbox"
        className={cn(
          `
            absolute top-full right-0 mt-1 w-32 origin-top-right rounded-2xl bg-white p-1.5
            shadow-[0_12px_40px_rgba(15,15,15,0.12)] transition duration-200
          `,
          isOpen ? 'scale-100 opacity-100' : 'pointer-events-none scale-95 opacity-0',
        )}
      >
        {languages.map(lang => (
          <li key={lang.code}>
            <button
              type="button"
              role="option"
              aria-selected={locale === lang.code}
              tabIndex={isOpen ? 0 : -1}
              onClick={() => {
                setIsOpen(false)
                changeLocale(lang.code)
              }}
              className={cn(
                `
                  flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-[14px] transition-colors
                  hover:bg-[#F4F4F4]
                `,
                locale === lang.code ? 'text-[#0F0F0F]' : 'text-[#7C7C7C]',
              )}
            >
              <Image src={`/icons/flag_${lang.code}.svg`} alt="" width={20} height={20} className="size-5 rounded-full" />
              {lang.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
