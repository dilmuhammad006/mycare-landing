import type { Metadata, Viewport } from 'next'
import type { PropsWithChildren } from 'react'
import { AntdRegistry } from '@ant-design/nextjs-registry'
import { Layout } from '@app/layouts'
import { ThemeProvider } from '@app/providers'
import { GoogleAnalytics } from '@shared/components/GoogleAnalytics'

import { NextIntlClientProvider } from 'next-intl'
import { Anton, Oswald, Readex_Pro, Sora } from 'next/font/google'
import localFont from 'next/font/local'
import { Toaster } from 'react-hot-toast'

import '@styles/globals.css'

const BASE_URL = 'https://mycare.uz'
const LOCALES = ['uz', 'ru', 'en'] as const
type Locale = (typeof LOCALES)[number]

const inter = localFont({
  src: [
    {
      path: '../../../public/fonts/inter-v19-cyrillic_latin-regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../../public/fonts/inter-v19-cyrillic_latin-500.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../../public/fonts/inter-v19-cyrillic_latin-600.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../../../public/fonts/inter-v20-cyrillic_latin-700.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-inter',
  display: 'swap',
})
const manrope = localFont({
  src: [
    {
      path: '../../../public/fonts/manrope-v20-cyrillic_latin-regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../../public/fonts/manrope-v20-cyrillic_latin-500.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../../public/fonts/manrope-v20-cyrillic_latin-600.woff2',
      weight: '600',
      style: 'normal',
    },
  ],
  variable: '--font-manrope',
  display: 'swap',
})
// No size-adjusted Arial fallback: it has Cyrillic glyphs and would win over Oswald below
const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton-face',
  display: 'swap',
  adjustFontFallback: false,
  fallback: [],
})
// Anton has no Cyrillic; `font-anton` falls back to Oswald Bold for those glyphs
const oswald = Oswald({
  weight: '700',
  subsets: ['cyrillic', 'cyrillic-ext'],
  variable: '--font-oswald',
  display: 'swap',
})
// Only the services page "MyCare" watermark uses it
const readex = Readex_Pro({
  weight: '500',
  subsets: ['latin'],
  variable: '--font-readex',
  display: 'swap',
})
const sora = Sora({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-sora',
  display: 'swap',
})

const metadataByLocale: Record<
  Locale,
  {
    title: string
    description: string
    ogLocale: string
  }
> = {
  uz: {
    title: 'MyCare - Tibbiy yordam, hamshira va enaga xizmati | Toshkent',
    description:
      'MyCare - Toshkentda uyga shifokor chaqirish, hamshira, enaga, ukol va tomchi qo‘yish xizmatlari. 24/7 professional tibbiy yordam.',
    ogLocale: 'uz_UZ',
  },
  ru: {
    title: 'MyCare - Медицинская помощь, медсестра и няня | Ташкент',
    description:
      'MyCare - Вызов врача на дом, услуги медсестры, няни, уколы и капельницы в Ташкенте. Профессиональная медицинская помощь 24/7.',
    ogLocale: 'ru_RU',
  },
  en: {
    title: 'MyCare - Home medical care, nurses and nanny services | Tashkent',
    description:
      'MyCare provides home doctor visits, nurses, nanny services, injections and IV drip support in Tashkent. Available 24/7.',
    ogLocale: 'en_EN',
  },
}

const keywordsByLocale: Record<Locale, string[]> = {
  uz: [
    'MyCare',
    'hamshira',
    'uyda hamshira',
    'uyga hamshira chaqirish',
    'uyga shifokor chaqirish',
    'enaga xizmati',
    'ukol',
    'kapelnitsa',
    'tibbiy yordam Toshkent',
    'uyda ukol qildirish',
    'tarbiyachi',
    'online konsultatsiya',
    'tibbiy xizmat',
  ],
  ru: [
    'MyCare',
    'медсестра',
    'медсестра на дому',
    'вызов врача на дом',
    'няня Ташкент',
    'укол на дому',
    'капельница на дому',
    'медицинские услуги Ташкент',
    'онлайн консультация врача',
    'сиделка',
    'воспитатель на дому',
  ],
  en: [
    'MyCare',
    'nurse home service Tashkent',
    'home doctor visit',
    'nanny service Tashkent',
    'home injection service',
    'IV drip at home',
    'online doctor consultation Uzbekistan',
    'home medical care',
    'healthcare Tashkent',
    'caregiver service',
  ],
}

