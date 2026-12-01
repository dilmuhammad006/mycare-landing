'use client'

import type { RegistrationKind } from './config'
import type { Place } from './places'
import { Building2, Clock, MapPin, Phone, Star } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { cn } from 'src/utils/cn'
import { REGISTRATION_KINDS } from './config'
import { usePlaces, useUserCoords } from './places'

const meta = 'font-inter flex items-center gap-1.5 text-[12px] leading-4 text-[#50576B]'

const Photo = ({ place, className }: { place: Place, className: string }) => (
  <div
    className={cn(
      'flex shrink-0 items-center justify-center overflow-hidden bg-[#E9EEF0] text-[#98A2B3]',
      className,
    )}
  >
    {place.image
      ? (
          <img src={place.image} alt="" className="size-full object-cover" />
        )
      : (
          <Building2 aria-hidden size={28} strokeWidth={1.5} />
        )}
  </div>
)

const Rating = ({ value, className }: { value?: number, className?: string }) =>
  value != null && (
    <span
      className={cn(
        'font-inter flex shrink-0 items-center gap-1 text-[14px] font-semibold text-[#0F1115]',
        className,
      )}
    >
      <Star aria-hidden size={14} className="fill-[#FDB022] text-[#FDB022]" />
      {value.toFixed(1)}
    </span>
  )

