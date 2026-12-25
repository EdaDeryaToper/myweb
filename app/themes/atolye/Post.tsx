"use client"

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { EditorContent, useEditor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight'
import { common, createLowlight } from 'lowlight'
import type { Post } from '../../lib/supabase'
import { useLanguage } from '../../context/LanguageContext'
import { translations } from '../../translations'
import { copy } from './copy'
import { formatDate } from './Blog'

const lowlight = createLowlight(common)

interface Heading { id: string; text: string; level: number }

/** Okudukça katlı hâlden düz hâle açılan küçük kol. */
function ReadingArm({ progress, label }: { progress: number; label: string }) {
    const a = 150 - 140 * progress   // omuz
    const b = a - 165 * (1 - progress) // ön kolun yatayla açısı
    const at = (x: number, y: number, r: number, d: number) => [x + r * Math.cos(d * Math.PI / 180), y - r * Math.sin(d * Math.PI / 180)]
    const [ex, ey] = at(62, 78, 58, a)
    const [tx, ty] = at(ex, ey, 52, b)
    return (
        <div className="at-reading" role="img" aria-label={`${label}: ${Math.round(progress * 100)}%`}>
            <svg viewBox="0 0 190 104" aria-hidden="true">
                <path d="M46 104V88C46 74 78 74 78 88V104Z" fill="#fff" stroke="#a99bb2" />
                <path d={`M62 78L${ex} ${ey}L${tx} ${ty}`} fill="none" stroke="#a99bb2" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
                <path d={`M62 78L${ex} ${ey}L${tx} ${ty}`} fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="62" cy="78" r="2.5" fill="#8d7f97" /><circle cx={ex} cy={ey} r="2.5" fill="#8d7f97" />
                <circle cx={tx} cy={ty} r="6.5" fill="var(--at-pink)" />
            </svg>
            <span aria-hidden="true">{label} {Math.round(progress * 100)}%</span>
        </div>
    )
}

/** Yazının çerçevesi: başlık, kapak, içindekiler ve ilerleme. `ready` değişince başlıklar yeniden okunur. */
export function AtolyePostFrame({ post, ready, children }: { post: Post; ready: unknown; children: React.ReactNode }) {
    const { language } = useLanguage()
    const t = translations[language]
    const c = copy[language]
    const body = useRef<HTMLDivElement>(null)
    const [headings, setHeadings] = useState<Heading[]>([])
    const [current, setCurrent] = useState('')
    const [progress, setProgress] = useState(0)

    // İçerik çizilince başlıklara id verilir, içindekiler ve ilerleme bağlanır
    useEffect(() => {
        if (!ready) return
        let nodes: HTMLElement[] = []
        const onScroll = () => {
            const el = body.current
            if (!el) return
            const { top, height } = el.getBoundingClientRect()
            const span = Math.max(1, height - window.innerHeight * 0.6)
            setProgress(Math.min(1, Math.max(0, (window.innerHeight * 0.2 - top) / span)))
            setCurrent(nodes.filter(n => n.getBoundingClientRect().top < window.innerHeight * 0.3).at(-1)?.id ?? '')
        }
        const frame = requestAnimationFrame(() => {
            const root = body.current
            if (!root) return
            nodes = [...root.querySelectorAll<HTMLElement>('h2, h3')]
            nodes.forEach((n, i) => { n.id = `bolum-${i + 1}` })
            // Uzun kod satırları klavyeyle de kaydırılabilsin
            root.querySelectorAll('pre').forEach(p => { p.tabIndex = 0 })
            setHeadings(nodes.map(n => ({ id: n.id, text: n.textContent ?? '', level: n.tagName === 'H3' ? 3 : 2 })))
            onScroll()
        })
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', onScroll) }
    }, [ready])

    return (
        <>
            <div className="at-progress" aria-hidden="true"><div style={{ transform: `scaleX(${progress})` }} /></div>
            <div className="at-wrap at-post">
                <article lang={post.language}>
                    <header>
                        <Link href="/blog" className="at-back" lang={language}>{t.blog.backToBlog}</Link>
                        <h1>{post.title}</h1>
                        <p className="at-meta" lang={language}>
                            <span>{post.author}</span>
                            {post.published_at && <time dateTime={post.published_at}>{formatDate(post.published_at, language)}</time>}
                            {post.reading_time && <span>{post.reading_time} {t.blog.readingTime}</span>}
                            {post.tags && <span>{post.tags.split(',').map(s => s.trim()).join(', ')}</span>}
                        </p>
                    </header>
                    {/* eslint-disable-next-line @next/next/no-img-element -- kapak adresi yönetim panelinden serbest girilir */}
                    {post.cover_image_url && <img className="at-cover" src={post.cover_image_url} alt={post.cover_image_alt || ''} />}
                    <div ref={body}>{children}</div>
                    <Link href="/blog" className="at-button" lang={language}>{c.allPosts}</Link>
                </article>
                <aside>
                    <div className="at-aside">
                        <ReadingArm progress={progress} label={c.progress} />
                        {headings.length > 0 && (
                            <nav aria-label={t.blog.toc}>
                                <h2>{t.blog.toc}</h2>
                                <ul lang={post.language}>
                                    {headings.map(h => (
                                        <li key={h.id} data-level={h.level}>
                                            <a href={`#${h.id}`} aria-current={h.id === current ? 'location' : undefined}>{h.text}</a>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        )}
                    </div>
                </aside>
            </div>
        </>
    )
}

export default function AtolyePost({ post }: { post: Post }) {
    const editor = useEditor({
        immediatelyRender: false,
        editable: false,
        extensions: [StarterKit.configure({ codeBlock: false }), CodeBlockLowlight.configure({ lowlight })],
        content: post.content as object || null,
        editorProps: { attributes: { class: 'blog-content' } },
    })
    return <AtolyePostFrame post={post} ready={editor}><EditorContent editor={editor} /></AtolyePostFrame>
}
