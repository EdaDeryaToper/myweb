import type { Metadata } from 'next'
import { Funnel_Display, Funnel_Sans, JetBrains_Mono, Literata, Noto_Sans_JP, Space_Grotesk, Syncopate } from 'next/font/google'
import './globals.css'
import './themes/switch.css'
import './themes/atolye/atolye.css'
import AppShell from './components/AppShell'
import { DEFAULT_THEME, THEME_SCRIPT } from './themes/config'
import { LanguageProvider } from './context/LanguageContext'
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk' })
const syncopate = Syncopate({ weight: ['400', '700'], subsets: ['latin'], variable: '--font-syncopate' })
const notoSansJP = Noto_Sans_JP({ weight: ['300', '700'], subsets: ['latin'], variable: '--font-noto-jp' })

// Atölye temasının yazı tipleri. preload kapalı: neon temada boşuna indirilmez.
const funnelDisplay = Funnel_Display({ subsets: ['latin', 'latin-ext'], variable: '--font-funnel-display', preload: false })
const funnelSans = Funnel_Sans({ subsets: ['latin', 'latin-ext'], variable: '--font-funnel-sans', preload: false })
const literata = Literata({ subsets: ['latin', 'latin-ext'], style: ['normal', 'italic'], variable: '--font-literata', preload: false })
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin', 'latin-ext'], variable: '--font-jetbrains', preload: false })

export const metadata: Metadata = {
    title: 'EDA DERYA TOPER',
    description: 'Full Stack Developer - Web Architectures & Modern Solutions',
    authors: [{ name: 'Eda Derya Toper' }],
    icons: {
        icon: '/icon.png', // Burası sekmedeki görseli belirler
        shortcut: '/icon.png',
        apple: '/icon.png', // iPhone ana ekrana ekleme simgesi
    },
    openGraph: {
        images: ['/icon.png'],
    },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="tr" data-theme={DEFAULT_THEME} suppressHydrationWarning>
        <head>
            <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
            <link
                href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
                rel="stylesheet"
            />
        </head>
        <body className={`${spaceGrotesk.variable} ${syncopate.variable} ${notoSansJP.variable} ${funnelDisplay.variable} ${funnelSans.variable} ${literata.variable} ${jetbrainsMono.variable} font-['Space_Grotesk'] bg-[#120422] text-white`}>
        <LanguageProvider>
            <AppShell>{children}</AppShell>
        </LanguageProvider>
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "Person",
                    "name": "Eda Derya Toper",
                    "url": "https://www.edaderyatoper.com",
                    "jobTitle": "Software Specialist",
                    "address": {
                        "@type": "PostalAddress",
                        "addressLocality": "Ankara",
                        "addressCountry": "TR"
                    },
                    "sameAs": [
                        "https://github.com/edaderyatoper",
                        "https://linkedin.com/in/eda-derya-toper",
                        "https://x.com/ToperEda",
                        "https://www.researchgate.net/profile/Eda-Toper",
                        "https://www.researchgate.net/publication/403203305_Virtual_Reality-Based_Control_and_Simulation_of_a_Real_Robotic_Arm",
                        "https://avesis.istanbul.edu.tr/yayin/ab86e5b2-46dd-4655-b764-5675e3c04980/virtual-reality-based-control-and-simulation-of-a-real-robotic-arm",
                        "https://scholar.google.com/citations?user=rDU7kuUAAAAJ"
                    ]
                })
            }}
        />
        <Analytics />
        <SpeedInsights />
        </body>
        </html>
        
    )
}