"use client"

import React from 'react'
import { SKILLS } from '../../constants'

// Aynı içerik, okunur yazımla. Listede olmayan ad alt çizgisi boşluğa çevrilerek yazılır.
const NAMES: Record<string, string> = {
    'ASP.NET_CORE': 'ASP.NET Core',
    PYTHON: 'Python',
    REACT_NEXT: 'React, Next.js',
    DATABASE_SYSTEMS: 'Database systems',
    MESSAGE_BROKERS: 'Message brokers',
    DEVOPS_TOOLS: 'DevOps tools',
}

const at = (r: number, level: number) => {
    const a = Math.PI * (1 - level / 100)
    return `${(100 + r * Math.cos(a)).toFixed(1)} ${(96 - r * Math.sin(a)).toFixed(1)}`
}

// Seviye, 0-180 derece dönen bir servonun açısı olarak çizilir.
function Servo({ level }: { level: number }) {
    return (
        <svg viewBox="15 3 178 109" aria-hidden="true">
            <path d={`M${at(84, 0)}A84 84 0 0 1 ${at(84, 100)}Z`} className="at-dial" />
            {[0, 25, 50, 75, 100].map(l => <path key={l} d={`M${at(76, l)}L${at(84, l)}`} className="at-tick" />)}
            <path d={`M${at(84, 0)}A84 84 0 0 1 ${at(84, level)}`} className="at-sweep" />
            <path d="M74 112V100C74 82 126 82 126 100V112Z" className="at-hub" />
            <path d={`M100 96L${at(66, level)}`} className="at-link-edge" />
            <path d={`M100 96L${at(66, level)}`} className="at-link" />
            <circle cx="100" cy="96" r="4" className="at-pin" />
            <circle r="7.5" transform={`translate(${at(84, level)})`} className="at-dot" />
        </svg>
    )
}

export default function AtolyeSkills() {
    return (
        <div className="at-wrap at-section">
            <ul className="at-skills" lang="en">
                {SKILLS.map(s => (
                    <li key={s.name}>
                        <Servo level={s.level} />
                        <div>
                            <h2>{NAMES[s.name] ?? s.name.replace(/_/g, ' ')} <span>{s.level}</span></h2>
                            <p>{s.subtext.split('//').map(x => x.trim()).join(', ')}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}
