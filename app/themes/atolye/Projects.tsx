"use client"

import React from 'react'
import Link from 'next/link'
import { useLanguage } from '../../context/LanguageContext'
import Arm from './Arm'
import { copy, TARGETS } from './copy'
import { PROJECTS } from './cv'
import Simulation from './Simulation'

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
                        {p.id === 'arm' && <Link href="/publications" className="at-button">{c.readPaper}</Link>}
                    </div>
                </article>
            ))}
            <p className="at-meta at-disclaimer">{c.simNote}</p>
        </div>
    )
}
