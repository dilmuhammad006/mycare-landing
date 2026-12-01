import { env } from 'src/env'

export type RegistrationKind = 'clinic' | 'pharmacy' | 'laboratory'

export const REGISTRATION_KINDS: RegistrationKind[] = ['clinic', 'pharmacy', 'laboratory']

export interface RegistrationValues {
  name: string
  address: string
  // National part, "90 123 45 67"
  phone: string
  phone2?: string
  // "HH:mm"
  openTime: string
  closeTime: string
  is24Hours: boolean
  coords: number[]
  logo: File | null
}

const toPhone = (value: string) => `+998${value.replace(/\D/g, '')}`

export const isFullUzPhone = (value?: string) => (value ?? '').replace(/\D/g, '').length === 9

const appendHours = (data: FormData, values: RegistrationValues) => {
  if (values.is24Hours) {
    data.append('open_24_hours', 'true')
  }
  else {
    data.append('open_hours', JSON.stringify({ open_time: values.openTime, close_time: values.closeTime }))
  }
}

const clinicPayload = (values: RegistrationValues) => {
  const data = new FormData()
  data.append('name', values.name)
  data.append('address_uz', values.address)
  data.append('phone_numbers', toPhone(values.phone))
  if (isFullUzPhone(values.phone2)) {
    data.append('phone_numbers', toPhone(values.phone2!))
  }
  data.append('latitude', String(values.coords[0]))
  data.append('longitude', String(values.coords[1]))
  appendHours(data, values)
  if (values.logo) {
    data.append('logo', values.logo)
  }
  return data
}

const pharmacyPayload = (values: RegistrationValues) => {
  const data = new FormData()
  data.append('name', values.name)
  data.append('address', values.address)
  data.append('latitude', String(values.coords[0]))
  data.append('longitude', String(values.coords[1]))
  data.append('first_phone_number', toPhone(values.phone))
  data.append('phone_number_for_sms', toPhone(values.phone))
  if (isFullUzPhone(values.phone2)) {
    data.append('second_phone_number', toPhone(values.phone2!))
  }
  appendHours(data, values)
  if (values.logo) {
    data.append('logo', values.logo)
  }
  return data
}

const laboratoryPayload = (values: RegistrationValues) => {
  const data = new FormData()
  data.append('name', values.name)
  data.append('address_uz', values.address)
  data.append('latitude', String(values.coords[0]))
  data.append('longitude', String(values.coords[1]))
  data.append('first_phone_number', toPhone(values.phone))
  if (isFullUzPhone(values.phone2)) {
    data.append('second_phone_number', toPhone(values.phone2!))
  }
  appendHours(data, values)
  if (values.logo) {
    data.append('avatar', values.logo)
  }
  return data
}

// Each kind keeps its backend's own field names
export const REGISTRATION_API: Record<RegistrationKind, { url: string, payload: (values: RegistrationValues) => FormData }> = {
  clinic: { url: env.NEXT_PUBLIC_CLINIC_URL, payload: clinicPayload },
  pharmacy: { url: env.NEXT_PUBLIC_PHARMACY_URL, payload: pharmacyPayload },
  laboratory: { url: env.NEXT_PUBLIC_LABORATORY_URL, payload: laboratoryPayload },
}

// Public lists of approved partners, nearest first when the user's location is passed
export const PLACES_API: Record<RegistrationKind, string> = {
  clinic: `${env.NEXT_PUBLIC_API_URL}/partner_services/clinics/list_for_website/`,
  pharmacy: `${env.NEXT_PUBLIC_API_URL}/partner_services/pharmacy/web/list_for_website/`,
  laboratory: `${env.NEXT_PUBLIC_API_URL}/partner_services/laboratories/web/list_for_website/`,
}
