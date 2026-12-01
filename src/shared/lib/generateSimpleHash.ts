import { hmac } from '@noble/hashes/hmac.js'
import { sha256 } from '@noble/hashes/sha2.js'

const encoder = new TextEncoder()
const SECRET_KEY = 'vG$7mE%2kXz!hR9@tQf5*Lb#cYwN4d^A3'

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map(b => b.toString(16).padStart(2, '0'))
    .join('')
}

function hmacSha256Hex(key: string, message: string): string {
  const mac = hmac.create(sha256, encoder.encode(key))
  mac.update(encoder.encode(message))
  return toHex(mac.digest())
}

export function getUtcYyyyMmDdHourMinute(date = new Date()) {
  const yyyy = date.getUTCFullYear()
  const mm = String(date.getUTCMonth() + 1).padStart(2, '0')
  const dd = String(date.getUTCDate()).padStart(2, '0')
  const hh = String(date.getUTCHours()).padStart(2, '0')
  const min = String(date.getUTCMinutes()).padStart(2, '0')
  return `${yyyy}${mm}${dd}${hh}${min}`
}

const PAD_CHARS
  = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
function randomPad(n = 3): string {
  let s = ''
  for (let i = 0; i < n; i++) {
    s += PAD_CHARS[Math.floor(Math.random() * PAD_CHARS.length)]
  }
  return s
}

export function generateSimpleHashWrapped(): string {
  const canonical = getUtcYyyyMmDdHourMinute()
  const hex = hmacSha256Hex(SECRET_KEY, canonical)
  const pref = randomPad(3)
  const suf = randomPad(3)
  return pref + hex + suf
}
