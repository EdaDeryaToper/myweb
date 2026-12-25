import type { Metadata } from 'next'

const COVER = '/gorseller/robot-kol-vr-kontrolu-eda-derya-toper.png'

/** Sayfaya özel başlık, açıklama ve paylaşım görseli. */
export function pageMeta(path: string, title: string, description: string, image = COVER): Metadata {
    return {
        title, description,
        alternates: { canonical: path },
        openGraph: { title, description, url: path, siteName: 'Eda Derya Toper', locale: 'tr_TR', type: 'website', images: [{ url: image, width: 1920, height: 1080 }] },
        twitter: { card: 'summary_large_image', title, description, images: [image] },
    }
}