const useHoursLabel = () => {
  const t = useTranslations('registration.list')
  return (place: Place) => (place.is24Hours ? t('allDay') : (place.hours ?? t('hours')))
}
// Desktop card, one look per page kind (as in the designs)
const DesktopCard = ({ kind, place }: { kind: RegistrationKind, place: Place }) => {
  const t = useTranslations('registration.list')
  const hours = useHoursLabel()

  if (kind === 'pharmacy') {
    return (
      <article className="flex gap-5 rounded-3xl bg-[#F6F8F9] p-4">
        <Photo place={place} className="size-[72px] rounded-xl" />
        <div className="min-w-0 flex-1">
          <div className="mb-3 flex items-start justify-between gap-3">
            <h3 className="font-inter truncate text-[20px] leading-7 font-bold tracking-[-0.04em] text-[#0F1115]">
              {place.name}
            </h3>
            <span className="font-inter text-primary rounded-md bg-[#E6F8F6] px-2 py-1 text-[12px] font-semibold">
              {place.distance ?? t('near')}
            </span>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <span className={meta}>
              <MapPin aria-hidden size={16} className="text-primary" />
              {place.address}
            </span>
            <span className={meta}>
              <Phone aria-hidden size={16} className="text-primary" />
              {t('inApp')}
            </span>
            <span className={meta}>
              <Clock aria-hidden size={16} className="text-primary" />
              {hours(place)}
            </span>
          </div>
        </div>
      </article>
    )
  }

  if (kind === 'laboratory') {
    const labMeta = 'font-inter flex items-center gap-2 text-[14px] leading-5 text-[#323745]'
    return (
      <article
        className={`
          flex gap-6 rounded-[32px] bg-[#F7F8F9] p-5
          shadow-[0_57px_29px_-4px_rgba(44,45,48,0.01),0_35px_18px_-3px_rgba(44,45,48,0.01),0_16px_16px_-3px_rgba(44,45,48,0.03),0_4px_8px_-2px_rgba(44,45,48,0.04)]
        `}
      >
        <Photo place={place} className="size-[133px] rounded-2xl" />
        <div className="min-w-0 flex-1">
          <div className="mb-4 flex items-start justify-between gap-3">
            <h3 className="font-inter text-[24px] leading-[30px] font-bold tracking-[-0.04em] text-[#0F1115]">
              {place.name}
            </h3>
            <span className="flex shrink-0 items-center gap-2 pt-1">
              <Rating value={place.rating} className="text-[16px]" />
              <span className="font-inter text-[16px] text-[#838B9E]">{t('infoInApp')}</span>
            </span>
          </div>
          <div className="mb-4 flex flex-wrap gap-x-7 gap-y-2">
            <span className={labMeta}>
              <MapPin aria-hidden size={20} className="text-primary" />
              {place.address}
            </span>
            <span className={labMeta}>
              <Phone aria-hidden size={20} className="text-primary" />
              {t('inApp')}
            </span>
            <span className={labMeta}>
              <Clock aria-hidden size={20} className="text-primary" />
              {hours(place)}
            </span>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="flex gap-5 rounded-3xl bg-[#F6F8F9] p-3">
      <Photo place={place} className="size-[106px] rounded-xl" />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="mb-2 flex items-start justify-between gap-3">
          <h3 className="font-inter truncate text-[16px] leading-6 font-bold tracking-[-0.03em] text-[#0F1115]">
            {place.name}
          </h3>
          <Rating value={place.rating} />
        </div>
        <span className={cn(meta, 'mb-1')}>
          <MapPin aria-hidden size={14} />
          {place.address}
        </span>
        <span className={meta}>
          <Clock aria-hidden size={14} />
          {t('inApp')}
        </span>
        <div className="mt-auto flex items-end justify-between gap-3 pt-2">
          <span className="font-inter text-primary text-[13px] font-semibold">
            {place.distance ?? t('near')}
          </span>
        </div>
      </div>
    </article>
  )
}

// Phone card: same compact look for every kind
const MobileCard = ({ place }: { place: Place }) => {
  const t = useTranslations('registration.list')
  const hours = useHoursLabel()
  return (
    <article className="flex gap-3 rounded-2xl bg-[#F6F8F9] p-2.5">
      <Photo place={place} className="size-16 rounded-xl" />
      <div className="min-w-0 flex-1 py-0.5">
        <div className="mb-1 flex items-start justify-between gap-2">
          <h3 className="font-inter truncate text-[14px] leading-5 font-semibold text-[#0F1115]">
            {place.name}
          </h3>
          <Rating value={place.rating} />
        </div>
        <span className={cn(meta, 'mb-1 truncate')}>
          <MapPin aria-hidden size={12} className="shrink-0" />
          {place.address}
        </span>
        <span className={cn(meta, 'text-primary')}>
          <Clock aria-hidden size={12} />
          {hours(place)}
          {place.distance && (
            <>
              <span aria-hidden className="size-[3px] rounded-full bg-current" />
              {t('away', { distance: place.distance })}
            </>
          )}
        </span>
      </div>
    </article>
  )
}

// Skeleton rows while loading, a note when the list is empty
const ListState = ({ places, rowClassName }: { places: Place[] | null, rowClassName: string }) => {
  const t = useTranslations('registration.list')
  if (!places) {
    return Array.from({ length: 3 }, (_, i) => (
      <li key={i} aria-hidden className={cn('animate-pulse bg-[#F6F8F9]', rowClassName)} />
    ))
  }
  if (!places.length) {
    return <li className="font-inter py-10 text-center text-[14px] text-[#838B9E]">{t('empty')}</li>
  }
  return null
}

// Nearby places beside the form. Desktop lists the page's own kind; phones can switch kinds with the bottom tabs.
export const PlacesPanel = ({ kind }: { kind: RegistrationKind }) => {
  const t = useTranslations('registration.list')
  const [mobileKind, setMobileKind] = useState(kind)
  const coords = useUserCoords()
  const places = usePlaces(kind, coords)
  const mobilePlaces = usePlaces(mobileKind, coords)

  return (
    <aside aria-label={t('label')}>
      <ul aria-busy={!places} className="hidden flex-col gap-4 lg:flex">
        <ListState places={places} rowClassName="h-[130px] rounded-3xl" />
        {places?.map(place => (
          <li key={place.id}>
            <DesktopCard kind={kind} place={place} />
          </li>
        ))}
      </ul>

      <div className="lg:hidden">
        <ul aria-busy={!mobilePlaces} className="flex flex-col gap-3 pb-4">
          <ListState places={mobilePlaces} rowClassName="h-[84px] rounded-2xl" />
          {mobilePlaces?.map(place => (
            <li key={place.id}>
              <MobileCard place={place} />
            </li>
          ))}
        </ul>
        <div
          role="tablist"
          aria-label={t('label')}
          className={`
            sticky bottom-4 mx-auto flex w-fit gap-1 rounded-full bg-white p-1 shadow-[0_8px_24px_rgba(15,17,21,0.12)]
          `}
        >
          {REGISTRATION_KINDS.map(item => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={item === mobileKind}
              onClick={() => setMobileKind(item)}
              className={cn(
                'font-inter h-9 cursor-pointer rounded-full px-3 text-[13px] font-medium transition-colors',
                item === mobileKind ? 'bg-primary text-white' : 'text-[#0F1115]',
              )}
            >
              {t(`tabs.${item}`)}
            </button>
          ))}
        </div>
      </div>
    </aside>
  )
}
