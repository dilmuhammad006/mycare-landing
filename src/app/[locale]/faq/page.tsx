import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { FaqHero } from '../../../modules/faq'
import { FAQ } from '../../../modules/home/FAQ'

const BASE_URL = 'https://mycare.uz'
const locales = ['uz', 'ru', 'en'] as const

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata.faq' })

  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `${BASE_URL}/${locale}/faq`,
      languages: {
        ...Object.fromEntries(
          locales.map(l => [l, `${BASE_URL}/${l}/faq`]),
        ),
        'x-default': `${BASE_URL}/uz/faq`,
      },
    },
    openGraph: {
      title: t('title'),
      description: t('description'),
      url: `${BASE_URL}/${locale}/faq`,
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

// Escape '<' so the JSON can't close the <script> tag early
function toJsonLd(schema: object) {
  return JSON.stringify(schema).replace(/</g, '\\u003c')
}

export default async function FAQPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'faq' })
  const questions = t.raw('questions') as Array<{ question: string, answer: string }>

  // Lets search engines show the questions as rich results
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': questions.map(item => ({
      '@type': 'Question',
      'name': item.question,
      'acceptedAnswer': { '@type': 'Answer', 'text': item.answer.replace(/<\/?b>/g, '') },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml -- JSON-LD, '<' escaped
        dangerouslySetInnerHTML={{ __html: toJsonLd(schema) }}
      />
      <FaqHero />
      <FAQ />
    </>
  )
}
