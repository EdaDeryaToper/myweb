"use client"

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from '../../context/LanguageContext'
import { PUBLICATION } from '../../publications/data'
import { LOCAL_AS_POSTS } from '../../posts/list'
import { PostList } from './Blog'
import { copy } from './copy'
import { PAPER_FACTS, PROJECTS, ROLES } from './cv'
import Simulation, { type SimId } from './Simulation'
import Stack from './Stack'

export default function AtolyeHome() {
    const { language } = useLanguage()
    const c = copy[language]

    return (
        <>
            <Stack />

            <section className="at-wrap at-home-projects">
                <header>
                    <h2>{c.projectsTitle}</h2>
                    <Link href="/projects" className="at-button">{c.allProjects}</Link>
                </header>
                <ul>
                    {PROJECTS.filter(p => p.id !== 'arm').map(p => (
                        <li key={p.id}>
                            <Link href={`/projects#${p.id}`}>
                                <Simulation id={p.id as SimId} title={p.title[language]} still />
                                <span><b>{p.title[language]}</b>{p.where && `${p.where[language]}, `}{p.when[language]}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="at-paper-band">
                <div className="at-wrap">
                    <a className="at-paper-page" href={PUBLICATION.pdfUrl} target="_blank" rel="noopener noreferrer">
                        <Image src="/papers/ceai-first-page.jpg" alt={c.paperPage} width={777} height={1100} sizes="(max-width: 900px) 60vw, 360px" />
                    </a>
                    <div>
                        <h2 lang="en">{PUBLICATION.title}</h2>
                        <p>{c.paperNote}</p>
                        <p><Link href="/publications" className="at-text-link">{c.paperArm}</Link></p>
                        <dl>
                            <div><dt>{c.paperFacts.journal}</dt><dd lang="en">Control Engineering and Applied Informatics (CEAI)</dd></div>
                            <div><dt>{c.paperFacts.issue}</dt><dd>{PAPER_FACTS.issue[language]}</dd></div>
                            <div><dt>{c.paperFacts.index}</dt><dd>SCI-Expanded, Scopus</dd></div>
                        </dl>
                        <div className="at-actions">
                            <a className="at-button at-button-main" href={PUBLICATION.pdfUrl} target="_blank" rel="noopener noreferrer">{c.openPaper}</a>
                            <Link href="/publications" className="at-button">{c.paperDetails}</Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="at-wrap at-home-posts">
                <header>
                    <h2>{c.postsTitle}</h2>
                    <Link href="/blog" className="at-button">{c.allPosts}</Link>
                </header>
                <PostList posts={LOCAL_AS_POSTS.slice(0, 4)} />
            </section>

            <section className="at-wrap at-home-roles">
                <h2>{c.experience}</h2>
                <div>
                    <ol>
                        {ROLES.map(r => (
                            <li key={r.id}><span>{r.when[language]}</span><b>{r.title[language]}</b><span>{r.area[language]}</span></li>
                        ))}
                    </ol>
                    <Link href="/skills" className="at-button">{c.seeExperience}</Link>
                </div>
            </section>
        </>
    )
}
