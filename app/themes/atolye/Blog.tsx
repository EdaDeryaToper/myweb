"use client"

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { supabase, type Post } from '../../lib/supabase'
import { useLanguage } from '../../context/LanguageContext'
import { translations } from '../../translations'
import { useTheme } from '../theme'
import { copy } from './copy'

export const formatDate = (iso: string, language: 'tr' | 'en') =>
    new Date(iso).toLocaleDateString(language === 'tr' ? 'tr-TR' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' })

export function usePosts(limit = 200) {
    const { language } = useLanguage()
    const active = useTheme() === 'atolye'
    const [result, setResult] = useState<{ key: string; posts: Post[]; failed: boolean } | null>(null)

    useEffect(() => {
        if (!active) return
        let stale = false
        supabase
            .from('technical_posts')
            .select('id, title, slug, excerpt, published_at, author, tags, reading_time, language')
            .eq('published', true)
            .eq('language', language)
            .order('published_at', { ascending: false })
            .limit(limit)
            .then(({ data, error }) => {
                if (!stale) setResult({ key: language, posts: (data as Post[]) || [], failed: !!error })
            })
        return () => { stale = true }
    }, [active, language, limit])

    const ready = result?.key === language
    return { posts: ready ? result.posts : [], loading: !ready, failed: ready && result.failed }
}

export function PostList({ posts }: { posts: Post[] }) {
    const { language } = useLanguage()
    const t = translations[language]
    return (
        <ul className="at-posts">
            {posts.map(post => (
                <li key={post.id}>
                    <Link href={`/blog/${post.slug}`}>
                        <h3>{post.title}</h3>
                        {post.excerpt && <p>{post.excerpt}</p>}
                        <span className="at-meta">
                            {post.published_at && <time dateTime={post.published_at}>{formatDate(post.published_at, language)}</time>}
                            {post.reading_time && <span>{post.reading_time} {t.blog.readingTime}</span>}
                            {post.tags && <span>{post.tags.split(',').map(s => s.trim()).join(', ')}</span>}
                        </span>
                    </Link>
                </li>
            ))}
        </ul>
    )
}

export default function AtolyeBlog() {
    const { language } = useLanguage()
    const c = copy[language]
    const { posts, loading, failed } = usePosts()
    const note = loading ? c.loading : failed ? c.postsError : posts.length ? '' : c.noPosts
    return (
        <div className="at-wrap at-section">
            {note ? <p className="at-note" role="status">{note}</p> : <PostList posts={posts} />}
        </div>
    )
}