function getSafeLocale(locale: string): Locale {
  return LOCALES.includes(locale as Locale) ? (locale as Locale) : 'uz'
}

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await props.params
  const safeLocale = getSafeLocale(locale)
  const current = metadataByLocale[safeLocale]

  return {
    metadataBase: new URL(BASE_URL),
    title: {
      default: current.title,
      template: '%s | MyCare',
    },
    description: current.description,
    keywords: keywordsByLocale[safeLocale],
    authors: [{ name: 'MyCare Team', url: BASE_URL }],
    creator: 'MyCare',
    publisher: 'MyCare Healthcare Services',
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        'index': true,
        'follow': true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    alternates: {
      canonical: `${BASE_URL}/${safeLocale}`,
      languages: {
        'uz': `${BASE_URL}/uz`,
        'ru': `${BASE_URL}/ru`,
        'en': `${BASE_URL}/en`,
        'x-default': `${BASE_URL}/uz`,
      },
    },
    openGraph: {
      type: 'website',
      locale: current.ogLocale,
      alternateLocale: ['uz_UZ', 'ru_RU', 'en_US'].filter(item => item !== current.ogLocale),
      url: `${BASE_URL}/${safeLocale}`,
      siteName: 'MyCare',
      title: current.title,
      description: current.description,
      images: [
        {
          url: `${BASE_URL}/images/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: 'MyCare',
          type: 'image/jpeg',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: current.title,
      description: current.description,
      images: [`${BASE_URL}/images/og-image.jpg`],
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },

        { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
        { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },

        { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
        { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
      ],
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
      shortcut: '/favicon.ico',
    },
    manifest: '/manifest.json',
    other: {
      'mobile-web-app-capable': 'yes',
      'apple-mobile-web-app-capable': 'yes',
      'apple-mobile-web-app-status-bar-style': 'default',
      'apple-mobile-web-app-title': 'MyCare',
      'application-name': 'MyCare',
      'theme-color': '#2563eb',
    },
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f0f0f' },
  ],
  colorScheme: 'light dark',
}

// Escape '<' so the JSON can't close the <script> tag early
function toJsonLd(schema: object) {
  return JSON.stringify(schema).replace(/</g, '\\u003c')
}

function getSchemas(locale: Locale) {
  const orgDescriptions: Record<Locale, string> = {
    uz: 'Toshkentda 24/7 tibbiy yordam: uyga shifokor, hamshira va enaga xizmati.',
    ru: 'Медицинская помощь в Ташкенте 24/7: врач на дом, медсестра и няня.',
    en: '24/7 home medical care in Tashkent: doctor visits, nurses and nanny services.',
  }

  const breadcrumbNames: Record<Locale, string> = {
    uz: 'Bosh sahifa',
    ru: 'Главная',
    en: 'Home',
  }

  return {
    organizationSchema: {
      '@context': 'https://schema.org',
      '@type': 'MedicalBusiness',
      '@id': `${BASE_URL}/#organization`,
      'name': 'MyCare',
      'url': BASE_URL,
      'logo': {
        '@type': 'ImageObject',
        'url': `${BASE_URL}/images/logo.svg`,
      },
      'image': `${BASE_URL}/images/og-image.jpg`,
      'description': orgDescriptions[locale],
      'telephone': '+998335156633',
      'email': 'info@mycare.uz',
      'address': {
        '@type': 'PostalAddress',
        'addressLocality': 'Toshkent',
        'addressCountry': 'UZ',
      },
      'openingHoursSpecification': {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        'opens': '00:00',
        'closes': '23:59',
      },
      'areaServed': {
        '@type': 'City',
        'name': 'Toshkent',
      },
    },
    websiteSchema: {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${BASE_URL}/#website`,
      'url': BASE_URL,
      'name': 'MyCare',
      'publisher': {
        '@id': `${BASE_URL}/#organization`,
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        {
          '@type': 'ListItem',
          'position': 1,
          'name': breadcrumbNames[locale],
          'item': `${BASE_URL}/${locale}`,
        },
      ],
    },
    other: {
      'google-site-verification': 'l9AFR9zeV_gJFw-vGBrXjJ0sM04rCyB5HtswxH3dXLo',
    },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: PropsWithChildren<{
  params: Promise<{ locale: string }>
}>) {
  const { locale } = await params
  const safeLocale = getSafeLocale(locale)

  const messages = (await import(`../../../messages/${safeLocale}.json`)).default
  const schemas = getSchemas(safeLocale)

  return (
    <html lang={safeLocale} suppressHydrationWarning>
      <head>
        <meta
          name="google-site-verification"
          content="l9AFR9zeV_gJFw-vGBrXjJ0sM04rCyB5HtswxH3dXLo"
        />
        <meta name="facebook-domain-verification" content="azqfhelfb19s3f5x55wpsm9br1q1oh" />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml -- JSON-LD, '<' escaped
          dangerouslySetInnerHTML={{ __html: toJsonLd(schemas.organizationSchema) }}
        />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml -- JSON-LD, '<' escaped
          dangerouslySetInnerHTML={{ __html: toJsonLd(schemas.websiteSchema) }}
        />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml -- JSON-LD, '<' escaped
          dangerouslySetInnerHTML={{ __html: toJsonLd(schemas.breadcrumbSchema) }}
        />
      </head>

      <body
        className={[
          inter.variable,
          manrope.variable,
          sora.variable,
          anton.variable,
          oswald.variable,
          readex.variable,
        ].join(' ')}
      >
        <GoogleAnalytics />
        <NextIntlClientProvider locale={safeLocale} messages={messages} key={safeLocale}>
          <ThemeProvider>
            <AntdRegistry>
              <Layout>{children}</Layout>
              <Toaster />
            </AntdRegistry>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
