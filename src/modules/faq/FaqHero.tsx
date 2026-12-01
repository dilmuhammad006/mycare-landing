import { PageHero } from '@shared/components/PageHero'
import { useTranslations } from 'next-intl'

export const FaqHero = () => {
  const t = useTranslations('faqPage')
  return <PageHero id="faq-page-title" eyebrow={t('eyebrow')} title={t('title')} description={t('description')} />
}
