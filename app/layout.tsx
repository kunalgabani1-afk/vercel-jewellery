import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Lumière Jewels | Luxury Jewellery Showcase',
  description: 'Discover exquisite handcrafted jewellery collections. Premium gold, diamond, and bridal jewellery from India\'s finest artisans.',
  keywords: 'luxury jewellery, gold jewellery, diamond jewellery, bridal jewellery, Indian jewellery, handcrafted jewellery',
  openGraph: {
    title: 'Lumière Jewels | Luxury Jewellery Showcase',
    description: 'Discover exquisite handcrafted jewellery collections',
    type: 'website',
  },
}

export const viewport = {
  themeColor: '#d4af37',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} bg-background`}>
      <body className="font-sans antialiased overflow-x-hidden">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
