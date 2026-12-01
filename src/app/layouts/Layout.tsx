import type { PropsWithChildren } from 'react'

import { Footer } from '@widgets/footer'
import { Header } from '@widgets/header'

export const Layout = ({ children }: PropsWithChildren) => (
  <div className="flex min-h-screen flex-col">
    <Header />
    <main className="flex-1 pt-16 md:pt-24">{children}</main>
    <Footer />
  </div>
)
