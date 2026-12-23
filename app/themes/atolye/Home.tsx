"use client"

import React from 'react'
import Link from 'next/link'
import { useLanguage } from '../../context/LanguageContext'
import { translations } from '../../translations'
import { PUBLICATION } from '../../publications/data'
import { copy } from './copy'
import { PostList, usePosts } from './Blog'

export default function AtolyeHome() {
    const { language } = useLanguage()
    const c = copy[language]
    const t = translations[language]
    const { posts } = usePosts(3)

    return (
        <>
            <section className="at-front">
                <div className="at-wrap">
                    <ul>
                        <li>{t.home.location}</li>
                        <li>{t.home.specialization}</li>
                        <li>{t.home.availability}</li>
                    </ul>
                    <p className="at-hint">{c.arm.hint} <Link href="/publications">{c.arm.source}</Link></p>
                </div>
            </section>

            <section className="at-wrap at-paper-intro">
                <h2>{c.paperIntro}</h2>
                <div>
                    <Link href="/publications" className="at-big" lang="en">{PUBLICATION.title}</Link>
                    <p lang="en">{PUBLICATION.journal}<br />{PUBLICATION.vol}</p>
                    <Link href="/publications" className="at-button">{c.readPaper}</Link>
                </div>
            </section>

            {posts.length > 0 && (
                <section className="at-wrap at-latest">
                    <h2>{c.latest}</h2>
                    <div>
                        <PostList posts={posts} />
                        <Link href="/blog" className="at-button">{c.allPosts}</Link>
                    </div>
                </section>
            )}
        </>
    )
}
