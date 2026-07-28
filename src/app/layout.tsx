import type { Metadata, Viewport } from 'next'
import { DM_Sans, Inter, Source_Serif_4 } from 'next/font/google'
import '@/index.css'
import '@/mobile.css'
import '@/components/marketing/MarketingHome.css'
import '@/components/marketing/Readability.css'
import { getSupabaseEnv } from '@/lib/supabase-env'
import { Providers } from '@/providers/Providers'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  weight: ['400', '500', '600', '700'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  variable: '--font-source-serif',
  weight: ['400', '600', '700'],
})

export const metadata: Metadata = {
  title: 'Ambimed Healthcare | Home Care You Can Trust',
  description:
    'Ambimed: trusted home healthcare across India. Elder care, nurses, physio, mother & baby. Book online, transparent billing.',
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    shortcut: ['/favicon.svg'],
    apple: [{ url: '/apple-icon.svg', type: 'image/svg+xml' }],
  },
}

export const viewport: Viewport = {
  themeColor: '#1D3D72',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const supabaseConfig = getSupabaseEnv()

  return (
    <html lang="en">
      <head>
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-FJHBN0M07B" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-FJHBN0M07B');
            `,
          }}
        />
      </head>
      <body className={`${dmSans.variable} ${inter.variable} ${sourceSerif.variable}`}>
        <Providers supabaseConfig={supabaseConfig}>{children}</Providers>
      </body>
    </html>
  )
}
