import { PageHero } from '@shared/components/PageHero'
import { useTranslations } from 'next-intl'

export const ReviewsHero = () => {
  const t = useTranslations('reviewsPage')
  return (
    <PageHero
      id="reviews-page-title"
      eyebrow={t('eyebrow')}
      title={t('title')}
      description={t('description')}
      descriptionClassName="max-w-[300px] md:max-w-[260px]"
    />
  )
}
