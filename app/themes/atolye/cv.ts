import type { Language } from '../../types'

// İçerik özgeçmişten alınmıştır. Çalışılan yerlerin adları, telefon, doğum
// tarihi ve referanslar bilerek yazılmadı; iş yerleri yalnızca CV dosyasında.
type Text = Record<Language, string>

export interface Role {
    id: string
    when: Text
    title: Text
    /** Çalışma alanı; yalnızca üniversite adıyla yazılır, iş yeri adı yazılmaz. */
    area: Text
    text: Text
    tech: string[]
}

const now = (from: string): Text => ({ tr: `${from} – bugün`, en: `${from} – now` })
const both = (s: string): Text => ({ tr: s, en: s })

export const ROLES: Role[] = [
    {
        id: 'enterprise', when: now('02/2025'),
        title: { tr: 'Yazılım Uzmanı', en: 'Software Specialist' },
        area: { tr: 'Kurumsal uygulamalar ve iş akışı otomasyonu', en: 'Enterprise applications and workflow automation' },
        text: {
            tr: 'Bir milyonun üzerinde kullanıcıya hizmet sunan bir kurumda .NET tabanlı kurumsal uygulamalar geliştiriyorum. Ana projem, kod yazmadan iş akışı kurulan Workflow platformu. Apache Kafka ile yüksek hacimli veri işleme, paralel işleme ve hibrit kuyruk altyapısı kurdum; önbellekleme, eşzamanlılık kontrolü, merkezi loglama ve LLM tabanlı asistan entegrasyonu üzerine çalışıyorum.',
            en: 'I build .NET based enterprise applications at an organisation serving more than one million users. My main project is the Workflow platform, where people build workflows without writing code. I developed high-volume data processing, parallel processing and a hybrid queue with Apache Kafka, and I work on caching, concurrency control, central logging and the integration of an LLM based assistant.',
        },
        tech: ['.NET', 'Apache Kafka', 'Producer-Consumer'],
    },
    {
        id: 'backend', when: both('10/2023 – 04/2024'),
        title: { tr: 'Yazılım Geliştirme Mühendisi', en: 'Software Development Engineer' },
        area: { tr: 'Mikroservisler ve API geliştirme', en: 'Microservices and API development' },
        text: {
            tr: 'Sigorta sektörüne yönelik otomasyon projesinin backend geliştirmesinde görev aldım. Mikroservis mimarisinde RESTful API servisleri tasarlayıp geliştirdim; RabbitMQ ile asenkron mesajlaşma, Redis ile önbellekleme, Docker ve Rancher ile konteyner tabanlı geliştirme yaptım.',
            en: 'I worked on the backend of an automation project for the insurance sector. I helped design and develop RESTful API services in a microservice architecture, with asynchronous messaging on RabbitMQ, caching on Redis and container based development on Docker and Rancher.',
        },
        tech: ['.NET', 'ASP.NET Core Web API', 'MVC', 'EF Core', 'OOP', 'Microservices', 'REST API', 'MSSQL', 'PostgreSQL', 'MongoDB', 'RabbitMQ', 'Redis', 'Docker'],
    },
    {
        id: 'research', when: both('10/2023 – 09/2024'),
        title: { tr: 'Akademik araştırma', en: 'Academic research' },
        area: { tr: 'İstanbul Üniversitesi-Cerrahpaşa', en: 'Istanbul University-Cerrahpaşa' },
        text: {
            tr: 'Sanal gerçeklik ve ROS odaklı araştırma ve geliştirme yürüttüm. YETAM-XR bünyesinde, evren ve iklim değişikliği konulu sanal ve artırılmış gerçeklik projelerinde yer aldım.',
            en: 'I carried out research and development on virtual reality and ROS. At YETAM-XR I took part in virtual and augmented reality projects about the universe and climate change.',
        },
        tech: ['ROS', 'Unity3D', 'VR/AR'],
    },
    {
        id: 'rnd', when: both('12/2020 – 11/2022'),
        title: { tr: 'Ar-Ge Mühendisi', en: 'R&D Engineer' },
        area: { tr: 'Robotik, görüntü işleme ve elektronik tasarım', en: 'Robotics, image processing and electronic design' },
        text: {
            tr: 'Resim çizen robotun mekanik tasarımını, ters kinematik hesaplarını, elektronik donanımını ve yazılımını yürüttüm. C# ve Python ile görüntü işleme, çoklu barkod okuma ve OCR; ASP.NET ile ürün takip sistemi geliştirdim. TÜBİTAK 1507 projesinde yer aldım.',
            en: 'I ran the mechanical design, inverse kinematics, electronics and software of a drawing robot. I built image processing, multi-barcode reading and OCR with C# and Python, and a product tracking system with ASP.NET. I took part in a TÜBİTAK 1507 project.',
        },
        tech: ['C#', 'Python', '.NET', 'SolidWorks'],
    },
    {
        id: 'electronics', when: both('04/2019 – 12/2020'),
        title: { tr: 'Elektronik Mühendisi', en: 'Electronics Engineer' },
        area: { tr: 'Elektronik haberleşme, test ve ölçüm', en: 'Electronic communication, test and measurement' },
        text: {
            tr: 'Elektronik haberleşme sistemlerinin test ve ölçüm süreçlerini yürüttüm. Test otomasyonu, EMC, PCB imalatı ve SMD devre prototipleme üzerine çalıştım.',
            en: 'I ran the test and measurement of electronic communication systems, and worked on test automation, EMC, PCB production and SMD prototyping.',
        },
        tech: [],
    },
]

