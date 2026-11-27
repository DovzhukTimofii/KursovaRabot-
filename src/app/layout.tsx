import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '@/styles/globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'StockPilot — Система складского учёта',
  description: 'Веб-приложение для учёта товаров, складских остатков и движения продукции. Курсовая работа по базам данных.',
  keywords: ['складской учёт', 'товары', 'остатки', 'движение товаров', 'PostgreSQL'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
