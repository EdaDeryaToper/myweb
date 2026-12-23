"use client"

import React, { useEffect, useId, useRef, useSyncExternalStore } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { DEFAULT_THEME, isTheme, THEME_KEY, THEMES, type Theme } from './config'

const listeners = new Set<() => void>()

function applyTheme(theme: Theme) {
    document.documentElement.dataset.theme = theme
    listeners.forEach(l => l())
}

function subscribe(listener: () => void) {
    listeners.add(listener)
    // Başka sekmede değişen tema burada da uygulansın
    const onStorage = (e: StorageEvent) => {
        if (e.key === THEME_KEY) applyTheme(isTheme(e.newValue) ? e.newValue : DEFAULT_THEME)
    }
    window.addEventListener('storage', onStorage)
    return () => {
        listeners.delete(listener)
        window.removeEventListener('storage', onStorage)
    }
}

function readTheme(): Theme {
    const t = document.documentElement.dataset.theme
    return isTheme(t) ? t : DEFAULT_THEME
}

/** Etkin tema. Sunucuda ve ilk eşleşmede (hydration) bilinmediği için null döner. */
export function useTheme(): Theme | null {
    return useSyncExternalStore<Theme | null>(subscribe, readTheme, () => null)
}

export function setTheme(theme: Theme) {
    try { localStorage.setItem(THEME_KEY, theme) } catch { /* gizli sekmede kayıt kapalı olabilir */ }
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (calm || !document.startViewTransition) { applyTheme(theme); return }
    document.startViewTransition(() => applyTheme(theme))
}

/** İçeriği yalnızca verilen temada gösterir. Tema bilinene kadar CSS gizler (globals.css). */
export function Only({ theme, children }: { theme: Theme; children: React.ReactNode }) {
    const active = useTheme()
    if (active && active !== theme) return null
    return <div data-only={theme}>{children}</div>
}

export function ThemeView({ neon, atolye }: { neon: React.ReactNode; atolye: React.ReactNode }) {
    return (
        <>
            <Only theme="neon">{neon}</Only>
            <Only theme="atolye">{atolye}</Only>
        </>
    )
}

const LABELS = {
    tr: { legend: 'Tema', neon: 'Neon', atolye: 'Atölye' },
    en: { legend: 'Theme', neon: 'Neon', atolye: 'Workbench' },
}

// Tema değişince kabuk da değişir; klavye odağı yeni kabuktaki seçiciye taşınır.
let restoreFocus = false

export function ThemeSwitcher() {
    const { language } = useLanguage()
    const active = useTheme()
    const name = useId()
    const checkedRef = useRef<HTMLInputElement>(null)
    const t = LABELS[language]

    useEffect(() => {
        if (!restoreFocus || !active) return
        restoreFocus = false
        checkedRef.current?.focus()
    }, [active])

    return (
        <fieldset className="theme-switch">
            <legend>{t.legend}</legend>
            {THEMES.map(theme => (
                <label key={theme} title={`${t.legend}: ${t[theme]}`}>
                    <input
                        type="radio"
                        name={name}
                        value={theme}
                        checked={active === theme}
                        ref={active === theme ? checkedRef : undefined}
                        onChange={() => { restoreFocus = true; setTheme(theme) }}
                    />
                    <span className={`theme-swatch theme-swatch-${theme}`} aria-hidden="true" />
                    <span className="theme-name">{t[theme]}</span>
                </label>
            ))}
        </fieldset>
    )
}
