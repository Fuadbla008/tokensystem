import './globals.css' // <--- এটা অবশ্যই থাকতে হবে
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Token System',
  description: 'Professional Token Generator',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="bn">
      <body className="antialiased">{children}</body>
    </html>
  )
}