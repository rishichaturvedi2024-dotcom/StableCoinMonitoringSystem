import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '../styles/globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Stablecoin Monitoring Platform',
  description: 'Prototype of a stablecoin risk dashboard with sample data',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} bg-background text-textPrimary min-h-screen`}
      >
        <p role="note" className="bg-amber-300 px-4 py-2 text-sm text-black">
          Prototype. Most figures on these pages are sample values, not live market data.
        </p>
        {children}
      </body>
    </html>
  )
}
