import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { Highlights } from '../../../modules/home/Highlights'
import { ReviewsHero, ReviewStories } from '../../../modules/reviews'

const BASE_URL = 'https://mycare.uz'
const locales = ['uz', 'ru', 'en'] as const

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata.reviews' })

  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `${BASE_URL}/${locale}/reviews`,
      languages: {
        ...Object.fromEntries(
          locales.map(l => [l, `${BASE_URL}/${l}/reviews`]),
        ),
        'x-default': `${BASE_URL}/uz/reviews`,
      },
    },
    openGraph: {
      title: t('title'),
      description: t('description'),
      url: `${BASE_URL}/${locale}/reviews`,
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

export default function ReviewsPage() {
  return (
    <>
      <ReviewsHero />
      <Highlights staticOnMobile />
      <ReviewStories />
    </>
  )
}
