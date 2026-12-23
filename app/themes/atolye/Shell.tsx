"use client"

import React, { useEffect, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLanguage } from '../../context/LanguageContext'
import { translations } from '../../translations'
import { ThemeSwitcher } from '../theme'
import Arm from './Arm'
import { copy, LINKS, NAV, ROUTES, TARGETS, type Route } from './copy'

/** "ed" monogramı: d'nin sapı dirsekten bükülüp pembe küreye uzanan robot koldur. Dosyası: public/logo.svg */
const Mark = () => (
    <svg className="at-mark" viewBox="8 8 160 97" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 76H58A22 22 0 1 0 50.5 92.5" />
            <circle cx="104" cy="76" r="22" />
            <path d="M126 98V34" />
        </g>
        <g className="at-mark-arm">
            <path d="M126 34L154 21" fill="none" stroke="currentColor" strokeWidth="12" strokeLinecap="round" />
            <circle cx="156" cy="20" r="11" fill="var(--at-pink)" />
        </g>
        <circle cx="126" cy="34" r="2.6" fill="var(--at-ground)" />
    </svg>
)

const onScroll = (cb: () => void) => {
    window.addEventListener('scroll', cb, { passive: true })
    return () => window.removeEventListener('scroll', cb)
}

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
        '/': t.home.description,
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
                    {home ? <h1>Eda Derya Toper</h1> : <h1>{c.title[route] ?? c.nav[route]}</h1>}
                    {home && <p className="at-role" lang="en">{c.role}</p>}
                    {lead && <p className="at-lead">{lead}</p>}
                </div>
                {/* Projeler ve iletişim sayfalarında kol sayfanın içinde durur */}
                {route !== '/projects' && route !== '/contact' && (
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
    const atTop = useSyncExternalStore(onScroll, () => window.scrollY < 24, () => true)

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
                    <Link href="/" className={pathname === '/' && atTop ? 'at-brand at-brand-big' : 'at-brand'} aria-label="Eda Derya Toper" onClick={() => setOpen(false)}>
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
