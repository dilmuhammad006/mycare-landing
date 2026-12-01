export const formatUzPhoneNumber = (raw: string | undefined): string => {
  if (!raw) {
    return ''
  }

  const digits = raw.replace(/\D/g, '')
  const hasPlus = raw.trim().startsWith('+')
  const country = '998'
  let rest = digits

  if (digits.startsWith('998')) {
    rest = digits.slice(3)
  }
  else if (digits.startsWith('8') && digits.length === 12) {
    rest = digits.slice(digits.length - 9)
  }
  else if (digits.length > 9) {
    rest = digits.slice(-9)
  }

  const part1 = rest.slice(0, 2)
  const part2 = rest.slice(2, 5)
  const part3 = rest.slice(5, 7)
  const part4 = rest.slice(7, 9)

  let formatted = `+${country}`

  if (part1) {
    formatted += `-(${part1}${part1.length === 2 ? ')' : ''}`
  }
  if (part2) {
    formatted += `${part1 ? '-' : '-('}${part2}`
  }
  if (part3) {
    formatted += `-${part3}`
  }
  if (part4) {
    formatted += `-${part4}`
  }

  if (rest.length >= 9) {
    formatted = `+${country}-(${part1})-${part2}-${part3}-${part4}`
  }

  if (!hasPlus && !formatted.startsWith('+')) {
    formatted = `+${formatted}`
  }

  return formatted
}
