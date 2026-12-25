import { supabase } from './lib/supabase'
import { LOCAL_POSTS } from './posts/list'
import { BODIES } from './posts/bodies'
import type { MetadataRoute } from 'next'

const SITE = 'https://www.edaderyatoper.com'
const PAGES = ['', '/projects', '/blog', '/publications', '/skills', '/contact']

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    // Veritabanı kapalıysa data boş gelir; site içindeki yazılar yine listelenir
    const { data } = await supabase
        .from('technical_posts')
        .select('slug, published_at, created_at')
        .eq('published', true)

    return [
        ...PAGES.map(path => ({ url: SITE + path })),
        ...LOCAL_POSTS.map(p => ({
            url: `${SITE}/blog/${p.slug}`,
            lastModified: p.date,
            images: [p.cover, ...BODIES[p.slug].flatMap(b => 'img' in b ? [b.img] : [])].map(i => SITE + i.src),
        })),
        ...(data || []).filter(p => !LOCAL_POSTS.some(l => l.slug === p.slug)).map(p => ({
            url: `${SITE}/blog/${p.slug}`,
            lastModified: new Date(p.published_at || p.created_at),
        })),
    ]
}
