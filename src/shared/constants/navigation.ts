export interface NavigationItem {
  // Also the `navigation.<key>` translation key
  key: string
  // `#id` for a section on the home page, `/path` for a separate page
  href: string
}

export interface LanguageItem {
  code: 'uz' | 'ru' | 'en'
  label: string
}

const home = { key: 'home', href: '#home' }
// Separate page (the home page keeps its own short About section)
const about = { key: 'about', href: '/about' }
const services = { key: 'services', href: '/services' }
const clinic = { key: 'clinic', href: '/clinic-form' }
const laboratory = { key: 'laboratory', href: '/laboratory-form' }
const pharmacy = { key: 'pharmacy', href: '/pharmacy-form' }
const contact = { key: 'contact', href: '/contact' }
const faq = { key: 'faq', href: '/faq' }
const reviews = { key: 'reviews', href: '/reviews' }
const blog = { key: 'blog', href: '/blog' }

export const PRIMARY_NAV: NavigationItem[] = [home, about, services, blog]
export const EXTRA_NAV: NavigationItem[] = [clinic, laboratory, pharmacy, contact, faq, reviews]
export const MOBILE_NAV: NavigationItem[] = [home, about, services, blog, laboratory, clinic, pharmacy, contact, faq, reviews]

// Home page sections the header highlights while scrolling
export const SECTION_IDS = MOBILE_NAV
  .filter(item => item.href.startsWith('#'))
  .map(item => item.href.slice(1))

export const languages: LanguageItem[] = [
  { code: 'uz', label: 'Uzb' },
  { code: 'ru', label: 'Рус' },
  { code: 'en', label: 'Eng' },
]
