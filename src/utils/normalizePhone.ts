export const normalizePhoneNumber = (value?: string) => {
  if (!value) {
    return undefined
  }
  const digits = value.replace(/\D/g, '')
  return `${digits}`
}
