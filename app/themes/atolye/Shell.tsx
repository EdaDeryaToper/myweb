"use client"

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLanguage } from '../../context/LanguageContext'
import { translations } from '../../translations'
import { ThemeSwitcher } from '../theme'
import Arm from './Arm'
import { copy, LINKS, NAV, ROUTES, TARGETS, type Route } from './copy'

const Mark = () => (
    <svg className="at-mark" viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
        <path d="M7 28 11 14 23 9" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="25" cy="8" r="5" fill="var(--at-pink)" />
    </svg>
)

const isActive = (route: Route, pathname: string) => route === '/' ? pathname === '/' : pathname.startsWith(route)

function Nav({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
    const { language } = useLanguage()
    const c = copy[language]
    return (
        <ul className="at-chain">
            {NAV.map(r => (
                <li key={r}>
                    <Link href={r} onClick={onNavigate} aria-current={isActive(r, pathname) ? 'page' : undefined}>{c.nav[r]}</Link>
                </li>
            ))}
        </ul>
    )
}

function LanguageButton() {
    const { language, setLanguage } = useLanguage()
    const next = language === 'tr' ? 'en' : 'tr'
    return (
        <button type="button" className="at-lang" lang={next} aria-label={copy[language].otherLang} onClick={() => setLanguage(next)}>
            {next.toUpperCase()}
        </button>
    )
}

/** Sayfa başlığı ve tezgâhın üstündeki kol. Yazı okuma sayfasında ve yönetimde görünmez. */
function Bench({ route }: { route: Route }) {
    const { language } = useLanguage()
    const c = copy[language]
    const t = translations[language]
    const home = route === '/'
    const lead = {
        '/': c.lead,
        '/projects': c.projectsLead,
        '/skills': c.skillsLead,
        '/blog': t.blog.subtitle,
        '/publications': t.publications.subtitle,
        '/contact': t.home.availability,
    }[route]

    return (
        <div className={home ? 'at-bench at-bench-home' : 'at-bench'}>
            <div className="at-wrap">
                <div className="at-title">
                    {home ? <h1>Eda Derya<br />Toper</h1> : <h1>{c.title[route] ?? c.nav[route]}</h1>}
                    {home && <p className="at-role" lang="en">{c.role}</p>}
                    {lead && <p className="at-lead">{lead}</p>}
                    {home && <p className="at-now">{c.now}</p>}
                </div>
                {/* Projeler sayfasında kol kendi projesinin içinde durur */}
                {route !== '/projects' && (
                    <div className="at-stage">
                        <Arm target={TARGETS[route]} detailed={home} copy={c.arm} />
                    </div>
                )}
            </div>
        </div>
    )
}

export function AtolyeTop() {
    const pathname = usePathname() ?? '/'
    const { language } = useLanguage()
    const c = copy[language]
    const [open, setOpen] = useState(false)
    const route = ROUTES.find(r => r === pathname)

    useEffect(() => {
        if (!open) return
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [open])

    return (
        <>
            <a className="at-skip" href="#icerik">{c.skip}</a>
            <header className="at-header">
                <div className="at-wrap">
                    <Link href="/" className="at-brand" aria-label="Eda Derya Toper" onClick={() => setOpen(false)}>
                        <Mark />
                        {pathname !== '/' && <span>Eda Derya Toper</span>}
                    </Link>
                    <nav className="at-nav" aria-label={c.menu}><Nav pathname={pathname} /></nav>
                    <div className="at-tools">
                        <ThemeSwitcher />
                        <LanguageButton />
                        <button type="button" className="at-menu-button" aria-expanded={open} aria-controls="at-menu" onClick={() => setOpen(o => !o)}>
                            {open ? c.close : c.menu}
                        </button>
                    </div>
                </div>
                {open && (
                    <nav id="at-menu" className="at-menu" aria-label={c.menu}>
                        <Nav pathname={pathname} onNavigate={() => setOpen(false)} />
                    </nav>
                )}
            </header>
            {route && <Bench route={route} />}
        </>
    )
}

export function AtolyeFoot() {
    const { language } = useLanguage()
    const t = translations[language]
    return (
        <footer className="at-foot">
            <div className="at-wrap">
                <p>Eda Derya Toper<br /><span>{t.home.location}</span></p>
                <ul>
                    {LINKS.map(l => <li key={l.href}><a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a></li>)}
                </ul>
            </div>
        </footer>
    )
}
