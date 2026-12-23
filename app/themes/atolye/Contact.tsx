"use client"

import React, { useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import Arm from './Arm'
import { copy, LINKS } from './copy'
import { CV_FILE } from './cv'
import type { Point } from './kinematics'

// Panelde her satırın ortasına denk gelen yükseklik ve kolun orada uzanabildiği yer
const TOP = (500 - LINKS.length * 76) / 2
const SPOTS: Point[] = LINKS.map((_, i) => {
    const z = (500 - TOP - 34 - i * 76) / 1.0638
    return [Math.sqrt(312 ** 2 - (z - 130) ** 2), z]
})

export default function AtolyeContact() {
    const { language } = useLanguage()
    const c = copy[language]
    const [on, setOn] = useState(1)

    return (
        <div className="at-wrap at-contact">
            <div className="at-reach">
                <Arm target={SPOTS[on]} detailed={false} copy={c.arm} />
                <ul style={{ '--top': `${TOP}px` } as React.CSSProperties}>
                    {LINKS.map((l, i) => (
                        <li key={l.href} data-on={i === on ? '' : undefined} style={{ '--x': SPOTS[i][0].toFixed(1) } as React.CSSProperties}>
                            <a href={l.href} target="_blank" rel="noopener noreferrer" onPointerEnter={() => setOn(i)} onFocus={() => setOn(i)}>
                                <b>{l.label}</b><span>{l.note}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
            <section className="at-cv-file">
                <svg viewBox="0 0 92 104" aria-hidden="true">
                    <path d="M22 8H86V98H22Z" fill="#cfa531" transform="rotate(5 54 53)" />
                    <path d="M12 6H76V96H12Z" fill="#fff" />
                    <path d="M22 18H40V38H22Z" fill="#b3246c" />
                    <path d="M46 21H66M46 29H60M22 50H66M22 59H66M22 68H58M22 77H66M22 86H50" stroke="#1f1a26" strokeWidth="2.5" />
                </svg>
                <div>
                    <h2>{c.cv.title}</h2>
                    <p>{c.cv.text}</p>
                </div>
                <a className="at-button" href={CV_FILE} download="Eda-Derya-Toper-CV.pdf">{c.cv.button}</a>
            </section>
        </div>
    )
}
