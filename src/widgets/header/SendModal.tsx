'use client'

import axios from 'axios'
import { Check, MapPin, Phone, SearchIcon, Send } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'
import React, { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { IMaskInput } from 'react-imask'
import { CustomModal } from 'src/components/modal/customModal'
import { env } from 'src/env'
import { cn } from 'src/utils/cn'
import { normalizePhoneNumber } from 'src/utils/normalizePhone'
import { useDebounce } from 'src/utils/useDebounce'

interface ModalProps {
  open: boolean
  onClose: () => void
}
const BASE_URL = env.NEXT_PUBLIC_LOCATION_URL
const VOTE_URL = env.NEXT_PUBLIC_VOTE_URL

export const SendModal = ({ open, onClose }: ModalProps) => {
  const locale = useLocale()
  const t = useTranslations('sendModal')

  const [selectedLocation, setSelectedLocation] = useState<string>('')
  const [data, setData] = useState<any[]>([])
  const [search, setSearch] = useState<string>('')
  const [phone, setPhone] = useState<string>('')
  const [success, setSuccess] = useState<boolean>(false)
  const [isPhoneCancelled, setIsPhoneCancelled] = useState<boolean>(false)
  const isVoted = typeof window !== 'undefined' ? localStorage.getItem('region') : null

  const debouncedSearch = useDebounce(search, 700)

  const filteredData = useMemo(() => {
    if (!debouncedSearch) {
      return data
    }

    const lowerCasedSearchDebounce = debouncedSearch.toLowerCase()

    return data.filter(
      el =>
        el.name_uz?.toLowerCase().includes(lowerCasedSearchDebounce)
        || el.name_ru?.toLowerCase().includes(lowerCasedSearchDebounce)
        || el.name_en?.toLowerCase().includes(lowerCasedSearchDebounce)
        || el.name_uk?.toLowerCase().includes(lowerCasedSearchDebounce),
    )
  }, [data, debouncedSearch])

  const founded = useMemo(
    () => data?.find(el => el.id === selectedLocation),
    [data, selectedLocation],
  )

  useEffect(() => {
    const fetchData = async () => {
      if (!isVoted && BASE_URL) {
        try {
          const res = await axios.get(BASE_URL, {
            params: {
              app_launched: false,
            },
          })
          setData(Array.isArray(res.data) ? res.data : [])
        }
        catch (err: any) {
          console.error(err)
        }
      }
    }

    fetchData()
  }, [isVoted])

  const handleSend = async () => {
    try {
      await axios.post(VOTE_URL, {
        region: selectedLocation,
        ...(phone && !isPhoneCancelled
          ? { phone_number: `+998${normalizePhoneNumber(phone)}` }
          : {}),
      })
      onClose()
      setPhone('')
      setSelectedLocation('')
      setSuccess(false)
      setIsPhoneCancelled(false)
      toast.success(t('toast.success'))
      if (founded && typeof window !== 'undefined') {
        localStorage.setItem('region', JSON.stringify(founded))
      }
    }
    catch (error) {
      console.error(error)
      toast.error(t('toast.error'))
    }
  }
  return (
    <CustomModal
      open={open}
      onClose={onClose}
      onSubmit={selectedLocation && success ? handleSend : undefined}
      className={cn('h-auto w-full max-w-[92vw] overflow-hidden rounded-3xl sm:w-170')}
      title={success ? t('title.thankYou') : isVoted ? '' : t('title.selectRegion')}
    >
      <div className="flex h-full w-full flex-col gap-2">
        {!isVoted && (
          <p className="text-center text-[14px] text-[#AFAFAF]">
            {success || isVoted ? t('subtitle.success') : t('subtitle.selectRegion')}
          </p>
        )}

        {isVoted && (
          <div className="flex h-auto w-full flex-col items-center rounded-xl">
            <Image src="/icons/voted_icon.webp" alt="success image" width={170} height={170} />
            <p className="text-[20px] font-semibold">{t('voted')}</p>
            <div
              onClick={onClose}
              className={`
                mt-6 flex h-14 w-full cursor-pointer items-center justify-center rounded-xl bg-[#F6F6F6] text-[18px]
                text-[#30D5C7]
              `}
            >
              {t('ok')}
            </div>
          </div>
        )}

        {success
          ? (
              <>
                <div className="flex w-full flex-col items-center gap-2 rounded-xl bg-[#D0FAE580] py-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D0FAE5]">
                    <Check color="#009966" />
                  </div>

                  <p className="text-[18px] font-bold text-[#0F172B]">
                    {founded?.[`name_${locale}`] || t('successCard.unknown')}
                  </p>

                  <p className="text-[14px] text-[#62748E]">{t('successCard.forRegionSuffix')}</p>
                </div>

                <p className="text-[16px] font-bold text-[#0F172B]">{t('notify.title')}</p>
                <p className="text-[14px] font-medium text-[#62748E]">{t('notify.desc')}</p>

                <div
                  className={`
                    flex w-full items-center gap-3 rounded-xl border border-[#EBEBEB] bg-[#F8FAFC] px-4 py-2
                    focus-within:border-[#30D5C7]
                  `}
                >
                  <Phone size={20} color="#90A1B9" />

                  <div className="flex items-center gap-1">
                    <p className="text-sm">+998</p>
                    <IMaskInput
                      mask="00 000 00 00"
                      value={phone || ''}
                      onAccept={value => setPhone(value)}
                      placeholder="99 999 99 99"
                      className="h-9 w-full border-none bg-transparent text-sm outline-none placeholder:text-gray-400"
                      inputMode="numeric"
                    />
                  </div>
                </div>

                <div className="flex w-full gap-4">
                  <div
                    onClick={() => {
                      setIsPhoneCancelled(true)
                      handleSend()
                    }}
                    className="flex w-full cursor-pointer items-center justify-center py-4 text-[#90A1B9]"
                  >
                    {t('actions.skip')}
                  </div>

                  <div
                    onClick={phone ? handleSend : undefined}
                    className={cn(
                      'flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl py-4 select-none',
                      phone
                        ? 'bg-[#30D5C7] text-white'
                        : 'cursor-not-allowed bg-[#DEDCDC] text-[#AFAFAF]',
                    )}
                  >
                    <Send />
                    <p>{t('actions.send')}</p>
                  </div>
                </div>
              </>
            )
          : (
              !isVoted && (
                <>
                  <div
                    className={`
                      flex w-full items-center gap-3 rounded-xl border border-[#EBEBEB] bg-white px-4 py-2
                      focus-within:border-[#30D5C7]
                    `}
                  >
                    <SearchIcon size={20} color="#30D5C7" />
                    <input
                      type="text"
                      placeholder={t('inputs.searchPlaceholder')}
                      className="h-9 w-full border-none text-sm outline-none placeholder:text-gray-400"
                      value={search || ''}
                      onChange={e => setSearch(e.target.value)}
                    />
                  </div>

                  <div
                    style={{
                      scrollbarWidth: 'none',
                      msOverflowStyle: 'none',
                    }}
                    className={`
                      no-scrollbar grid w-full grid-cols-1 items-start gap-2 overflow-y-auto
                      sm:h-[70vh] sm:max-h-70 sm:grid-cols-2
                    `}
                  >
                    {filteredData?.map(el => (
                      <div
                        key={el.id}
                        className={cn(
                          'flex w-full cursor-pointer items-center gap-4 rounded-2xl bg-[#F8FAFC] px-2 py-3',
                          selectedLocation === el.id && 'border border-[#30D5C7] bg-[#e0f9f7]',
                        )}
                        onClick={() => setSelectedLocation(el.id)}
                      >
                        <div
                          className={cn(
                            'flex h-10 w-10 items-center justify-center rounded-[14px] bg-white',
                            selectedLocation === el.id && 'bg-[#30D5C7]',
                          )}
                        >
                          <MapPin color={selectedLocation === el.id ? 'white' : '#90A1B9'} />
                        </div>

                        <p>{el?.[`name_${locale}`] || t('successCard.unknown')}</p>
                      </div>
                    ))}
                  </div>

                  <div
                    onClick={selectedLocation ? () => setSuccess(true) : undefined}
                    className={cn(
                      'mt-2 flex w-full items-center justify-center rounded-xl py-4 text-[18px] select-none',
                      selectedLocation
                        ? 'cursor-pointer bg-[#30D5C7] text-white'
                        : 'cursor-not-allowed bg-[#DEDCDC] text-[#AFAFAF]',
                    )}
                  >
                    {t('actions.vote')}
                  </div>
                </>
              )
            )}
      </div>
    </CustomModal>
  )
}
