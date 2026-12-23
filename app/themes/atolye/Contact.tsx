"use client"

import React from 'react'
import { LINKS } from './copy'

export default function AtolyeContact() {
    return (
        <div className="at-wrap at-section">
            <ul className="at-contact">
                {LINKS.map(l => (
                    <li key={l.href}>
                        <a href={l.href} target="_blank" rel="noopener noreferrer"><b>{l.label}</b><span>{l.note}</span></a>
                    </li>
                ))}
            </ul>
        </div>
    )
}
