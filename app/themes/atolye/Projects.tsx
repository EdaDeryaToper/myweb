"use client"

import React from 'react'
import Link from 'next/link'
import { useLanguage } from '../../context/LanguageContext'
import Arm from './Arm'
import { copy, TARGETS } from './copy'
import { PROJECTS, type ProjectId } from './cv'
import Simulation from './Simulation'

// Projenin nasıl çalıştığını anlatan yazı (app/posts)
const POSTS: Record<ProjectId, string> = {
    workflow: 'kod-yazmadan-is-akisi', kafka: 'kafka-yeniden-deneme-ve-dlq', arm: 'vr-ile-robot-kol-kontrolu',
    ocr: 'barkodlu-etiket-okuma', draw: 'resim-cizen-robot', track: 'hedef-takip-eden-robot',
}

export default function AtolyeProjects() {
    const { language } = useLanguage()
    const c = copy[language]
    return (
        <div className="at-wrap at-projects">
            {PROJECTS.map(p => (
                <article key={p.id} id={p.id}>
                    {p.id === 'arm'
                        ? <div className="at-sim at-sim-arm"><Arm target={TARGETS['/']} detailed copy={c.arm} /></div>
                        : <Simulation id={p.id} title={p.title[language]} />}
                    <div>
                        <h2>{p.title[language]}</h2>
                        <p className="at-meta">{p.where && <span>{p.where[language]}</span>}<span>{p.when[language]}</span></p>
                        <p>{p.text[language]}</p>
                        <p className="at-how">{p.how[language]}</p>
                        <p className="at-meta">{p.tech}</p>
                        <div className="at-actions">
                            <Link href={`/blog/${POSTS[p.id]}`} className="at-button">{c.howPost}</Link>
                            {p.id === 'arm' && <Link href="/publications" className="at-button">{c.readPaper}</Link>}
                        </div>
                    </div>
                </article>
            ))}
            <p className="at-meta at-disclaimer">{c.simNote}</p>
        </div>
    )
}
