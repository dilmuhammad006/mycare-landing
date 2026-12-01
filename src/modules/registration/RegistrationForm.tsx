'use client'

import type { ReactNode } from 'react'
import type { RegistrationKind, RegistrationValues } from './config'
import { Map, Placemark, YMaps } from '@pbe/react-yandex-maps'
import { TimePicker } from 'antd'
import axios from 'axios'
import dayjs from 'dayjs'
import { CloudUpload, LocateFixed, X } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useRef } from 'react'
import { Controller, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { IMaskInput } from 'react-imask'
import { cn } from 'src/utils/cn'
import { useFilePreview } from 'src/utils/useFilePreview'
import { isFullUzPhone, REGISTRATION_API } from './config'

const TASHKENT = [41.311081, 69.240562]
const TIME_FORMAT = 'HH:mm'

const DEFAULTS: RegistrationValues = {
  name: '',
  address: '',
  phone: '',
  phone2: '',
  openTime: '09:00',
  closeTime: '20:00',
  is24Hours: false,
  coords: TASHKENT,
  logo: null,
}

const box = (invalid?: boolean) => cn(
  `flex h-12 w-full items-center gap-2 rounded-xl border bg-white px-4 transition-colors focus-within:border-[#0F1115]`,
  invalid ? 'border-red-500' : 'border-[#E5EAF0]',
)
const input = `
  font-inter w-full min-w-0 bg-transparent text-[15px] text-[#0F1115] outline-none
  placeholder:text-[#98A2B3]
  disabled:text-[#98A2B3]
`

const Field = ({ label, className, children }: { label: string, className?: string, children: ReactNode }) => (
  <label className={cn('block', className)}>
    <span className="font-inter mb-2 block text-[12px] leading-4 font-medium tracking-[0.02em] text-[#323745] uppercase">
      {label}
    </span>
    {children}
  </label>
)

const LogoUpload = ({ value, onChange, title, hint, removeLabel }: {
  value: File | null
  onChange: (file: File | null) => void
  title: string
  hint: string
  removeLabel: string
}) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const preview = useFilePreview(value)

  return (
    <div className="flex items-center gap-5">
      <div className="relative size-[88px] shrink-0">
        <label className={`
          hover:border-primary
          flex size-full cursor-pointer items-center justify-center overflow-hidden rounded-full border border-dashed
          border-[#D0D5DD] bg-[#F9FAFB] text-[#50576B] transition-colors
        `}
        >
          <span className="sr-only">{title}</span>
          {preview
            ? <img src={preview} alt="" className="size-full object-cover" />
            : <CloudUpload aria-hidden size={22} />}
          <input
            ref={inputRef}
            type="file"
            accept="image/png,image/jpeg"
            hidden
            onChange={e => onChange(e.target.files?.[0] ?? null)}
          />
        </label>
        {preview && (
          <button
            type="button"
            aria-label={removeLabel}
            onClick={() => {
              onChange(null)
              if (inputRef.current) {
                inputRef.current.value = ''
              }
            }}
            className={`
              absolute top-0 right-0 flex size-6 cursor-pointer items-center justify-center rounded-full border
              border-[#E5EAF0] bg-white text-[#50576B]
            `}
          >
            <X size={12} />
          </button>
        )}
      </div>
      <div>
        <p className="font-inter mb-1 text-[14px] leading-5 font-medium text-[#0F1115]">{title}</p>
        <p className="font-inter text-[12px] leading-4 text-[#838B9E]">{hint}</p>
      </div>
    </div>
  )
}

