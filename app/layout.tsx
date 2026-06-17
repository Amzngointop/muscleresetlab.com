import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://muscleresetlab.com'),
  title: {
    template: '%s | MuscleResetLab',
    default: 'MuscleResetLab — Expert Fitness Recovery & Massage Tool Reviews',
  },
  description: 'Expert-reviewed massage guns, foam rollers, compression tools, and recovery gear for athletes and gym-goers.',
  openGraph: {
    siteName: 'MuscleResetLab',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body style={{ fontFamily: 'var(--font-inter), Inter, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
