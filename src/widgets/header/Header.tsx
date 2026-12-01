'use client'

import type { NavigationItem } from '@shared/constants/navigation'
import { EXTRA_NAV, PRIMARY_NAV } from '@shared/constants/navigation'
import { SendModal } from '@widgets/header/SendModal'
import { Menu } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Link, usePathname, useRouter } from 'src/i18n/navigation'
import { cn } from 'src/utils/cn'
import { DownloadMenu } from './DownloadMenu'
import { LanguageSwitcher } from './LanguageSwitcher'
import { MobileMenu } from './MobileMenu'
import { useDismiss, useHeaderNav } from './useHeaderNav'

const NavLink = ({
  item,
  index,
  className,
  onNavigate,
  tabIndex,
}: {
  item: NavigationItem
  index: number
  className?: string
  onNavigate?: () => void
  tabIndex?: number
}) => {
  const t = useTranslations('navigation')
  const { getHref, isActive, handleClick } = useHeaderNav(onNavigate)
  const active = isActive(item)

  return (
    <Link
      href={getHref(item) as never}
      onClick={handleClick(item)}
      tabIndex={tabIndex}
      aria-current={active ? 'page' : undefined}
      className={cn(
        `
          flex items-start gap-0.5 whitespace-nowrap transition-colors duration-300
          hover:text-[#0F0F0F]
          group-data-[dark=true]/header:hover:text-white
        `,
        active
          ? 'text-[#0F0F0F] group-data-[dark=true]/header:text-white'
          : 'text-[#7C7C7C] group-data-[dark=true]/header:text-[#8F8F8F]',
        className,
      )}
    >
      {t(item.key)}
      <sup className="top-0 text-[9px] leading-none font-medium">{String(index + 1).padStart(2, '0')}</sup>
    </Link>
  )
}

// No browser focus box around the logo after a click; keyboard focus still gets a ring
const logoLink = `
  focus-visible:outline-primary
  flex items-center rounded-md outline-none
  focus-visible:outline-2 focus-visible:outline-offset-4
`

