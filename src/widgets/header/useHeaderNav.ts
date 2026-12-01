'use client'

import type { LanguageItem, NavigationItem } from '@shared/constants/navigation'
import type { MouseEvent, RefObject } from 'react'
import { useActiveSection } from '@shared/lib/useActiveSection'
import { useSearchParams } from 'next/navigation'
import { useEffect } from 'react'
import { usePathname, useRouter } from 'src/i18n/navigation'

// Real hrefs for every item (crawlable, open-in-new-tab works); on the home page
// section links scroll smoothly instead of jumping.
export const useHeaderNav = (onNavigate?: () => void) => {
  const pathname = usePathname()
  const activeSection = useActiveSection()
  const isHome = pathname === '/'

  const getHref = (item: NavigationItem) => (item.href.startsWith('#') ? `/${item.href}` : item.href)

  const isActive = (item: NavigationItem) =>
    item.href.startsWith('#') ? isHome && activeSection === item.href.slice(1) : pathname === item.href

  const handleClick = (item: NavigationItem) => (event: MouseEvent) => {
    onNavigate?.()
    if (!isHome || !item.href.startsWith('#')) {
      return
    }
    const section = document.querySelector(item.href)
    if (section) {
      event.preventDefault()
      section.scrollIntoView({ behavior: 'smooth' })
      window.history.replaceState(null, '', item.href)
    }
  }

  return { getHref, isActive, handleClick }
}

// Closes a popover on outside pointer down or Escape
export const useDismiss = (ref: RefObject<HTMLElement | null>, open: boolean, onClose: () => void) => {
  useEffect(() => {
    if (!open) {
      return
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        onClose()
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [ref, open, onClose])
}

// Switches locale, keeping the current path and query
export const useChangeLocale = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  return (code: LanguageItem['code']) => {
    const query = searchParams.toString()
    router.replace((query ? `${pathname}?${query}` : pathname) as never, { locale: code })
  }
}