export const RegistrationForm = ({ kind }: { kind: RegistrationKind }) => {
  const t = useTranslations('registration.form')
  const tKind = useTranslations(`registration.kinds.${kind}`)
  const mapRef = useRef<any>(null)

  const { control, register, handleSubmit, watch, setValue, reset, formState: { errors, isSubmitting } } = useForm<RegistrationValues>({
    defaultValues: DEFAULTS,
  })
  const is24Hours = watch('is24Hours')
  const coords = watch('coords')

  const onSubmit = async (values: RegistrationValues) => {
    const api = REGISTRATION_API[kind]
    try {
      await axios.post(api.url, api.payload(values), { headers: { 'Content-Type': 'multipart/form-data' } })
      toast.success(t('success'))
      reset(DEFAULTS)
    }
    catch (error: any) {
      console.error(error)
      toast.error(error?.response?.data?.detail || t('error'))
    }
  }

  const locate = () => {
    if (!('geolocation' in navigator)) {
      toast.error(t('error'))
      return
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords: c }) => {
        const next = [c.latitude, c.longitude]
        setValue('coords', next)
        mapRef.current?.setCenter(next, 16, { duration: 500 })
      },
      (error) => {
        console.error(error)
        toast.error(t('error'))
      },
      { enableHighAccuracy: true, timeout: 10000 },
    )
  }

  const timeField = (name: 'openTime' | 'closeTime') => (
    <Controller
      control={control}
      name={name}
      rules={{ required: !is24Hours }}
      render={({ field }) => (
        <div className={box(!!errors[name])}>
          <TimePicker
            value={field.value ? dayjs(field.value, TIME_FORMAT) : null}
            onChange={value => field.onChange(value ? value.format(TIME_FORMAT) : '')}
            format={TIME_FORMAT}
            minuteStep={10}
            showNow={false}
            allowClear={false}
            disabled={is24Hours}
            inputReadOnly
            needConfirm={false}
            suffixIcon={null}
            variant="borderless"
            className="font-inter w-full p-0! text-[15px]!"
          />
        </div>
      )}
    />
  )

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      <div>
        <h1 className={`
          font-inter mb-2 text-[28px] leading-9 font-bold tracking-[-0.04em] text-[#0F1115]
          md:text-[32px] md:leading-10
        `}
        >
          {tKind('title')}
        </h1>
        <p className="font-inter text-[14px] leading-5 tracking-[-0.42px] text-[#50576B]">{t('subtitle')}</p>
      </div>

      <Controller
        control={control}
        name="logo"
        render={({ field }) => (
          <LogoUpload
            value={field.value}
            onChange={field.onChange}
            title={tKind('logo')}
            hint={t('logoHint')}
            removeLabel={t('removeLogo')}
          />
        )}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={tKind('name')}>
          <div className={box(!!errors.name)}>
            <input {...register('name', { required: true })} placeholder={tKind('namePlaceholder')} className={input} />
          </div>
        </Field>

        <Field label={t('address')}>
          <div className={box(!!errors.address)}>
            <input {...register('address', { required: true })} placeholder={t('addressPlaceholder')} className={input} />
          </div>
        </Field>

        {(['phone', 'phone2'] as const).map(name => (
          <Field key={name} label={t(name)}>
            <Controller
              control={control}
              name={name}
              rules={name === 'phone'
                ? { validate: isFullUzPhone }
                : { validate: value => !value || isFullUzPhone(value) }}
              render={({ field }) => (
                <div className={box(!!errors[name])}>
                  <span className="font-inter text-[15px] text-[#0F1115]">+998</span>
                  <IMaskInput
                    mask="(00) 000-00-00"
                    value={field.value ?? ''}
                    onAccept={value => field.onChange(value)}
                    placeholder={name === 'phone' ? '(90) 123-45-67' : '(90) 765-43-21'}
                    inputMode="tel"
                    className={input}
                  />
                </div>
              )}
            />
          </Field>
        ))}

        <Field label={t('openTime')}>{timeField('openTime')}</Field>
        <Field label={t('closeTime')}>{timeField('closeTime')}</Field>
      </div>

      <Controller
        control={control}
        name="is24Hours"
        render={({ field }) => (
          <button
            type="button"
            role="switch"
            aria-checked={field.value}
            onClick={() => field.onChange(!field.value)}
            className="font-inter flex w-fit cursor-pointer items-center gap-3 text-[14px] font-medium text-[#0F1115]"
          >
            <span className={cn(
              'relative h-6 w-11 shrink-0 rounded-full transition-colors',
              field.value ? 'bg-[#16835B]' : 'bg-[#D0D5DD]',
            )}
            >
              <span className={cn(
                'absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow transition-transform',
                field.value && 'translate-x-5',
              )}
              />
            </span>
            {tKind('is24')}
          </button>
        )}
      />

      <div>
        <p className="font-inter mb-2 text-[12px] leading-4 font-medium tracking-[0.02em] text-[#323745] uppercase">
          {t('map')}
        </p>
        <div className="relative h-[150px] overflow-hidden rounded-xl border border-[#E5EAF0]">
          <YMaps query={{ lang: 'en_US' }}>
            <Map
              instanceRef={mapRef}
              defaultState={{ center: TASHKENT, zoom: 12 }}
              width="100%"
              height="100%"
              onClick={(e: any) => setValue('coords', e.get('coords'))}
            >
              <Placemark geometry={coords} />
            </Map>
          </YMaps>
          <button
            type="button"
            onClick={locate}
            aria-label={t('myLocation')}
            className={`
              bg-primary absolute top-3 right-3 z-10 flex size-9 cursor-pointer items-center justify-center rounded-lg
              text-white shadow-md transition
              hover:opacity-90
            `}
          >
            <LocateFixed size={18} />
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className={`
          bg-primary font-inter h-14 w-full cursor-pointer rounded-full text-[16px] font-medium text-white transition
          hover:opacity-90
          disabled:opacity-60
        `}
      >
        {t('submit')}
      </button>
    </form>
  )
}
