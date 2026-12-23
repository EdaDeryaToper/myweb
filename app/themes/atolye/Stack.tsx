"use client"

import React, { useCallback, useEffect, useRef, useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { useTheme } from '../theme'
import { copy } from './copy'
import { LAYERS } from './cv'

const N = LAYERS.length

/** Full stack: pembe küre bir istektir, arayüzden altyapıya iner ve yanıtla geri çıkar. */
export default function Stack() {
    const { language } = useLanguage()
    const active = useTheme() === 'atolye'
    const c = copy[language].stack
    const list = useRef<HTMLOListElement>(null)
    const [step, setStep] = useState(0) // 0..N-1 iniş, N..2N-2 çıkış
    const [running, setRunning] = useState(false)
    const layer = step < N ? step : 2 * N - 2 - step

    const send = useCallback(() => { setStep(0); setRunning(true) }, [])

    useEffect(() => {
        if (!running) return
        const id = window.setTimeout(() => {
            if (step >= 2 * N - 2) setRunning(false)
            else setStep(step + 1)
        }, step === 0 || step === N - 1 ? 620 : 430)
        return () => window.clearTimeout(id)
    }, [running, step])

    // Bölüm ilk göründüğünde bir kez kendiliğinden çalışır
    useEffect(() => {
        const el = list.current
        if (!el || !active || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        const watch = new IntersectionObserver(([e]) => { if (e.isIntersecting) { watch.disconnect(); send() } }, { threshold: 0.55 })
        watch.observe(el)
        return () => watch.disconnect()
    }, [active, send])

    return (
        <section className="at-wrap at-stack-section">
            <div className="at-stack-text">
                <h2>{c.title}</h2>
                <p>{c.text}</p>
                <button type="button" className="at-button at-button-main" onClick={send}>{c.send}</button>
                <p className="at-stack-state" aria-hidden="true">{running ? (step < N ? c.down : c.up) : c.idle}</p>
            </div>
            <ol ref={list} className="at-stack" style={{ '--layer': layer } as React.CSSProperties}>
                {LAYERS.map((l, i) => (
                    <li key={l.tech} data-on={running && i === layer ? '' : undefined} style={{ zIndex: N - i }}>
                        <svg viewBox="0 0 260 128" aria-hidden="true">
                            <path d="M10 58V72L130 124L250 72V58L130 110Z" fill={l.side} />
                            <path d="M130 6L250 58L130 110L10 58Z" fill={l.color} />
                            <ellipse cx="130" cy="58" rx="24" ry="10.5" fill={l.side} />
                        </svg>
                        <div><b>{l.name[language]}</b><span lang="en">{l.tech}</span></div>
                    </li>
                ))}
                <li className="at-stack-ball" aria-hidden="true" />
            </ol>
        </section>
    )
}
