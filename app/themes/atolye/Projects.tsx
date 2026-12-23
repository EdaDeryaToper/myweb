"use client"

import React from 'react'
import { PROJECTS } from '../../constants'
import { useLanguage } from '../../context/LanguageContext'
import { copy } from './copy'

export default function AtolyeProjects() {
    const { language } = useLanguage()
    const c = copy[language]
    return (
        <div className="at-wrap at-section">
            <ul className="at-projects">
                {PROJECTS.map(p => (
                    <li key={p.id}>
                        <h2>{p.title}</h2>
                        <div>
                            <p lang="en">{p.description}</p>
                            <p className="at-meta"><span>{p.tags.join(', ')}</span><span>{c.status[p.status]}</span></p>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}
