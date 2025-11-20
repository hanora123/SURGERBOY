import type { Metadata } from 'next'
import { Space_Grotesk, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { FloatingPixels } from '@/components/floating-pixels'

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-display',
})

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-body',
})

export const metadata: Metadata = {
  title: 'SURGERBOY - Exclusive Streetwear Luxury',
  description: 'One-of-one handcrafted pieces. Limited edition streetwear at the intersection of high fashion.',
  icons: {
    icon: '/icon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`
          ${spaceGrotesk.variable}
          ${inter.variable}
          font-body
          antialiased
          text-foreground
        `}
      >
        {/* 🔥 BACKGROUND PIXELS (behind everything) */}
        <FloatingPixels />

        {/* 🔥 MAIN CONTENT (above pixels) */}
        <div className="relative z-20 bg-background min-h-screen">
          {children}
          <Analytics />
        </div>
      </body>
    </html>
  )
}
