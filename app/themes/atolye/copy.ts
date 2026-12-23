import type { Point } from './kinematics'

// Atölye temasının metinleri. Bilgi içeren her cümle translations.ts'teki
// mevcut içerikten ya da yayınlanmış makaleden gelir.
export const copy = {
    tr: {
        skip: 'İçeriğe geç',
        menu: 'Menü',
        close: 'Kapat',
        otherLang: 'English',
        nav: { '/': 'Ana sayfa', '/projects': 'Projeler', '/skills': 'Yetenekler', '/blog': 'Yazılar', '/publications': 'Yayınlar', '/contact': 'İletişim' },
        role: 'Yazılım geliştirici',
        lead: 'Yüksek performanslı backend sistemler ve modern frontend çözümleri ile ölçeklenebilir, kaliteli kullanıcı deneyimleri sunan sağlam web uygulamaları geliştiriyorum.',
        arm: {
            hint: 'Pembe küreyi sürükle: çizgisel sanal kol onu arar, bulunca konumu beyaz kola gönderir.',
            source: 'Makalemdeki sistemin küçük bir modeli',
            target: 'Hedef küre. Yerini ok tuşlarıyla değiştir.',
            search: 'Sanal kol hedefi arıyor',
            send: 'Konum gerçek kola iletildi',
            done: 'Gerçek kol hedefte',
        },
        skillsLead: 'Kolun açısı seviyeyi gösterir: yatay 0, yarım tur 100.',
        paperIntro: 'Yayın',
        readPaper: 'Yayına git',
        latest: 'Son yazılar',
        allPosts: 'Bütün yazılar',
        postsError: 'Yazılar şu an yüklenemiyor. Biraz sonra yeniden dene.',
        noPosts: 'Bu dilde henüz yazı yok.',
        loading: 'Yükleniyor',
        authors: 'Yazarlar',
        progress: 'Okunan',
        copyAbstract: 'Özeti kopyala',
        status: { STABLE: 'Kararlı', DEBUG: 'Hata ayıklanıyor', COMPILED: 'Derlendi' },
    },
    en: {
        skip: 'Skip to content',
        menu: 'Menu',
        close: 'Close',
        otherLang: 'Türkçe',
        nav: { '/': 'Home', '/projects': 'Projects', '/skills': 'Skills', '/blog': 'Writing', '/publications': 'Publications', '/contact': 'Contact' },
        role: 'Software developer',
        lead: 'I develop robust web applications with high-performance backend systems and modern frontend solutions, delivering scalable and quality user experiences.',
        arm: {
            hint: 'Drag the pink sphere: the outlined virtual arm searches for it, then sends the position to the white arm.',
            source: 'A small model of the system in my paper',
            target: 'Target sphere. Move it with the arrow keys.',
            search: 'Virtual arm is searching',
            send: 'Position sent to the real arm',
            done: 'Real arm is on target',
        },
        skillsLead: 'The arm’s angle shows the level: flat is 0, a half turn is 100.',
        paperIntro: 'Publication',
        readPaper: 'See the publication',
        latest: 'Latest writing',
        allPosts: 'All posts',
        postsError: 'Posts can’t be loaded right now. Please try again shortly.',
        noPosts: 'No posts in this language yet.',
        loading: 'Loading',
        authors: 'Authors',
        progress: 'Read',
        copyAbstract: 'Copy abstract',
        status: { STABLE: 'Stable', DEBUG: 'Debugging', COMPILED: 'Compiled' },
    },
}

export type Route = keyof typeof copy.tr.nav
export const ROUTES = Object.keys(copy.tr.nav) as Route[]

// Her sayfada kürenin durduğu yer; sayfa değişince kol oraya uzanır.
export const TARGETS: Record<Route, Point> = {
    '/': [205, 262],
    '/projects': [120, 372],
    '/skills': [262, 168],
    '/blog': [-20, 408],
    '/publications': [286, 84],
    '/contact': [276, 246],
}

export const LINKS = [
    { label: 'GitHub', href: 'https://github.com/edaderyatoper', note: 'edaderyatoper' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/eda-derya-toper', note: 'eda-derya-toper' },
    { label: 'X', href: 'https://x.com/ToperEda', note: '@ToperEda' },
    { label: 'ResearchGate', href: 'https://www.researchgate.net/profile/Eda-Toper', note: 'Eda-Toper' },
    { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=rDU7kuUAAAAJ', note: 'Eda Derya Toper' },
]
