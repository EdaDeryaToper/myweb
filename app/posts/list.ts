import type { Post } from '../lib/supabase'

// Site içinde duran yazılar. Veritabanına bağlı değildir: Supabase dursa da açılır.
// Yeni yazı eklemek için buraya bir satır, bodies.ts dosyasına da metnini ekle.
export interface Picture { src: string; alt: string }
export interface LocalPost { slug: string; title: string; excerpt: string; tags: string; date: string; minutes: number; cover: Picture }

export const PICTURE_SIZE = { width: 1920, height: 1080 }
const pic = (name: string, alt: string): Picture => ({ src: `/gorseller/${name}.png`, alt })

export const LOCAL_POSTS: LocalPost[] = [
    {
        slug: 'vr-ile-robot-kol-kontrolu',
        title: 'VR ile robot kol kontrolü nasıl çalışır?',
        excerpt: 'Elindeki kontrolcüyü oynatıyorsun, önce sanal kol, sonra gerçek kol gidiyor. Yüksek lisans tezimdeki sistemin adımları.',
        tags: 'Robotik, VR, ROS, Unity3D', date: '2026-12-25', minutes: 2,
        cover: pic('robot-kol-vr-kontrolu-eda-derya-toper', 'VR kontrolcüsünün gösterdiği pembe hedefe uzanan robot kol, üzerinde sanal kolun çizgileri ve yanında VR gözlüğü'),
    },
    {
        slug: 'sanal-ve-gercek-robot-kol-farki',
        title: 'Sanal robot kol neden gerçeğinden daha iyi çalışır?',
        excerpt: 'Sanal ortamda sürtünme, ısınma ve gecikme yok. Aynı hareket gerçek kolda neden birkaç santim kayıyor? Tezimin sonuçları.',
        tags: 'Robotik, VR, Simülasyon', date: '2026-12-25', minutes: 3,
        cover: pic('sanal-ve-gercek-robot-kol-eda-derya-toper', 'Solda hedefe tam ulaşan sanal robot kol, sağda sürtünme, ısınma ve gecikme yüzünden hedefin biraz yanında kalan gerçek robot kol'),
    },
    {
        slug: 'barkodlu-etiket-okuma',
        title: 'Komponent etiketi okuma: silik yazı, yırtık barkod',
        excerpt: 'Bir etikette altı yedi barkod var. Üretimde üstüne kalem değiyor, toz yapışıyor, köşesi yırtılıyor. Bilgiyi yine de nasıl alırsın?',
        tags: 'Görüntü işleme, Barkod, OCR', date: '2026-12-25', minutes: 3,
        cover: pic('komponent-etiketi-barkod-okuma-eda-derya-toper', 'Komponent makarasının üstünde parça, üretim ve stok numarası, adet, tarih barkodları ile kare kod bulunan etiket ve onu çerçeveleyen kamera'),
    },
    {
        slug: 'kafka-yeniden-deneme-ve-dlq',
        title: 'Kafka’da bozuk mesaj kuyruğu kilitlerse',
        excerpt: 'Tek bir bozuk mesaj, arkasındaki bütün mesajları bekletebilir. Yeniden deneme ve DLQ bunu nasıl çözer, tüketici eklemek ne zaman işe yarar?',
        tags: 'Yazılım, Apache Kafka', date: '2026-12-25', minutes: 3,
        cover: pic('kafka-kuyruk-simulasyonu-eda-derya-toper', 'Dört bölümlü Kafka kuyruğunda bekleyen mesajlar, aralarında siyah bir bozuk mesaj ve sağda üç tüketici'),
    },
    {
        slug: 'kod-yazmadan-is-akisi',
        title: 'Kod yazmadan iş akışı nasıl kurulur?',
        excerpt: 'Var olan servisler birer kutu, kurallar aradaki çizgiler. Kod bilmeden kurulan bir akışın arkasında neler olur?',
        tags: 'Yazılım, .NET, Low-code', date: '2026-12-25', minutes: 2,
        cover: pic('is-akisi-platformu-eda-derya-toper', 'Başvuru, onay koşulu, belge oluşturma ve SMS gönderme adımlarından oluşan görsel iş akışı'),
    },
    {
        slug: 'ters-kinematik-nedir',
        title: 'Ters kinematik nedir? Robot kol açılarını bulmak',
        excerpt: 'Elini nereye koyacağını biliyorsun ama dirseğin kaç derece dönecek? Robot kolun açılarını bir üçgenle hesaplıyoruz.',
        tags: 'Robotik, Kinematik, Matematik', date: '2026-12-25', minutes: 2,
        cover: pic('ters-kinematik-robot-kol-acilari', 'Robot kolun a1, a2, a3 uzunlukları, θ2 ve θ3 eklem açıları ve hedefe olan r uzaklığını gösteren ters kinematik çizimi'),
    },
    {
        slug: 'resim-cizen-robot',
        title: 'Resim çizen robot kalemi nasıl taşır?',
        excerpt: 'İki kol, tek kalem. Motorlar yalnızca dönebilirken kâğıda düzgün bir çizgi çizmenin yolu.',
        tags: 'Robotik, Mekanik, C#', date: '2026-12-25', minutes: 3,
        cover: pic('resim-cizen-robot-eda-derya-toper', 'İki kolunun birleştiği kalemle kâğıda çiçek deseni çizen robotun üstten görünüşü'),
    },
    {
        slug: 'jiroskop-ve-ivmeolcer-farki',
        title: 'Jiroskop ile ivmeölçer farkı nedir?',
        excerpt: 'Biri aşağının neresi olduğunu bilir, öbürü ne kadar hızlı döndüğünü. Unity’deki araba projemle iki sensörün farkı.',
        tags: 'Elektronik, Sensör, Unity3D', date: '2026-12-25', minutes: 3,
        cover: pic('jiroskop-ivmeolcer-telefonla-araba-eda-derya-toper', 'Eğilen telefonun ekranında yola göre dönen araba ve telefonun çevresindeki x, y, z eksenleri ile dönüş oku'),
    },
    {
        slug: 'hedef-takip-eden-robot',
        title: 'Bir robot doğru hedefi nasıl seçer?',
        excerpt: 'Etrafta pembe bir kare ve küçük bir daire de var. Robotun büyük pembe daireyi bulup izlemesi için üç eleme yetiyor.',
        tags: 'Robotik, Görüntü işleme', date: '2026-12-25', minutes: 2,
        cover: pic('hedef-takip-eden-robot-eda-derya-toper', 'Kamerasının görüş alanındaki pembe daireyi hedef seçip izleyen mobil robotun üstten görünüşü'),
    },
]

export const findLocal = (slug: string) => LOCAL_POSTS.find(p => p.slug === slug)

/** Yazı listesi ve yazı sayfası veritabanı kaydı beklediği için aynı biçime çevrilir. */
export const asPost = (p: LocalPost, i = 0): Post => ({
    id: -1 - i, title: p.title, slug: p.slug, content: null, excerpt: p.excerpt,
    cover_image_url: p.cover.src, cover_image_alt: p.cover.alt, published: true, published_at: p.date,
    author: 'Eda Derya Toper', tags: p.tags, reading_time: p.minutes, language: 'tr', created_at: p.date, updated_at: null,
})
export const LOCAL_AS_POSTS = LOCAL_POSTS.map(asPost)
