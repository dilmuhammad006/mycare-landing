'use client'

import { RevealGroup } from '@shared/components/RevealGroup'
import { satoshi } from '@shared/fonts'
import axios from 'axios'
import { useLocale, useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { env } from 'src/env'
import { cn } from 'src/utils/cn'
import { CountUp } from './CountUp'

interface Service {
  id: number
  value: number
  title: {
    uz: string
    en: string
    ru: string
    uk: string
  }
  description: {
    uz: string
    en: string
    ru: string
    uk: string
  }
}
export const Stats = () => {
  const t = useTranslations('stats')
  const locale = useLocale() as 'uz' | 'en' | 'uk' | 'ru'

  const [stats, setStats] = useState<Service[]>([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          `${env.NEXT_PUBLIC_API_URL}/knowledge_base/landing/public/stats/`,
          { headers: { 'Accept-Language': locale } },
        )
        setStats(Array.isArray(res.data) ? res.data : [])
      }
      catch (err: any) {
        console.error(err)
      }
    }

    fetchData()
  }, [locale])

  const labelFont
    = useLocale() === 'ru'
      ? 'font-manrope font-semibold tracking-[-0.02em]'
      : cn(satoshi.className, `tracking-[-0.03em]`)

  return (
    <section aria-labelledby="stats-title" className="bg-white px-4 pb-16 md:pb-24">
      <h2 id="stats-title" className="sr-only">
        {t('title')}
      </h2>

      {/* 3 + 2 layout: the second row centres itself */}
      <RevealGroup as="ul" className="mx-auto flex max-w-[1136px] flex-wrap justify-center gap-4">
        {stats.map(stat => (
          <li
            key={stat.id}
            data-reveal
            className={`
              flex w-full flex-col gap-5 rounded-[32px] bg-[#F9FAFB] p-8
              md:w-[calc((100%-1rem)/2)] md:p-10
              lg:w-[calc((100%-2rem)/3)]
            `}
          >
            <div className="flex flex-col gap-2">
              <CountUp
                value={stat.value}
                className={cn(
                  satoshi.className,
                  `text-[40px] leading-[56px] tracking-[-0.05em] text-[#0F1115] md:text-[48px]`,
                )}
              />
              <h3 className={cn(labelFont, 'text-[20px] leading-7 text-[#697289]')}>
                {stat.title[locale]}
              </h3>
            </div>
            <p className="font-inter max-w-[288px] text-[14px] leading-5 tracking-[-0.03em] text-[#50576B]">
              {stat.description[locale]}
            </p>
          </li>
        ))}
      </RevealGroup>
    </section>
  )
}
