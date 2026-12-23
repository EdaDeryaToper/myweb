"use client"

import React, { useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { translations } from '../../translations'
import { PUBLICATION } from '../../publications/data'
import Arm from './Arm'
import { copy, TARGETS } from './copy'
import { PAPER_FACTS } from './cv'

export default function AtolyePublications() {
    const { language } = useLanguage()
    const t = translations[language].publications
    const c = copy[language]
    const [open, setOpen] = useState(false)
    const [copied, setCopied] = useState(false)

    const copyAbstract = async () => {
        await navigator.clipboard.writeText(PUBLICATION.abstract)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <article className="at-wrap at-section at-paper">
            <header>
                <div>
                    <h2 lang="en">{PUBLICATION.title}</h2>
                    <div className="at-actions">
                        <button type="button" className="at-button at-button-main" aria-expanded={open} onClick={() => setOpen(o => !o)}>
                            {open ? t.closePdf : t.viewPdf}
                        </button>
                        <a className="at-button" href={PUBLICATION.pdfUrl} target="_blank" rel="noopener noreferrer">{t.openNewTab}</a>
                    </div>
                </div>
                <figure>
                    <div className="at-sim at-sim-arm"><Arm target={TARGETS['/publications']} detailed controller copy={{ ...c.arm, ...c.vr }} /></div>
                    <figcaption>{c.vr.note}</figcaption>
                </figure>
            </header>

            {open && <iframe className="at-pdf" src={PUBLICATION.pdfUrl} title={PUBLICATION.title} />}

            <div className="at-paper-body">
                <div className="at-paper-side">
                    <p lang="en"><b>{PUBLICATION.journal}</b><br />{PUBLICATION.vol}</p>
                    <p>{c.indexed}<br /><a href={`https://doi.org/${PAPER_FACTS.doi}`} target="_blank" rel="noopener noreferrer">DOI {PAPER_FACTS.doi}</a><br />{c.thesis} {PAPER_FACTS.thesis}</p>
                    <h3>{c.authors}</h3>
                    <ul>{PUBLICATION.authors.map(a => <li key={a.name}>{a.name}</li>)}</ul>
                    <p lang="en">{PUBLICATION.affiliation}</p>
                    <h3>{t.keywords}</h3>
                    <p lang="en">{PUBLICATION.keywords.join(', ')}</p>
                    <h3>{t.accessLinks}</h3>
                    <ul>
                        {PUBLICATION.links.map(l => <li key={l.url}><a href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a></li>)}
                    </ul>
                </div>
                <div className="at-abstract">
                    <h3>{t.abstract}</h3>
                    <div lang="en">{PUBLICATION.abstract.split('\n\n').map(p => <p key={p.slice(0, 24)}>{p}</p>)}</div>
                    <button type="button" className="at-button" onClick={copyAbstract}><span aria-live="polite">{copied ? t.copied : c.copyAbstract}</span></button>
                </div>
            </div>
        </article>
    )
}
