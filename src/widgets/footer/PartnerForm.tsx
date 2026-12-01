'use client'

import type { FormEvent } from 'react'
import axios from 'axios'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { IMaskInput } from 'react-imask'
import { env } from 'src/env'
import { normalizePhoneNumber } from 'src/utils/normalizePhone'

// "Partner with MyCare" lead form: a single Uzbek phone number
export const PartnerForm = () => {
  const t = useTranslations('footer.partner')
  const [phone, setPhone] = useState('')
  const [sending, setSending] = useState(false)

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const digits = normalizePhoneNumber(phone)
    if (digits?.length !== 9) {
      toast.error(t('invalid'))
      return
    }

    setSending(true)
    try {
      await axios.post(env.NEXT_PUBLIC_PARTNER_URL, { phone_number: `+998${digits}` })
      setPhone('')
      toast.success(t('success'))
    }
    catch (error) {
      console.error(error)
      toast.error(t('error'))
    }
    finally {
      setSending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <p className="mb-8 text-[14px] leading-5 font-medium tracking-[-0.42px] text-white md:mb-10">
        {t('title')}
        <br />
        {t('description')}
      </p>

      <label className="mb-4 flex items-center gap-2 border-b border-white/15 pb-3 focus-within:border-white/50">
        <span className="sr-only">{t('placeholder')}</span>
        {phone && <span className="text-[20px] leading-7 text-white">+998</span>}
        <IMaskInput
          mask="00 000 00 00"
          value={phone}
          onAccept={value => setPhone(value)}
          placeholder={t('placeholder')}
          inputMode="tel"
          autoComplete="tel-national"
          className={`
            w-full bg-transparent text-[20px] leading-7 tracking-[-0.6px] text-white outline-none
            placeholder:text-[#8F8F8F]
          `}
        />
      </label>

      <button
        type="submit"
        disabled={sending}
        className={`
          h-12 w-full rounded-full border border-white/15 text-[12px] font-semibold tracking-[-0.24px] text-white
          uppercase transition duration-300
          hover:border-white hover:bg-white hover:text-[#0A0A0A]
          disabled:opacity-60
        `}
      >
        {t('submit')}
      </button>
    </form>
  )
}
