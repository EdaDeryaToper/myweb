"use client"

import React, { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { useTheme } from '../theme'
import type { Theme } from '../config'
import type { ProjectId } from './cv'
import { Drawer, font, Queue, Reader, Tracker, Workflow, type Labels, type Sim } from './sims'

export type SimId = Exclude<ProjectId, 'arm'>

const LABELS: Record<'tr' | 'en', Record<SimId, Labels>> = {
    tr: {
        workflow: { start: 'Başvuru geldi', cond: 'Onaylandı mı?', doc: 'Belge oluştur', sms: 'SMS gönder', push: 'Bildirim gönder', yes: 'Evet', no: 'Hayır' },
        kafka: { wait: 'Bekleyen', handled: 'İşlenen', topic: 'Kuyruk', consumer: 'Tüketici' },
        ocr: { list: 'Okunan' },
        draw: { empty: 'Buraya çiz' },
        track: { circle: 'Pembe daire', square: 'Sarı kare', triangle: 'Yeşil üçgen', small: 'Küçük daire' },
    },
    en: {
        workflow: { start: 'New application', cond: 'Approved?', doc: 'Create document', sms: 'Send SMS', push: 'Send notification', yes: 'Yes', no: 'No' },
        kafka: { wait: 'Waiting', handled: 'Handled', topic: 'Queue', consumer: 'Consumers' },
        ocr: { list: 'Read' },
        draw: { empty: 'Draw here' },
        track: { circle: 'Pink circle', square: 'Yellow square', triangle: 'Green triangle', small: 'Small circle' },
    },
}
const UI = {
    tr: { run: 'Çalıştır', yes: 'Koşul: Evet', no: 'Koşul: Hayır', rate: 'Gelen mesaj', consumers: 'Tüketici', less: 'Tüketici azalt', more: 'Tüketici ekle', bad: 'Bozuk mesaj yolla', clear: 'Kâğıdı temizle', sample: 'Örneği çiz', next: 'Hedefi değiştir', shuffle: 'Yeni komponentler', aria: 'Etkileşimli simülasyon' },
    en: { run: 'Run', yes: 'Condition: Yes', no: 'Condition: No', rate: 'Incoming messages', consumers: 'Consumers', less: 'Remove a consumer', more: 'Add a consumer', bad: 'Send a bad message', clear: 'Clear the paper', sample: 'Draw the sample', next: 'Change target', shuffle: 'New components', aria: 'Interactive simulation' },
}
const make = { workflow: () => new Workflow(), kafka: () => new Queue(), ocr: () => new Reader(), draw: () => new Drawer(), track: () => new Tracker() }

/** Görünürken çalışan tuval. still: ana sayfadaki izlenen, dokunulmayan hâli. */
export default function Simulation({ id, title, still = false, theme = 'atolye' }: { id: SimId; title: string; still?: boolean; theme?: Theme }) {
    const { language } = useLanguage()
    const active = useTheme() === theme
    const canvas = useRef<HTMLCanvasElement>(null)
    const [sim] = useState<Sim & { labels: Labels }>(() => make[id]())
    const wake = useRef<() => void>(() => {})
    const [yes, setYes] = useState(true)
    const [rate, setRate] = useState(6)
    const [consumers, setConsumers] = useState(2)
    const t = UI[language]

    useEffect(() => {
        const el = canvas.current
        const c = el?.getContext('2d')
        if (!el || !c || !active) return
        Object.assign(sim.labels, LABELS[language][id])
        font.family = getComputedStyle(el).fontFamily
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        let frame = 0, last = 0, visible = false, ready = false, until = 0

        const paint = () => {
            if (!ready) return
            const d = Math.min(2, window.devicePixelRatio || 1)
            c.setTransform(d, 0, 0, d, 0, 0)
            c.clearRect(0, 0, el.clientWidth, el.clientHeight)
            sim.draw(c)
        }
        const tick = (now: number) => {
            sim.step(Math.min(0.05, (now - last) / 1000))
            last = now
            paint()
            frame = visible && (!calm || now < until) ? requestAnimationFrame(tick) : 0
        }
        const start = () => { if (!frame && ready && visible && (!calm || performance.now() < until)) { last = performance.now(); frame = requestAnimationFrame(tick) } }
        // Az hareket isteyende simülasyon yalnızca bir şeye dokununca birkaç saniye çalışır
        wake.current = () => { until = performance.now() + 9000; start() }

        const resize = new ResizeObserver(() => {
            const d = Math.min(2, window.devicePixelRatio || 1)
            if (!el.clientWidth) return
            el.width = el.clientWidth * d; el.height = el.clientHeight * d
            sim.size(el.clientWidth, el.clientHeight)
            ready = true
            paint()
            start()
        })
        const watch = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start() })
        resize.observe(el); watch.observe(el)
        document.fonts?.ready.then(paint)

        const at = (e: { clientX: number; clientY: number }): [number, number] => { const r = el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] }
        let holding = false
        const down = (e: PointerEvent) => { if (sim.down?.(...at(e))) { holding = true; el.setPointerCapture(e.pointerId); wake.current() } }
        const move = (e: PointerEvent) => { if (holding) { sim.move?.(...at(e)); wake.current() } }
        const up = () => { if (holding) { holding = false; sim.up?.(); wake.current() } }
        // Parmak bir parçayı tutmuyorsa sayfa normal kaysın
        const touch = (e: TouchEvent) => { if (holding) e.preventDefault() }
        if (!still) {
            el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move)
            el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up)
            el.addEventListener('touchstart', touch, { passive: false }); el.addEventListener('touchmove', touch, { passive: false })
        }
        return () => {
            cancelAnimationFrame(frame); resize.disconnect(); watch.disconnect(); wake.current = () => {}
            el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move)
            el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up)
            el.removeEventListener('touchstart', touch); el.removeEventListener('touchmove', touch)
        }
    }, [active, id, language, sim, still])

    const act = (fn: () => void) => () => { fn(); wake.current() }

    return (
        <div className={`at-sim at-sim-${id}`}>
            <canvas ref={canvas} role="img" aria-label={`${title}. ${t.aria}`} />
            {!still && (
                <div className="at-controls">
                    {sim instanceof Workflow && <>
                        <button type="button" onClick={act(() => sim.choose(yes))}>{t.run}</button>
                        <button type="button" onClick={act(() => { setYes(!yes); sim.choose(!yes) })}>{yes ? t.yes : t.no}</button>
                    </>}
                    {sim instanceof Queue && <>
                        <label>{t.rate}<input type="range" min="1" max="14" value={rate} onChange={e => { const v = +e.target.value; setRate(v); act(() => sim.setRate(v))() }} /></label>
                        <span className="at-stepper">
                            <button type="button" aria-label={t.less} disabled={consumers < 2} onClick={act(() => { sim.setConsumers(consumers - 1); setConsumers(consumers - 1) })}>−</button>
                            <span aria-live="polite">{t.consumers} {consumers}</span>
                            <button type="button" aria-label={t.more} disabled={consumers > 3} onClick={act(() => { sim.setConsumers(consumers + 1); setConsumers(consumers + 1) })}>+</button>
                        </span>
                        <button type="button" onClick={act(() => sim.breakOne())}>{t.bad}</button>
                    </>}
                    {sim instanceof Drawer && <>
                        <button type="button" onClick={act(() => sim.clear())}>{t.clear}</button>
                        <button type="button" onClick={act(() => sim.sample())}>{t.sample}</button>
                    </>}
                    {sim instanceof Reader && <button type="button" onClick={act(() => sim.shuffle())}>{t.shuffle}</button>}
                    {sim instanceof Tracker && <button type="button" onClick={act(() => sim.nextTarget())}>{t.next}</button>}
                </div>
            )}
        </div>
    )
}
