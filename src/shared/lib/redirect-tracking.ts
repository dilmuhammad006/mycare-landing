import { generateSimpleHashWrapped, getUtcYyyyMmDdHourMinute } from '@shared/lib/generateSimpleHash'
import { env } from '../../env'

interface AppRedirect {
  os_type: string
  redirected: boolean
}

function detectOSType(userAgent: string): string {
  if (/iPad|iPhone|iPod/.test(userAgent)) {
    return 'ios'
  }
  else if (/android/i.test(userAgent)) {
    return 'android'
  }
  else {
    return 'desktop'
  }
}

function isSlowConnection(): boolean {
  if (typeof navigator === 'undefined') {
    return false
  }

  const connection
    = (navigator as any).connection
      || (navigator as any).mozConnection
      || (navigator as any).webkitConnection

  if (connection) {
    const effectiveType = connection.effectiveType
    if (
      effectiveType === 'slow-2g'
      || effectiveType === '2g'
      || effectiveType === '3g'
    ) {
      return true
    }

    if (connection.downlink && connection.downlink < 1.5) {
      return true
    }
  }

  return false
}

async function trackRedirect(userAgent: string, redirected: boolean, params?: any): Promise<void> {
  const osType = detectOSType(userAgent)

  const payload: AppRedirect = {
    os_type: osType,
    redirected,
    ...params,
  }

  const testUrl = 'https://jsonplaceholder.typicode.com/posts'
  const actualUrl = env.NEXT_PUBLIC_API_URL
    ? `${env.NEXT_PUBLIC_API_URL}/knowledge_base/web/app_redirect_history_create/`
    : testUrl

  const isMobile = osType === 'ios' || osType === 'android'
  const isSlow = isSlowConnection()
  const timeout = isMobile || isSlow ? 15000 : 5000
  const maxRetries = isMobile || isSlow ? 3 : 1

  const shouldUseTestUrl = isMobile && !env.NEXT_PUBLIC_API_URL
  const finalUrl = shouldUseTestUrl ? testUrl : actualUrl

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), timeout)

      const mycareToken = generateSimpleHashWrapped()
      const date = getUtcYyyyMmDdHourMinute()

      const response = await fetch(finalUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'MyCareToken': mycareToken,
          'X-Request-Ts': date,
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      })

      clearTimeout(timeoutId)

      if (!response.ok) {
        console.error(
          `Failed to track redirect (attempt ${attempt + 1}):`,
          response.status,
          response.statusText,
        )
        const errorText = await response.text()
        console.error('Error response:', errorText)

        if (attempt === maxRetries) {
          break
        }

        if ((isMobile || isSlow) && attempt < maxRetries) {
          const delay = 2 ** attempt * (isSlow ? 2000 : 1000)
          await new Promise(resolve => setTimeout(resolve, delay))
        }
        continue
      }

      break
    }
    catch (error) {
      console.error(`Error tracking redirect (attempt ${attempt + 1}):`, error)

      if (attempt === maxRetries) {
        break
      }

      if ((isMobile || isSlow) && attempt < maxRetries) {
        const delay = 2 ** attempt * (isSlow ? 2000 : 1000) // Longer delay for slow connections
        await new Promise(resolve => setTimeout(resolve, delay))
      }
    }
  }
}

export async function trackRedirectAttempt(userAgent: string, params: any): Promise<void> {
  await trackRedirect(userAgent, true, params)
}

export async function trackNoRedirect(userAgent: string): Promise<void> {
  await trackRedirect(userAgent, false)
}

export function trackRedirectClient(redirected: boolean): void {
  if (typeof window === 'undefined') {
    return
  }

  const userAgent = navigator.userAgent

  // Use a non-blocking approach for client-side tracking
  // This prevents the redirect from being delayed by tracking failures
  trackRedirect(userAgent, redirected).catch((error) => {
    console.warn('Background tracking failed (non-critical):', error)
  })
}
