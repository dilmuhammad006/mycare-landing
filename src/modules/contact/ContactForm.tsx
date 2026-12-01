'use client'

import type { FormEvent, ReactNode } from 'react'
import axios from 'axios'
import { AtSign, ChevronDown, ClipboardList, MessageSquareText, Send, User } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useState, useSyncExternalStore } from 'react'
import toast from 'react-hot-toast'
import { IMaskInput } from 'react-imask'
import { env } from 'src/env'
import { cn } from 'src/utils/cn'
import { normalizePhoneNumber } from 'src/utils/normalizePhone'

const field = `
  font-inter w-full bg-transparent text-[14px] leading-5 tracking-[-0.42px] text-[#0F1115] outline-none
  placeholder:text-[#838B9E]
`

// Pill-shaped white box with a leading icon (desktop only); the whole box is the label so clicking anywhere focuses the control
const Box = ({ icon, label, className, children }: { icon: ReactNode, label: string, className?: string, children: ReactNode }) => (
  <label
    className={cn(
      `flex gap-3 border border-[#E5EAF0] bg-white px-5 text-[#838B9E] transition-colors focus-within:border-[#0F1115]`,
      className,
    )}
  >
    <span className="sr-only">{label}</span>
    <span aria-hidden className="hidden shrink-0 lg:block">{icon}</span>
    {children}
  </label>
)

const desktopQuery = () => window.matchMedia('(min-width: 1024px)')
const subscribeDesktop = (onChange: () => void) => {
  const query = desktopQuery()
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

export const ContactForm = ({ services }: { services: string[] }) => {
  const t = useTranslations('contactPage.form')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [service, setService] = useState('')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  // Placeholders can't switch with CSS, so the textarea's follows the lg breakpoint here
  const isDesktop = useSyncExternalStore(subscribeDesktop, () => desktopQuery().matches, () => false)

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    // The mask keeps the +998 prefix, so a complete number is 12 digits
    const digits = normalizePhoneNumber(phone)
    if (digits?.length !== 12) {
      toast.error(t('invalidPhone'))
      return
    }

    setSending(true)
    try {
      await axios.post(env.NEXT_PUBLIC_CONTACT_URL, {
        full_name: name.trim(),
        phone_number: `+${digits}`,
        service,
        message: message.trim(),
      })
      setName('')
      setPhone('')
      setService('')
      setMessage('')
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
    <form onSubmit={handleSubmit} aria-label={t('title')} className="flex flex-col gap-4">
      <Box icon={<User size={16} />} label={t('name')} className="h-14 items-center rounded-full">
        <input
          required
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder={t('name')}
          autoComplete="name"
          className={field}
        />
      </Box>

      <Box icon={<AtSign size={16} />} label={t('phone')} className="h-14 items-center rounded-full">
        <IMaskInput
          required
          mask="+{998} 00 000 00 00"
          value={phone}
          onAccept={value => setPhone(value)}
          placeholder={t('phone')}
          inputMode="tel"
          autoComplete="tel"
          className={field}
        />
      </Box>

      <Box
        icon={<ClipboardList size={16} />}
        label={t('service')}
        className="relative h-14 items-center rounded-full"
      >
        <select
          required
          value={service}
          onChange={e => setService(e.target.value)}
          className={cn(field, 'cursor-pointer appearance-none pr-6', !service && 'text-[#838B9E]')}
        >
          <option value="" disabled>{t('service')}</option>
          {[...services, t('otherService')].map(item => (
            <option key={item} value={item} className="text-[#0F1115]">{item}</option>
          ))}
        </select>
        <ChevronDown aria-hidden size={16} className="pointer-events-none absolute right-5" />
      </Box>

      <Box
        icon={<MessageSquareText size={16} className="mt-0.5" />}
        label={t('message')}
        className="rounded-[28px] py-5"
      >
        <textarea
          required
          value={message}
          onChange={e => setMessage(e.target.value)}
          placeholder={isDesktop ? t('message') : t('messageMobile')}
          rows={5}
          className={cn(field, 'resize-none')}
        />
      </Box>

      <button
        type="submit"
        disabled={sending}
        className={`
          font-inter flex h-14 items-center justify-center gap-2 rounded-full bg-[#151619] text-[16px] font-medium
          tracking-[-0.42px] text-white transition duration-300
          hover:bg-[#262A2D]
          disabled:opacity-60
          lg:text-[14px]
        `}
      >
        <span className="lg:hidden">{t('submitMobile')}</span>
        <span className="hidden lg:inline">{t('submit')}</span>
        <Send aria-hidden size={14} className="hidden lg:block" />
      </button>
    </form>
  )
}
