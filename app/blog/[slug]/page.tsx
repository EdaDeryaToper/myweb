import { supabase, Post } from '../../lib/supabase'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import BlogPostClient, { LocalPostClient } from './BlogPostClient'
import { asPost, findLocal, LOCAL_POSTS, PICTURE_SIZE } from '../../posts/list'
import { BODIES } from '../../posts/bodies'
import Body from '../../posts/Body'

const SITE = 'https://www.edaderyatoper.com'

interface Props {
    params: Promise<{ slug: string }>
}

async function getPost(slug: string): Promise<Post | null> {
    // Önce site içindeki yazılar; veritabanı kapalı olsa da açılırlar
    const local = findLocal(slug)
    if (local) return asPost(local)
    const { data, error } = await supabase
        .from('technical_posts')
        .select('*')
        .eq('slug', slug)
        .eq('published', true)
        .single()
    if (error || !data) return null
    return data
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params
    const post = await getPost(slug)
    if (!post) return { title: 'Yazı bulunamadı' }
    return {
        title: `${post.title} | Eda Derya Toper`,
        description: post.excerpt || '',
        authors: [{ name: post.author }],
        alternates: { canonical: `/blog/${post.slug}` },
        openGraph: {
            title: post.title,
            description: post.excerpt || '',
            images: post.cover_image_url
                ? [{ url: post.cover_image_url, alt: post.cover_image_alt || post.title, ...(findLocal(slug) && PICTURE_SIZE) }]
                : [],
            type: 'article',
            publishedTime: post.published_at || undefined,
            authors: [post.author],
        },
        twitter: {
            card: 'summary_large_image',
            title: post.title,
            description: post.excerpt || '',
            images: post.cover_image_url ? [post.cover_image_url] : [],
        },
    }
}

export async function generateStaticParams() {
    const { data } = await supabase
        .from('technical_posts')
        .select('slug')
        .eq('published', true)
    return [...LOCAL_POSTS, ...(data || [])].map(post => ({ slug: post.slug }))
}

export default async function BlogPostPage({ params }: Props) {
    const { slug } = await params
    const post = await getPost(slug)
    if (!post) notFound()
    const local = findLocal(slug)
    const images = [post.cover_image_url, ...(local ? BODIES[slug].flatMap(b => 'img' in b ? [b.img.src] : []) : [])]
        .filter((src): src is string => !!src).map(src => new URL(src, SITE).href)
    const toc = local ? BODIES[slug].flatMap(b => 'h' in b ? [b.h] : []).map((text, i) => ({ id: `neon-${i + 1}`, text, level: 2 })) : []

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Article',
                        headline: post.title,
                        description: post.excerpt || '',
                        author: { '@type': 'Person', name: post.author, url: 'https://www.edaderyatoper.com' },
                        datePublished: post.published_at,
                        dateModified: post.updated_at || post.published_at,
                        image: images,
                        inLanguage: post.language,
                        url: `https://www.edaderyatoper.com/blog/${post.slug}`,
                        publisher: { '@type': 'Person', name: 'Eda Derya Toper', url: 'https://www.edaderyatoper.com' },
                    }),
                }}
            />
            {local
                ? <LocalPostClient post={post} toc={toc} neon={<Body slug={slug} prefix="neon" />} atolye={<Body slug={slug} prefix="bolum" />} />
                : <BlogPostClient post={post} />}
        </>
    )
}