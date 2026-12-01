export interface FooterLink {
  // `footer.links.<key>` translation key
  key: string
  // `#id` for a home page section, `/path` for a page
  href: string
  // Left out of the shorter phone list
  desktopOnly?: boolean
}

export const FOOTER_LINKS: FooterLink[] = [
  { key: 'home', href: '#home' },
  { key: 'about', href: '/about', desktopOnly: true },
  { key: 'services', href: '/services' },
  { key: 'contact', href: '/contact' },
  { key: 'blog', href: '/blog' },
  { key: 'privacy', href: '/privacy-policy' },
  { key: 'download', href: '/app' },
]

// Brand names are not translated
export const SOCIAL_LINKS: Array<{ label: string, href: string }> = [
  { label: 'Telegram', href: 'https://t.me/mycareuz' },
  { label: 'Instagram', href: 'https://www.instagram.com/mycare.uz/' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61579947122651' },
  { label: 'YouTube', href: 'https://www.youtube.com/@mycareuz' },
]
