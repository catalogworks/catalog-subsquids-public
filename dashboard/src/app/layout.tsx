import './globals.css'
import { VT323 } from 'next/font/google'
import type { Metadata } from 'next'

const vt323 = VT323({
  subsets: ['latin'],
  weight: '400',
  variable: '--vt323-font',
})

import QueryContextWrapper from '../context/QueryContextWrapper'

const title = 'Squidward Dashboard'
const description = "Status page for Catalog's indexer processors"
const images = [
  {
    url: 'https://ipfs.io/ipfs/Qmbya4x1AiTwSh2MidTN4YA3KbZc1TkWQQ1gGjpq2CbfWc',
  },
]

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    images,
    siteName: title,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={vt323.variable}>
      <body>
        <QueryContextWrapper>{children}</QueryContextWrapper>
      </body>
    </html>
  )
}
