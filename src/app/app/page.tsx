'use client'

import { use, useEffect } from 'react'
import { trackRedirectAttempt } from '../../shared/lib/redirect-tracking'

export default function SmartLinkPage({
  searchParams,
}: {
  searchParams: Promise<{ android?: string, ios?: string }>
}) {
  const params = use(searchParams)

  useEffect(() => {
    const performRedirect = async () => {
      const userAgent = navigator.userAgent

      const androidUrl
        = params?.android || 'https://play.google.com/store/apps/details?id=com.my_care'
      const iosUrl = params?.ios || 'https://apps.apple.com/us/app/mycare-uz/id6741562177'

      let url = ''

      if (/iPad|iPhone|iPod/.test(userAgent)) {
        url = iosUrl
      }
      else if (/android/i.test(userAgent)) {
        url = androidUrl
      }
      else {
        url = 'https://mycare.uz/'
      }

      try {
        await trackRedirectAttempt(userAgent, params)
      }
      catch {
      }
      try {
        window.location.replace(url)
      }
      catch (error) {
        console.error('Redirect failed:', error)
      }
    }

    void performRedirect()

    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        void performRedirect()
      }
    }
    window.addEventListener('pageshow', onPageShow)

    const onPopState = () => {
      void performRedirect()
    }
    window.addEventListener('popstate', onPopState)

    const onVisibilityChange = () => {
      if (document.visibilityState !== 'visible') {
        return
      }
      try {
        const navEntries = performance.getEntriesByType(
          'navigation',
        ) as PerformanceNavigationTiming[]
        const navType = navEntries && navEntries[0] ? navEntries[0].type : undefined
        const legacyNavType = (performance as unknown as { navigation?: { type?: number } })
          .navigation
          ?.type
        const isBackForward = navType === 'back_forward' || legacyNavType === 2
        if (isBackForward) {
          void performRedirect()
        }
      }
      catch {
        // Non-critical
      }
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    return () => {
      window.removeEventListener('pageshow', onPageShow)
      window.removeEventListener('popstate', onPopState)
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [params])

  return null
}
