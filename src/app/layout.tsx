import type { Metadata } from 'next'
import '@fontsource/merriweather/300.css'
import '@fontsource/merriweather/400.css'
import '@fontsource/merriweather/600.css'
import '@fontsource/merriweather/700.css'
import '@fontsource/merriweather/900.css'
import './globals.css'
import { ThemeProvider } from '@/components/providers/theme-provider'

export const metadata: Metadata = {
  title: 'Mohamed HANNANI - AI Engineer',
  description: 'AI Engineer building production LLM and voice agents. Solo-built Empfio, a multi-channel AI agent platform.',
  keywords: ['AI Engineer', 'LLM Agents', 'Voice AI', 'RAG', 'Python', 'FastAPI', 'Resume', 'CV', 'Mohamed HANNANI'],
  authors: [{ name: 'Mohamed HANNANI', url: 'https://mhannani.me' }],
  openGraph: {
    title: 'Mohamed HANNANI - AI Engineer',
    description: 'AI Engineer building production LLM and voice agents. Solo-built Empfio, a multi-channel AI agent platform.',
    url: 'https://resume.mhannani.me',
    siteName: 'Mohamed HANNANI Resume',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