export const EDUCATION: { when: string; title: Text; place: Text }[] = [
    { when: '2021 – 2024', title: { tr: 'Elektrik-Elektronik Mühendisliği, tezli yüksek lisans', en: 'MSc with thesis, Electrical and Electronics Engineering' }, place: { tr: 'İstanbul Üniversitesi-Cerrahpaşa', en: 'Istanbul University-Cerrahpaşa' } },
    { when: '2011 – 2018', title: { tr: 'Elektrik-Elektronik Mühendisliği, lisans', en: 'BSc, Electrical and Electronics Engineering' }, place: { tr: 'Uludağ Üniversitesi, Bursa', en: 'Uludağ University, Bursa' } },
]

export const SKILL_GROUPS: { name: Text; items: string[] }[] = [
    { name: { tr: 'Backend ve yazılım mimarisi', en: 'Backend and software architecture' }, items: ['C#', '.NET', 'ASP.NET Core Web API', 'MVC', 'EF Core', 'Python', 'OOP', 'Clean Architecture', 'Repository Pattern', 'Microservices', 'REST API'] },
    { name: { tr: 'Frontend', en: 'Frontend' }, items: ['React', 'TypeScript', 'JavaScript', 'Next.js', 'Bootstrap', 'jQuery'] },
    { name: { tr: 'Dağıtık sistemler ve mesajlaşma', en: 'Distributed systems and messaging' }, items: ['Apache Kafka', 'RabbitMQ', 'Producer-Consumer', 'Batch processing', 'Retry', 'DLQ', 'Event-driven architecture'] },
    { name: { tr: 'Veri yönetimi', en: 'Data' }, items: ['PostgreSQL', 'MSSQL', 'MongoDB', 'Redis', 'Elasticsearch', 'MinIO'] },
    { name: { tr: 'DevOps', en: 'DevOps' }, items: ['Docker', 'Kubernetes', 'Nginx', 'Jenkins', 'GitLab CI/CD'] },
    { name: { tr: 'Robotik ve elektronik', en: 'Robotics and electronics' }, items: ['ROS', 'Unity3D', 'VR/AR', 'OpenCV', 'C++', 'PlatformIO', 'SolidWorks', 'Blender', 'Fusion 360', 'LTspice'] },
]

// Full stack bölümündeki katmanlar: yukarıdan aşağı, arayüzden altyapıya
export const LAYERS: { name: Text; tech: string; color: string; side: string }[] = [
    { name: { tr: 'Arayüz', en: 'Interface' }, tech: 'React, Next.js, TypeScript', color: '#f3bcd4', side: '#d18fae' },
    { name: { tr: 'API', en: 'API' }, tech: 'ASP.NET Core Web API, REST', color: '#ffffff', side: '#c3cac9' },
    { name: { tr: 'Servisler', en: 'Services' }, tech: 'C#, .NET, Microservices', color: '#cdbfe0', side: '#a491bd' },
    { name: { tr: 'Mesajlaşma', en: 'Messaging' }, tech: 'Apache Kafka, RabbitMQ', color: '#f4cd5a', side: '#cfa531' },
    { name: { tr: 'Veri', en: 'Data' }, tech: 'PostgreSQL, MSSQL, MongoDB, Redis', color: '#a9d6d3', side: '#7bb0ad' },
    { name: { tr: 'Altyapı', en: 'Infrastructure' }, tech: 'Docker, Kubernetes, Jenkins', color: '#235a59', side: '#143b3b' },
]

