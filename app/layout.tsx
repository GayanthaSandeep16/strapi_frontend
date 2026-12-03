import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Intro from '@/components/Intro'

const display = Playfair_Display({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-display' })
const body = Inter({ subsets: ['latin'], variable: '--font-body' })

export const metadata: Metadata = {
  title: 'Ceylon College of Physicians · 60 Years',
  description: 'Six decades of internal medicine in Sri Lanka.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans antialiased">
        <Intro />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
