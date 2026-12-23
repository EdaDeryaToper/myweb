"use client"

import React from 'react'
import Link from 'next/link'
import { useLanguage } from '../../context/LanguageContext'
import { PUBLICATION } from '../../publications/data'
import { copy } from './copy'
import { PROJECTS, ROLES } from './cv'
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
                    <h2>{c.paperIntro}</h2>
                    <div>
                        <Link href="/publications" className="at-big" lang="en">{PUBLICATION.title}</Link>
                        <p>{c.paperNote}</p>
                        <Link href="/publications" className="at-button">{c.readPaper}</Link>
                    </div>
                </div>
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
