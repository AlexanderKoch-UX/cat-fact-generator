import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Cat Fact Generator',
  description: 'Discover amazing and fun facts about cats with our interactive cat fact generator.',
  keywords: 'cats, facts, animals, pets, fun facts, cat trivia',
  authors: [{ name: 'Cat Fact Generator' }],
  creator: 'Cat Fact Generator',
  publisher: 'Cat Fact Generator',
  robots: 'index, follow',
  openGraph: {
    title: 'Cat Fact Generator',
    description: 'Discover amazing and fun facts about cats',
    type: 'website',
    locale: 'de_DE',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cat Fact Generator',
    description: 'Discover amazing and fun facts about cats',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}