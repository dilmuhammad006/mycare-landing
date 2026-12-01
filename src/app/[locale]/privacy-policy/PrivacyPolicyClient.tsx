'use client'

import axios from 'axios'
import DOMPurify from 'dompurify'
import { useLocale } from 'next-intl'
import React, { useEffect, useState } from 'react'
import { env } from 'src/env'

const BASE_URL = env.NEXT_PUBLIC_PRIVACY_URL

const PrivacyPolicyClient = () => {
  const locale = useLocale()
  const [data, setData] = useState<any>()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(BASE_URL, {
          params: {
            doc_type: 'user_register',
            language: locale,
          },
        })
        setData(res.data)
      }
      catch (err: any) {
        console.error(err)
        setError('Ma\'lumotlarni yuklab bo\'lmadi. Iltimos, keyinroq urinib ko\'ring.')
      }
      finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [locale])

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-dashed border-[#30dbc7]"></div>
      </div>
    )
  }

  if (error) {
    return <div className="py-10 text-center text-red-500">{error}</div>
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      {/* eslint-disable-next-line react-dom/no-dangerously-set-innerhtml -- backend HTML, sanitized with DOMPurify */}
      <div className="prose min-w-fit" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(data?.content || '') }} />
    </div>
  )
}

export default PrivacyPolicyClient
