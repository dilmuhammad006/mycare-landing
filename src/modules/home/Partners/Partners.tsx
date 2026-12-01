'use client'

import { RevealGroup } from '@shared/components/RevealGroup'
import axios from 'axios'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { env } from 'src/env'

interface Partner {
  id: number
  name: string
  logo: string
  website_url?: string
}

export const Partners = () => {
  const t = useTranslations('partners')
  const [partners, setPartners] = useState<Partner[] | []>([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get<Partner[]>(
          `${env.NEXT_PUBLIC_API_URL}/knowledge_base/landing/public/partners/`,
        )
        setPartners(Array.isArray(res.data) ? res.data : [])
      }
      catch (err: any) {
        console.error(err)
      }
    }

    fetchData()
  }, [])

  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-12 pr-12 md:gap-[72px] md:pr-[72px]"
    >
      {partners?.map(item => (
        <li
          key={item.id}
          className={`
            flex items-center gap-4 text-[20px] font-bold whitespace-nowrap text-[#8D95A5]
            md:gap-6 md:text-[24px]
          `}
        >
          <span className="size-12 shrink-0">
            <img src={item.logo} alt="" className="size-full object-contain" />
          </span>
          {item.name}
        </li>
      ))}
    </ul>
  )

  return (
    <RevealGroup
      as="section"
      aria-labelledby="partners-title"
      className="bg-white py-12 md:py-20"
      distance={24}
      stagger={0.15}
    >
      <h2
        id="partners-title"
        data-reveal
        className={`
          mb-8 text-center text-[14px] font-medium tracking-[0.02em] text-[#4A5565] uppercase
          md:mb-12 md:text-[16px]
        `}
      >
        {t('title')}
      </h2>

      {/* Two identical rows slide by half their width, so the loop is seamless */}
      <div
        data-reveal
        className={`
          mx-auto flex max-w-[780px] overflow-hidden
          [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)]
        `}
      >
        {/* Keyframes live with the component (React hoists and dedupes this <style>) */}
        <style href="partners-marquee" precedence="default">
          {'@keyframes partners-marquee{to{transform:translate3d(-50%,0,0)}}'}
        </style>
        <div className="flex w-max animate-[partners-marquee_40s_linear_infinite] will-change-transform">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </RevealGroup>
  )
}
