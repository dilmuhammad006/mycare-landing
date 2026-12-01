import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { AboutAdvantages, AboutCompare, AboutFeatures, AboutHero, AboutJoin, AboutQuote, AboutServices } from '../../../modules/about'
import { FAQ } from '../../../modules/home/FAQ'

const BASE_URL = 'https://mycare.uz'
const locales = ['uz', 'ru', 'en'] as const

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata.about' })

  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `${BASE_URL}/${locale}/about`,
      languages: {
        ...Object.fromEntries(
          locales.map(l => [l, `${BASE_URL}/${l}/about`]),
        ),
        'x-default': `${BASE_URL}/uz/about`,
      },
    },
    openGraph: {
      title: t('title'),
      description: t('description'),
      url: `${BASE_URL}/${locale}/about`,
      siteName: 'MyCare',
      type: 'website',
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
      title: t('title'),
      description: t('description'),
      images: [`${BASE_URL}/images/og-image.jpg`],
    },
  }
}

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutServices />
      <AboutAdvantages />
      <AboutJoin />
      <AboutQuote />
      <AboutFeatures />
      <AboutCompare />
      <FAQ />
    </>
  )
}
