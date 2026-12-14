import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Archivo, IBM_Plex_Mono } from 'next/font/google'
import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'
import './globals.css'

const archivo = Archivo({ subsets: ['latin'], variable: '--font-archivo', axes: ['wdth'] })
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-plex-mono' })

export const metadata: Metadata = {
  metadataBase: new URL('https://autopackmachines.com'),
  title: {
    default: 'Autopack Machines — Packaging Machinery Manufacturer since 1978',
    template: '%s — Autopack Machines',
  },
  description:
    'Autopack Machines Pvt. Ltd., Mumbai: manufacturer of automatic and semi-automatic filling, capping, wrapping, monoblock and auxiliary packaging machines since 1978. 5,000+ machines installed across five continents.',
  keywords: [
    'packaging machinery',
    'filling machine manufacturer India',
    'capping machine',
    'powder filling machine',
    'cream filling machine',
    'liquid filling machine',
    'overwrapping machine',
  ],
  icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0d1b2a',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${plexMono.variable} bg-background`}>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-signal focus:px-4 focus:py-2 focus:text-signal-foreground"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
