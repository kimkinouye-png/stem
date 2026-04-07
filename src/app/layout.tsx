import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Stem — Research Intelligence',
  description: 'Monitor sources, surface insights, capture knowledge.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
