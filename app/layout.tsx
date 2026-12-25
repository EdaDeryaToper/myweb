import type { Metadata } from 'next'
import { Funnel_Display, Funnel_Sans, JetBrains_Mono, Literata, Noto_Sans_JP, Space_Grotesk, Syncopate } from 'next/font/google'
import './globals.css'
import './themes/switch.css'
import './themes/atolye/atolye.css'
import AppShell from './components/AppShell'
import { pageMeta } from './lib/meta'
import { DEFAULT_THEME, THEME_SCRIPT } from './themes/config'
import { LanguageProvider } from './context/LanguageContext'
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk', preload: false })
const syncopate = Syncopate({ weight: ['400', '700'], subsets: ['latin'], variable: '--font-syncopate', preload: false })
const notoSansJP = Noto_Sans_JP({ weight: ['300', '700'], subsets: ['latin'], variable: '--font-noto-jp', preload: false })

// Atölye temasının yazı tipleri. Site bu temayla açıldığı için yalnızca ilk ikisi önden yüklenir.
const funnelDisplay = Funnel_Display({ subsets: ['latin', 'latin-ext'], variable: '--font-funnel-display' })
const funnelSans = Funnel_Sans({ subsets: ['latin', 'latin-ext'], variable: '--font-funnel-sans' })
const literata = Literata({ subsets: ['latin', 'latin-ext'], style: ['normal', 'italic'], variable: '--font-literata', preload: false })
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin', 'latin-ext'], variable: '--font-jetbrains', preload: false })

export const metadata: Metadata = {
    metadataBase: new URL('https://www.edaderyatoper.com'),
    // Sekme ikonları app/icon1.svg, icon2.png ve apple-icon.png dosyalarından otomatik gelir
    ...pageMeta('/', 'Eda Derya Toper | Yazılım, robotik ve elektronik', 'Eda Derya Toper, elektronik kökenli yazılım uzmanı. Projeleri, VR ile robot kol çalışması, makalesi ve teknik yazıları.'),
    authors: [{ name: 'Eda Derya Toper' }],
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
                    "@graph": [
                        { "@type": "WebSite", "name": "Eda Derya Toper", "url": "https://www.edaderyatoper.com/" },
                        {
                            "@type": "Person",
                            "@id": "https://www.edaderyatoper.com/#eda",
                            "name": "Eda Derya Toper",
                            "url": "https://www.edaderyatoper.com/",
                            "jobTitle": "Yazılım Uzmanı",
                            "knowsAbout": ["Yazılım geliştirme", ".NET", "Apache Kafka", "Robotik", "Elektronik", "Sanal gerçeklik"],
                            "address": { "@type": "PostalAddress", "addressLocality": "Ankara", "addressCountry": "TR" },
                            "sameAs": [
                                "https://www.linkedin.com/in/eda-derya-toper/",
                                "https://github.com/EdaDeryaToper",
                                "https://x.com/ToperEda",
                                "https://medium.com/@edaderyatoper",
                                "https://www.youtube.com/@edatoper9532",
                                "https://www.researchgate.net/profile/Eda-Toper",
                                "https://scholar.google.com/citations?user=rDU7kuUAAAAJ"
                            ]
                        }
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