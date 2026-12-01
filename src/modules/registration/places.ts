'use client'

import type { RegistrationKind } from './config'
import axios from 'axios'
import { useLocale } from 'next-intl'
import { useEffect, useMemo, useState } from 'react'
import { PLACES_API } from './config'

export interface Place {
  id: string
  name: string
  address: string
  // Not returned by the list APIs yet; the star is hidden when missing
  rating?: number
  // Pre-formatted, e.g. "810 m", "1.2 km"; only known when the user's location was sent
  distance?: string
  is24Hours: boolean
  // "09:00–18:00" when the place has regular hours
  hours?: string
  // Photo URL; a placeholder tile is shown when missing
  image?: string
}

// Union of the three list responses: clinics and laboratories have per-language addresses and `distance_km`,
// pharmacies a single `address` and `distance`
interface ApiPlace {
  id: number
  name: string
  address?: string
  address_uz?: string
  address_ru?: string
  address_en?: string
  logo?: string | null
  avatar?: string | null
  open_24_hours?: boolean
  open_hours?: { open_time?: string, close_time?: string } | null
  distance_km?: number | null
  distance?: number | null
}

const PAGE_SIZE = 30

// The backend stores missing translations as the string "undefined"
const text = (value?: string | null) => (value && value !== 'undefined' ? value : '')

const formatDistance = (km?: number | null) => {
  if (km == null) {
    return undefined
  }
  return km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`
}

const toPlace = (item: ApiPlace, locale: string): Place => {
  const localized = item[`address_${locale}` as 'address_uz']
  const { open_time, close_time } = item.open_hours ?? {}
  return {
    id: String(item.id),
    name: item.name,
    address: text(localized) || text(item.address_uz) || text(item.address),
    distance: formatDistance(item.distance_km ?? item.distance),
    is24Hours: !!item.open_24_hours,
    hours: open_time && close_time ? `${open_time}–${close_time}` : undefined,
    image: item.logo || item.avatar || undefined,
  }
}

// Shared between the desktop and phone lists, which may ask for the same kind at once
const requests = new Map<string, Promise<ApiPlace[]>>()

const fetchPlaces = (kind: RegistrationKind, coords: number[] | null) => {
  const params = { page_size: PAGE_SIZE, ...(coords && { user_lat: coords[0], user_lon: coords[1] }) }
  const key = JSON.stringify([kind, params])
  if (!requests.has(key)) {
    const request = axios.get<{ results: ApiPlace[] }>(PLACES_API[kind], { params })
      .then(res => res.data.results ?? [])
      .catch((error) => {
        requests.delete(key)
        throw error
      })
    requests.set(key, request)
  }
  return requests.get(key)!
}

// The visitor's position, if they allow it; lists are sorted nearest first once it's known
export const useUserCoords = () => {
  const [coords, setCoords] = useState<number[] | null>(null)

  useEffect(() => {
    navigator.geolocation?.getCurrentPosition(
      ({ coords: c }) => setCoords([c.latitude, c.longitude]),
      () => {},
      { timeout: 10000, maximumAge: 10 * 60 * 1000 },
    )
  }, [])

  return coords
}

// `places` is null while the first load is in flight; later reloads (e.g. once the location arrives) keep the old list
export const usePlaces = (kind: RegistrationKind, coords: number[] | null) => {
  const locale = useLocale()
  const [loaded, setLoaded] = useState<{ kind: RegistrationKind, items: ApiPlace[] } | null>(null)

  useEffect(() => {
    let active = true
    fetchPlaces(kind, coords)
      .then(items => active && setLoaded({ kind, items }))
      .catch((error) => {
        console.error(error)
        if (active) {
          setLoaded({ kind, items: [] })
        }
      })
    return () => {
      active = false
    }
  }, [kind, coords])

  return useMemo(
    () => (loaded?.kind === kind ? loaded.items.map(item => toPlace(item, locale)) : null),
    [loaded, kind, locale],
  )
}
