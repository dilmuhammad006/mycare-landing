import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'MyCare',
  description: 'MyCare landing',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return <>{children}</>
}
