import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '@/styles/globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'StockPilot — Система складського обліку',
  description: 'Вебзастосунок для обліку товарів, складських залишків і руху продукції. Курсова робота з баз даних.',
  keywords: ['складський облік', 'товари', 'залишки', 'рух товарів', 'PostgreSQL'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="uk" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
