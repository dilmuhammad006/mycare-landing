import type { PropsWithChildren } from 'react'
import { ThemeProvider as NextThemeProvider } from 'next-themes'

export const ThemeProvider = ({ children }: PropsWithChildren) => (
  <NextThemeProvider enableSystem attribute="class" defaultTheme="light">
    {children}
  </NextThemeProvider>
)
