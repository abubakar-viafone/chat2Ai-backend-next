import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Chat2AI - Employee Augmentation System',
  description: 'AI-powered employee augmentation platform',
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