export type ProjectId = 'workflow' | 'kafka' | 'arm' | 'ocr' | 'draw' | 'track'
export const PROJECTS: { id: ProjectId; title: Text; when: Text; where?: Text; text: Text; how: Text; tech: string }[] = [
    {
        id: 'workflow', when: { tr: 'Devam ediyor', en: 'Ongoing' },
        title: { tr: 'Workflow platformu', en: 'Workflow platform' },
        text: { tr: 'Kullanıcıların kod yazmadan, görsel olarak iş akışı kurduğu no-code/low-code platform. Kurumsal sistemler arasında ara servis ve entegrasyon katmanı olarak çalışır; her ihtiyaç için ayrı bir servis yazmayı gereksiz kılar.', en: 'A no-code/low-code platform where people build workflows visually. It works as a middle service and integration layer between enterprise systems, so a separate service is not needed for every need.' },
        how: { tr: 'Kutuları sürükle, koşulu değiştir, akışı çalıştır.', en: 'Drag the boxes, change the condition, run the flow.' },
        tech: '.NET, no-code/low-code',
    },
    {
        id: 'kafka', when: { tr: 'Devam ediyor', en: 'Ongoing' },
        title: { tr: 'Yüksek hacimli kuyruk', en: 'High-volume queue' },
        text: { tr: 'Apache Kafka üzerinde Producer-Consumer mimarisi: yüksek hacimli veri, paralel işleme ve hibrit kuyruk altyapısı.', en: 'A producer-consumer architecture on Apache Kafka: high-volume data, parallel processing and a hybrid queue.' },
        how: { tr: 'Mesajı artır, kuyruk birikince tüketici ekle. Bozuk mesaj üç denemeden sonra ayrı kuyruğa (DLQ) düşer.', en: 'Send more messages, then add consumers when the queue builds up. A bad message is retried three times, then moves to a separate queue (DLQ).' },
        tech: 'Apache Kafka, .NET, retry, DLQ',
    },
    {
        id: 'arm', when: both('2024'), where: { tr: 'Yüksek lisans tezi, İstanbul Üniversitesi-Cerrahpaşa', en: 'Master’s thesis, Istanbul University-Cerrahpaşa' },
        title: { tr: 'Sanal gerçeklikle robot kol', en: 'Robotic arm in virtual reality' },
        text: { tr: 'Fiziksel bir robot kolunun VR gözlüğü ve kontrolcülerle yönetilmesi. 3 eksenli kolu 5 eksene çıkardım; mekanik, elektronik ve yazılımı birleştirdim. BAP destekli tez, CEAI dergisinde yayımlandı.', en: 'Controlling a physical robotic arm with a VR headset and controllers. I took the arm from 3 to 5 degrees of freedom and brought its mechanics, electronics and software together. The funded thesis was published in the CEAI journal.' },
        how: { tr: 'Pembe küreyi sürükle: önce sanal kol, sonra gerçek kol gider.', en: 'Drag the pink sphere: the virtual arm goes first, then the real one.' },
        tech: 'ROS, Unity3D, C#, Python, Arduino',
    },
    {
        id: 'ocr', when: both('2020 – 2022'),
        title: { tr: 'Etiket okuyan sistem', en: 'Label reading system' },
        text: { tr: 'Komponent etiketlerindeki üretim no, stok no gibi bilgileri alan sistem. Farklı barkodları birlikte okur; silinmiş, kirlenmiş ya da yırtılmış yerlerde OCR ile yazıya başvurur.', en: 'A system that takes production numbers, stock numbers and similar details from component labels. It reads different barcodes together and turns to the printed text with OCR where a label is faded, dirty or torn.' },
        how: { tr: 'Kamerayı bir komponentin üstüne sürükle, etiketini okusun.', en: 'Drag the camera onto a component and it will read the label.' },
        tech: 'C#, Python, OCR',
    },
    {
        id: 'draw', when: both('2020 – 2022'),
        title: { tr: 'Resim çizen robot', en: 'Drawing robot' },
        text: { tr: 'Mekanik tasarımından geometrik ve ters kinematik hesaplarına, elektroniğinden yazılımına kadar yürüttüğüm Ar-Ge projesi.', en: 'An R&D project I ran from mechanical design to geometric and inverse kinematics, electronics and software.' },
        how: { tr: 'Kâğıda bir şey çiz, iki kolun birleştiği kalem üstünden geçsin.', en: 'Draw something on the paper and the pen, held where the two arms meet, will trace it.' },
        tech: 'C#, Python, SolidWorks',
    },
    {
        id: 'track', when: both('2018'), where: { tr: 'Lisans tezi, Uludağ Üniversitesi', en: 'Bachelor’s thesis, Uludağ University' },
        title: { tr: 'Hedef takip eden robot', en: 'Target-following robot' },
        text: { tr: 'Belirli şekil, renk ve boyuttaki hedefi kamerayla tanıyıp kendi başına takip eden mobil robot.', en: 'A mobile robot that recognises a target of a given shape, colour and size with its camera and follows it on its own.' },
        how: { tr: 'Bir şekli sürükle ya da hedefi değiştir; robot yalnızca hedefi izler.', en: 'Drag a shape or change the target; the robot follows only its target.' },
        tech: 'C#, Python, OCR',
    },
]

export const PAPER_FACTS = { issue: { tr: '2026, cilt 28, sayı 1', en: '2026, volume 28, no. 1' }, doi: '10.61416/ceai.v28i1.9592', thesis: '889906' }

// Referanslar bölümü çıkarılmış kopya
export const CV_FILE = '/cv/eda-derya-toper-cv.pdf'
