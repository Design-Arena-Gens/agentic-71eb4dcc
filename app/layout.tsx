import type { Metadata } from 'next'
import './globals.css'
import { Playfair_Display, Inter, JetBrains_Mono } from 'next/font/google'

const playfair = Playfair_Display({ subsets: ['latin'], weight: ['700'], variable: '--font-serif' })
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-sans' })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], weight: ['500', '700'], variable: '--font-mono' })

export const metadata: Metadata = {
  title: 'Jeshua David ? Video Editor & Visual Storyteller',
  description: 'Portfolio by Jeshua David ? 3D Editorial Edition',
  icons: { icon: '/favicon.svg' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body className="antialiased selection:bg-accentGlow/20 selection:text-accentSecondary">
        {children}
      </body>
    </html>
  )
}
