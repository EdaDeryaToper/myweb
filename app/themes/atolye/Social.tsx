"use client"

import React from 'react'
import { LINKS } from './copy'

/* Hepsi aynı kutuda, aynı çizgi kalınlığında ve aynı boyda (yaklaşık 20×18) çizildi */
const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
const ICONS: Record<string, React.ReactNode> = {
    GitHub: <path {...line} strokeWidth={2.18} transform="translate(1.7 2.5) scale(0.825)" d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />,
    LinkedIn: <g {...line}><path d="M9.5 20.5v-7a5.7 5.7 0 0 1 11.5 0v7h-3.8v-6.8a1.95 1.95 0 0 0-3.9 0v6.8z" /><path d="M3 9.5h3.5v11H3z" /><circle cx="4.75" cy="5" r="1.75" /></g>,
    ResearchGate: <g {...line}><path d="M3 20.3V3.7h3.8a4.3 4.3 0 0 1 0 8.6H3M6.8 12.3l4 8" /><path d="M21 7.7a3.6 4 0 0 0-7.2 0v8.6a3.6 4 0 0 0 7.2 0V13h-3" /></g>,
    'Google Scholar': <g {...line}><path d="M12 3.7 2.5 9.2 12 14.7l9.5-5.5z" /><path d="M6 12v5.7c3 3.4 9 3.4 12 0V12M21.5 9.2v7" /></g>,
}

/** Sol üst köşe: imleci yanıp sönen terminal işareti ve yanında bağlantı ikonları. */
export default function Social() {
    return (
        <div className="at-social">
            <svg className="at-prompt" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                <g {...line}>
                    <rect x="2.5" y="3.7" width="19" height="16.6" rx="2.5" />
                    <path d="M6.5 8.5 10 12l-3.5 3.5" />
                    <path className="at-cursor" d="M12.5 15.5h5" />
                </g>
            </svg>
            <ul>
                {LINKS.map(l => (
                    <li key={l.href}>
                        <a href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.label} title={l.label}>
                            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">{ICONS[l.label]}</svg>
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    )
}
