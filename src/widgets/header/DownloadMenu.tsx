'use client'

import { AppleIcon, GooglePlayIcon } from '@shared/components/StoreIcons'
import { ArrowRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useRef, useState } from 'react'
import { APP_STORE_URL, GOOGLE_PLAY_URL } from 'src/constants/app'
import { cn } from 'src/utils/cn'
import { useDismiss } from './useHeaderNav'

const STORES = [
  { label: 'App Store', href: APP_STORE_URL, icon: AppleIcon },
  { label: 'Google Play', href: GOOGLE_PLAY_URL, icon: GooglePlayIcon },
]

// Header "Download" pill: opens a small menu with both store links
export const DownloadMenu = ({ onOpen }: { onOpen?: () => void }) => {
  const t = useTranslations('navigation')
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useDismiss(ref, isOpen, () => setIsOpen(false))

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => {
          onOpen?.()
          setIsOpen(open => !open)
        }}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        className={`
          group flex h-12 cursor-pointer items-center gap-3 rounded-full bg-white py-1.5 pr-5 pl-1.5 text-[15px]
          font-medium whitespace-nowrap text-[#0F0F0F] shadow-[0_2px_12px_rgba(15,15,15,0.06)]
        `}
      >
        <span
          className={cn(
            'bg-primary flex size-9 items-center justify-center rounded-full transition-transform duration-300',
            isOpen ? 'rotate-90' : 'group-hover:-rotate-45',
          )}
        >
          <ArrowRight size={16} strokeWidth={2.25} />
        </span>
        {t('download')}
      </button>

      <ul
        role="menu"
        className={cn(
          `
            absolute top-full right-0 mt-2 w-52 origin-top-right rounded-2xl bg-white p-1.5
            shadow-[0_12px_40px_rgba(15,15,15,0.12)] transition duration-200
          `,
          isOpen ? 'scale-100 opacity-100' : 'pointer-events-none scale-95 opacity-0',
        )}
      >
        {STORES.map(({ label, href, icon: Icon }) => (
          <li key={label} role="none">
            <a
              role="menuitem"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isOpen ? 0 : -1}
              onClick={() => setIsOpen(false)}
              className={`
                flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-medium text-[#0F0F0F] transition-colors
                hover:bg-[#F4F4F4]
              `}
            >
              <Icon className="text-primary h-5 w-5" />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
