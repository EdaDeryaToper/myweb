import type { Point } from './kinematics'

// Atölye temasının metinleri. Bilgi içeren her cümle translations.ts'teki
// mevcut içerikten, yayınlanmış makaleden ya da özgeçmişten (cv.ts) gelir.
export const copy = {
    tr: {
        skip: 'İçeriğe geç',
        menu: 'Menü',
        close: 'Kapat',
        otherLang: 'English',
        nav: { '/': 'Ana sayfa', '/projects': 'Projeler', '/skills': 'Yetenekler', '/blog': 'Yazılar', '/publications': 'Yayınlar', '/contact': 'İletişim' },
        role: 'Full stack developer',
        now: 'Yazılım Uzmanı, Aile ve Sosyal Hizmetler Bakanlığı',
        title: { '/skills': 'Yetenekler ve deneyim' } as Partial<Record<string, string>>,
        lead: '.NET ekosisteminde backend ağırlıklı full stack yazılım geliştiriyorum: mikroservisler, dağıtık sistemler, yüksek hacimli veri ve iş süreçlerinin otomasyonu.',
        arm: {
            hint: ['Pembe küreyi sürükle,', 'kol peşinden gelsin'],
            target: 'Hedef küre. Yerini ok tuşlarıyla değiştir.',
            search: ['Sanal kol', 'hedefi arıyor'],
            send: ['Buldu, gerçek kol', 'yola çıktı'],
            done: ['Gerçek kol', 'hedefte'],
        },
        skillsLead: 'Pembe noktalı bir teknolojiyi seç, nerede kullandığımı gör.',
        paperIntro: 'Yayın',
        readPaper: 'Yayına git',
        allPosts: 'Bütün yazılar',
        postsError: 'Yazılar şu an yüklenemiyor. Biraz sonra yeniden dene.',
        noPosts: 'Bu dilde henüz yazı yok.',
        loading: 'Yükleniyor',
        authors: 'Yazarlar',
        progress: 'Okunan',
        copyAbstract: 'Özeti kopyala',
        stack: {
            title: 'Arayüzden altyapıya, uçtan uca',
            text: 'Yeni projelerin backend ve frontend geliştirmesini baştan sona yürütüyorum. Bir isteğin geçtiği her katmanda çalışıyorum.',
            send: 'İstek gönder', down: 'İstek iniyor', up: 'Yanıt dönüyor', idle: 'Hazır',
        },
        projectsTitle: 'Yaptığım projeler',
        projectsLead: 'Hepsi çalışıyor: sürükle, çiz, değiştir.',
        allProjects: 'Hepsini dene',
        simNote: 'Simülasyonlar temsilîdir; gerçek sistemlerin verisini içermez.',
        paperNote: 'CEAI dergisi, 2026. SCI-Expanded ve Scopus indeksli. Kapaktaki kol, bu çalışmanın küçük bir modeli.',
        indexed: 'SCI-Expanded ve Scopus indeksli',
        thesis: 'YÖK Tez No',
        experience: 'İş deneyimi',
        seeExperience: 'Ayrıntılar ve yetenekler',
        education: 'Eğitim',
        foreign: 'Yabancı dil',
        english: 'İngilizce, B2',
        usedHere: '{x} burada kullanıldı',
    },
    en: {
        skip: 'Skip to content',
        menu: 'Menu',
        close: 'Close',
        otherLang: 'Türkçe',
        nav: { '/': 'Home', '/projects': 'Projects', '/skills': 'Skills', '/blog': 'Writing', '/publications': 'Publications', '/contact': 'Contact' },
        role: 'Full stack developer',
        now: 'Software Specialist, Ministry of Family and Social Services',
        title: { '/skills': 'Skills and experience' } as Partial<Record<string, string>>,
        lead: 'I build backend-focused full stack software in the .NET ecosystem: microservices, distributed systems, high-volume data and business process automation.',
        arm: {
            hint: ['Drag the pink sphere,', 'the arm will follow'],
            target: 'Target sphere. Move it with the arrow keys.',
            search: ['The virtual arm', 'is searching'],
            send: ['Found it, the real', 'arm is on its way'],
            done: ['The real arm', 'is on target'],
        },
        skillsLead: 'Pick a technology with a pink dot to see where I used it.',
        paperIntro: 'Publication',
        readPaper: 'See the publication',
        allPosts: 'All posts',
        postsError: 'Posts can’t be loaded right now. Please try again shortly.',
        noPosts: 'No posts in this language yet.',
        loading: 'Loading',
        authors: 'Authors',
        progress: 'Read',
        copyAbstract: 'Copy abstract',
        stack: {
            title: 'From interface to infrastructure',
            text: 'I run the backend and frontend development of new projects from start to finish. I work on every layer a request passes through.',
            send: 'Send a request', down: 'Request going down', up: 'Response coming back', idle: 'Ready',
        },
        projectsTitle: 'Things I have built',
        projectsLead: 'They all run: drag, draw, change things.',
        allProjects: 'Try them all',
        simNote: 'The simulations are illustrative and contain no data from the real systems.',
        paperNote: 'CEAI journal, 2026. Indexed in SCI-Expanded and Scopus. The arm on the cover is a small model of this work.',
        indexed: 'Indexed in SCI-Expanded and Scopus',
        thesis: 'YÖK thesis no.',
        experience: 'Experience',
        seeExperience: 'Details and skills',
        education: 'Education',
        foreign: 'Languages',
        english: 'English, B2',
        usedHere: 'Used {x} here',
    },
}

export type Route = keyof typeof copy.tr.nav
export const ROUTES = Object.keys(copy.tr.nav) as Route[]
// Yazılar menüde yer almaz; eski bağlantılar açılmaya devam eder.
export const NAV = ROUTES.filter(r => r !== '/blog')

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
