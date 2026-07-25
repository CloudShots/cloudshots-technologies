import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const siteUrl = 'https://cloudshots.co.in'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      'CloudShots Technologies | Enterprise Cloud, Telecom & Managed IT Services',
    template: '%s | CloudShots Technologies',
  },
  description:
    'CloudShots Technologies delivers enterprise-grade telecom connectivity, cloud & data centre solutions, managed IT services, Cisco lifecycle management, cyber security, and backup & disaster recovery across India and globally.',
  keywords: [
    'enterprise IT services',
    'telecom enterprise connectivity',
    'cloud services',
    'data centre solutions',
    'managed IT services',
    'Cisco lifecycle management',
    'cyber security compliance',
    'backup and disaster recovery',
    'CloudShots Technologies Bangalore',
  ],
  authors: [{ name: 'CloudShots Technologies' }],
  creator: 'CloudShots Technologies',
  publisher: 'CloudShots Technologies',
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'CloudShots Technologies',
    title:
      'CloudShots Technologies | Enterprise Cloud, Telecom & Managed IT Services',
    description:
      'Zero-downtime enterprise connectivity, cloud & data centre solutions, managed IT, Cisco lifecycle management, cyber security, and disaster recovery for global enterprises.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CloudShots Technologies | Enterprise IT Solutions',
    description:
      'Enterprise-grade telecom, cloud, managed IT, cyber security and disaster recovery across India and worldwide.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#1e3a8a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`bg-background ${inter.variable} ${spaceGrotesk.variable}`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
