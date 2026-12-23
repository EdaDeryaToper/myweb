"use client"

import React, { useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { copy } from './copy'
import { EDUCATION, ROLES, SKILL_GROUPS } from './cv'

const USED = new Set(ROLES.flatMap(r => r.tech))

export default function AtolyeSkills() {
    const { language } = useLanguage()
    const c = copy[language]
    const [picked, setPicked] = useState<string | null>(null)

    return (
        <div className="at-wrap at-cv" data-picked={picked ? '' : undefined}>
            <section className="at-groups">
                {SKILL_GROUPS.map(g => (
                    <div key={g.name.en}>
                        <h2>{g.name[language]}</h2>
                        <ul lang="en">
                            {g.items.map(s => (
                                <li key={s}>
                                    {USED.has(s)
                                        ? <button type="button" aria-pressed={picked === s} onClick={() => setPicked(picked === s ? null : s)}>{s}</button>
                                        : <span>{s}</span>}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
                <div>
                    <h2>{c.foreign}</h2>
                    <p>{c.english}</p>
                </div>
            </section>

            <section className="at-roles">
                <h2>{c.experience}</h2>
                <ol>
                    {ROLES.map(r => (
                        <li key={r.id} data-hit={picked && r.tech.includes(picked) ? '' : undefined}>
                            <p className="at-when">{r.when[language]}</p>
                            <h3>{r.title[language]}</h3>
                            <p className="at-place">{r.place[language]}</p>
                            <p>{r.text[language]}</p>
                            {picked && r.tech.includes(picked) && <p className="at-hit">{c.usedHere.replace('{x}', picked)}</p>}
                        </li>
                    ))}
                </ol>
                <h2>{c.education}</h2>
                <ol>
                    {EDUCATION.map(e => (
                        <li key={e.when}>
                            <p className="at-when">{e.when}</p>
                            <h3>{e.title[language]}</h3>
                            <p className="at-place">{e.place[language]}</p>
                        </li>
                    ))}
                </ol>
            </section>
        </div>
    )
}
