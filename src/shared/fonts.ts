import { Geist, Plus_Jakarta_Sans } from 'next/font/google'
import localFont from 'next/font/local'

// Satoshi (Fontshare, ITF Free Font License). Latin only: Cyrillic falls back to the system font.
export const satoshi = localFont({
  src: '../../public/fonts/satoshi-700.woff2',
  weight: '700',
  style: 'normal',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
})

// Geist (Google Fonts), used for large statements and the footer. Covers Cyrillic.
export const geist = Geist({
  weight: ['400', '500', '600'],
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  display: 'swap',
})

// Plus Jakarta Sans Bold, used for the app store buttons
export const plusJakarta = Plus_Jakarta_Sans({
  weight: '700',
  subsets: ['latin', 'latin-ext', 'cyrillic-ext'],
  display: 'swap',
})
