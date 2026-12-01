import { PageHero } from '@shared/components/PageHero'
import { useTranslations } from 'next-intl'

export const ServicesHero = () => {
  const t = useTranslations('servicesPage.hero')
  return (
    <PageHero
      id="services-page-title"
      eyebrow={t('eyebrow')}
      title={t('title')}
      description={t('description')}
      descriptionClassName="md:max-w-[500px]"
    />
  )
}
