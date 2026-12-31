import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import './globals.css'

const body = Manrope({ subsets: ['latin'], variable: '--font-body' })
const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-display',
})

const title = 'Beauty & Makeup at Home, Yamunanagar | Prices & WhatsApp Booking'
const description =
  'Freelance beauty and makeup services at home in Yamunanagar. Waxing from ₹300, facials ₹1,000–₹2,500, party makeup ₹2,000 and bridal makeup ₹10,000–₹25,000. Enquire on WhatsApp.'

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'en_IN',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#141211',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`bg-background ${body.variable} ${display.variable}`}>
      <body>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
