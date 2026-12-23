"use client"

import React, { useState } from 'react'
import { LINKS } from './copy'

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
const ICONS: Record<string, React.ReactNode> = {
    GitHub: <path {...line} d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />,
    LinkedIn: <g {...line}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><path d="M2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></g>,
    ResearchGate: <g {...line} strokeWidth="2"><path d="M3 20V5h4.500a4 4 0 0 1 0 8H3M7.500 13l4 7" /><path d="M21.500 7.500A4 4 0 0 0 14 9v6.500a3.800 3.800 0 0 0 7.500 0V13H18.500" /></g>,
    'Google Scholar': <g {...line}><path d="M12 4 1.500 9.500 12 15l10.500-5.500z" /><path d="M6 12v5c3 3 9 3 12 0v-5M22.500 9.500V16" /></g>,
}

/** Sol üst köşedeki küçük terminal: boş bekler, bir ikonun üstüne gelince komutu yazar. */
export default function Terminal() {
    const [on, setOn] = useState<string | null>(null)
    const command = on && `open ${on.toLowerCase().replace(' ', '-')}`
    return (
        <div className="at-term">
            <div className="at-term-bar" aria-hidden="true"><i /><i /><i /></div>
            <p aria-hidden="true">~ $ {command && <span key={command} style={{ '--n': command.length } as React.CSSProperties}>{command}</span>}<b /></p>
            <ul onPointerLeave={() => setOn(null)}>
                {LINKS.map(l => (
                    <li key={l.href}>
                        <a href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.label} title={l.label}
                           onPointerEnter={() => setOn(l.label)} onFocus={() => setOn(l.label)} onBlur={() => setOn(null)}>
                            <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true">{ICONS[l.label]}</svg>
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    )
}