export const Header = () => {
  const t = useTranslations('navigation')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isExtraOpen, setIsExtraOpen] = useState(false)
  const [isSendModalOpen, setIsSendModalOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLElement>(null)
  const [isDark, setIsDark] = useState(false)

  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const action = searchParams.get('action')
  const [prevAction, setPrevAction] = useState<string | null>(null)

  // `?action=vote` links (e.g. from the app) open the region vote modal
  if (action !== prevAction) {
    setPrevAction(action)
    if (action === 'vote') {
      setIsSendModalOpen(true)
    }
  }

  useEffect(() => {
    if (action === 'vote') {
      const params = new URLSearchParams(searchParams.toString())
      params.delete('action')

      const nextUrl = `${pathname}${params.toString() ? `?${params.toString()}` : ''}`
      router.replace(nextUrl, { scroll: false })
    }
  }, [action, pathname, router, searchParams])

  // Switches to the dark theme while a `data-header-dark` section sits under the header
  useEffect(() => {
    let frame = 0
    const check = () => {
      frame = 0
      const header = headerRef.current
      if (!header) {
        return
      }
      const under = document
        .elementsFromPoint(window.innerWidth / 2, header.offsetHeight / 2)
        .find(el => !header.contains(el))
      setIsDark(!!under?.closest('[data-header-dark]'))
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(check)
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [pathname])

  const closeExtra = () => setIsExtraOpen(false)

  useDismiss(navRef, isExtraOpen, closeExtra)

  return (
    <>
      <header ref={headerRef} data-dark={isDark} className="group/header fixed inset-x-0 top-0 z-500">
        {/* Gradient + progressive blur that fades out 32px below the header (1440×120 in the design).
            No height transition: the header already animates its height, and a transition on top restarts every frame.
            The mask fades the blur out, so a smaller radius looks the same and costs far less to repaint on scroll.
            With the extra row open, a percentage fade would land on that row, so it stays solid down to the last 32px. */}
        <div
          aria-hidden
          className={cn(
            `
              pointer-events-none absolute inset-x-0 top-0 -z-10 h-[calc(100%+32px)] transform-gpu bg-linear-to-b
              from-[#DDDCE3] to-[#DDDCE3]/0 backdrop-blur-[16px]
              [contain:strict]
              group-data-[dark=true]/header:from-[#0A0A0A] group-data-[dark=true]/header:to-[#0A0A0A]/0
            `,
            isExtraOpen
              ? `
                via-[#DDDCE3]/90 via-70%
                [mask-image:linear-gradient(to_bottom,black_calc(100%-32px),transparent)]
                group-data-[dark=true]/header:via-[#0A0A0A]/90
              `
              : '[mask-image:linear-gradient(to_bottom,black_40%,transparent)]',
          )}
        />
        <div className="flex h-20 items-center justify-between px-5 lg:hidden">
          <Link href="/" aria-label="MyCare" className={logoLink}>
            <Image src="/images/logo.svg" alt="MyCare" width={112} height={34} priority className="h-8 w-auto" />
          </Link>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label={t('openMenu')}
            aria-expanded={isMobileMenuOpen}
            className="group -mr-2.5 flex size-10 cursor-pointer flex-col items-end justify-center gap-[6px] px-2.5"
          >
            <span className={`
              h-[1.5px] w-2 rounded-full bg-[#0F0F0F] transition-[width] duration-300
              group-hover:w-5
              group-data-[dark=true]/header:bg-white
            `}
            />
            <span className={`
              h-[1.5px] w-3 rounded-full bg-[#0F0F0F] transition-[width] duration-300
              group-hover:w-5
              group-data-[dark=true]/header:bg-white
            `}
            />
            <span className="h-[1.5px] w-5 rounded-full bg-[#0F0F0F] group-data-[dark=true]/header:bg-white" />
          </button>
        </div>

        <div className="mx-auto hidden max-w-[1440px] items-start justify-between px-6 py-5 lg:flex xl:px-10">
          <Link href="/" aria-label="MyCare" className={cn(logoLink, 'h-12')}>
            <Image src="/images/logo.svg" alt="MyCare" width={140} height={42} priority className="h-10 w-auto" />
          </Link>

          <div className="flex items-start gap-6 xl:gap-10">
            <nav ref={navRef} className="flex flex-col items-end text-[15px] font-medium">
              <div className="flex h-12 items-center gap-6 xl:gap-10">
                {PRIMARY_NAV.map((item, index) => (
                  <NavLink
                    key={item.key}
                    item={item}
                    index={index}
                    onNavigate={closeExtra}
                    className={cn(isExtraOpen && 'text-[#BDBDBD]')}
                  />
                ))}
                <button
                  type="button"
                  onClick={() => setIsExtraOpen(open => !open)}
                  aria-expanded={isExtraOpen}
                  aria-controls="header-extra-nav"
                  className={cn(
                    `
                      flex cursor-pointer items-start gap-1 whitespace-nowrap transition-colors duration-300
                      hover:text-[#0F0F0F]
                      group-data-[dark=true]/header:hover:text-white
                    `,
                    isExtraOpen
                      ? 'text-[#0F0F0F] group-data-[dark=true]/header:text-white'
                      : 'text-[#7C7C7C] group-data-[dark=true]/header:text-[#8F8F8F]',
                  )}
                >
                  {t('more')}
                  <Menu size={11} strokeWidth={2.5} className="mt-0.5" />
                </button>
              </div>

              <div
                id="header-extra-nav"
                className={cn(
                  'grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                  isExtraOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                )}
              >
                <div className="overflow-hidden">
                  <div className="flex items-center gap-6 pt-1 pb-2 xl:gap-10">
                    {EXTRA_NAV.map((item, index) => (
                      <NavLink
                        key={item.key}
                        item={item}
                        index={index}
                        onNavigate={closeExtra}
                        tabIndex={isExtraOpen ? undefined : -1}
                        className={cn(
                          'transition-[color,opacity,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                          isExtraOpen ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0',
                        )}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </nav>

            <LanguageSwitcher />

            <DownloadMenu onOpen={closeExtra} />
          </div>
        </div>

      </header>

      {/* Outside <header>: its backdrop-filter would trap these fixed overlays */}
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
      <SendModal open={isSendModalOpen} onClose={() => setIsSendModalOpen(false)} />
    </>
  )
}
