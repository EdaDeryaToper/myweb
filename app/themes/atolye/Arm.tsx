"use client"

import React, { useCallback, useEffect, useRef, useState } from 'react'
import { useTheme } from '../theme'
import type { Theme } from '../config'
import { A1, A2, A3, deg, descend, forward, inverse, reachable, WORKSPACE, type Point, type Pose } from './kinematics'

type Phase = 'search' | 'send' | 'done'
interface Copy { target: string; hint: string[]; search: string[]; send: string[]; done: string[] }

// Bulut kürenin üstünde durur; küre yukarı çıkınca yana geçer. k: küçük ekranda
// yazı okunsun diye bulutun büyütülme oranı.
const cloudSpot = ([x, z]: Point, k = 1): Point => {
    const half = 130 * k
    const cx = z < 320 ? x - 26 : x > 20 ? x - half - 42 : x + half + 42
    return [Math.min(370 - half, Math.max(half - 330, cx)), z < 320 ? z + 36 + 60 * k : z + 14]
}
const CLOUD = 'M-92 34C-126 34 -134 -2 -106 -12C-112 -44 -68 -58 -48 -38C-30 -66 24 -66 38 -40C62 -58 106 -42 100 -12C132 -6 126 34 92 34Z'

const REST: Pose = [1.9, -1.35]
const START: Point = forward(REST).tip

// Parçalar kendi ekseninde, sağa doğru çizilir. Biçimler makaledeki
// 3B yazıcıdan çıkmış koldan (Şekil 7) alınmıştır.
const UPPER = `M0 -25C24 -25 34 -17 58 -17L${A2 - 34} -22A22 22 0 0 1 ${A2} 22L64 15C38 14 26 25 0 25A25 25 0 0 1 0 -25Z`
const FORE = `M0 -21L${A3} -11.5A11.5 11.5 0 0 1 ${A3} 11.5L0 21A21 21 0 0 1 0 -21Z`
const SLOT = `M${A3 - 46} -6.5L${A3 - 16} -5V5L${A3 - 46} 6.5Z`

const rot = (x: number, z: number, a: number) => `translate(${x.toFixed(2)} ${(-z).toFixed(2)}) rotate(${(-deg(a)).toFixed(2)})`
const angle = (r: number) => `${Math.round(deg(r))}°`.replace('-', '−')
const joint1 = (p: Pose) => rot(0, A1, p[0])
const joint2 = (p: Pose) => { const { elbow } = forward(p); return rot(elbow[0], elbow[1], p[0] + p[1]) }
const wedge = (cx: number, cz: number, r: number, from: number, to: number) =>
    `M${(cx + r * Math.cos(from)).toFixed(1)} ${(-cz - r * Math.sin(from)).toFixed(1)}A${r} ${r} 0 0 ${to > from ? 0 : 1} ${(cx + r * Math.cos(to)).toFixed(1)} ${(-cz - r * Math.sin(to)).toFixed(1)}`
const cable = (p: Pose) => {
    const { elbow: [x, z] } = forward(p)
    return `M${x.toFixed(1)} ${(-z).toFixed(1)}C${(x - 74).toFixed(1)} ${(-z + 20).toFixed(1)} -118 -120 -52 -34`
}

const INITIAL = { j1: joint1(REST), j2: joint2(REST), cable: cable(REST) }

export default function Arm({ target, detailed, copy, theme = 'atolye' }: { target: Point; detailed: boolean; copy: Copy; theme?: Theme }) {
    const active = useTheme() === theme
    const svg = useRef<SVGSVGElement>(null)
    const [phase, setPhase] = useState<Phase>('search')
    const [touched, setTouched] = useState(false)
    const sim = useRef({
        goal: START, ball: START, cloud: cloudSpot(START), k: 1,
        ghost: REST, real: REST, order: REST,
        speed: [0, 0] as Pose, phase: 'search' as Phase, ticks: 0, frame: 0,
    })

    const draw = useCallback(() => {
        const root = svg.current
        if (!root) return
        const s = sim.current
        const set = (key: string, attr: string, value: string) =>
            root.querySelectorAll(`[data-k="${key}"]`).forEach(el => el.setAttribute(attr, value))
        set('r1', 'transform', joint1(s.real))
        set('r2', 'transform', joint2(s.real))
        set('g1', 'transform', joint1(s.ghost))
        set('g2', 'transform', joint2(s.ghost))
        set('cable', 'd', cable(s.real))
        set('ball', 'transform', `translate(${s.ball[0].toFixed(2)} ${(-s.ball[1]).toFixed(2)})`)

        const [cx, cz] = s.cloud, [px, pz] = s.ball
        set('cloud', 'transform', `translate(${cx.toFixed(1)} ${(-cz).toFixed(1)})`)
        ;[0.34, 0.52].forEach((k, i) => set(`puff${i}`, 'transform', `translate(${(px + (cx - px) * k).toFixed(1)} ${(-pz - (cz - pz) * k).toFixed(1)})`))

        const [t2, t3] = s.ghost
        const { elbow } = forward(s.ghost)
        set('a2', 'd', wedge(0, A1, 62, 0, t2))
        set('a3', 'd', wedge(elbow[0], elbow[1], 50, t2, t2 + t3))
        set('ext', 'transform', rot(elbow[0], elbow[1], t2))
        const label = (key: string, x: number, z: number, text: string) => {
            const el = root.querySelector(`[data-k="${key}"]`)
            if (!el) return
            el.setAttribute('x', x.toFixed(1))
            el.setAttribute('y', (-z).toFixed(1))
            el.textContent = text
        }
        label('l2', 82 * Math.cos(t2 * 0.35), A1 + 82 * Math.sin(t2 * 0.35), `θ₂ ${angle(t2)}`)
        // Dirseğin sol üstünde: kolun ve bulutun dışında kalır
        label('l3', elbow[0] - 34, elbow[1] + 30, `θ₃ ${angle(t3)}`)
    }, [])

    const run = useCallback(() => {
        const s = sim.current
        const enter = (p: Phase) => { if (s.phase !== p) { s.phase = p; setPhase(p) } }

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            s.ball = s.goal
            s.cloud = cloudSpot(s.goal, s.k)
            s.ghost = s.real = s.order = inverse(s.goal)
            draw()
            enter('done')
            return
        }
        if (s.frame) return
        const tick = () => {
            // Küre hedefe süzülür
            s.ball = [s.ball[0] + (s.goal[0] - s.ball[0]) * 0.22, s.ball[1] + (s.goal[1] - s.ball[1]) * 0.22]
            const still = Math.hypot(s.goal[0] - s.ball[0], s.goal[1] - s.ball[1]) < 0.4
            if (still) s.ball = s.goal
            const spot = cloudSpot(s.ball, s.k), drift = Math.hypot(spot[0] - s.cloud[0], spot[1] - s.cloud[1])
            s.cloud = [s.cloud[0] + (spot[0] - s.cloud[0]) * 0.09, s.cloud[1] + (spot[1] - s.cloud[1]) * 0.09]

            // Sanal kol: gradyan inişi
            const step = descend(s.ghost, s.ball, 0.085)
            s.ghost = step.pose
            s.ticks++
            const caught = step.error < 2.5 || s.ticks > 260
            if (caught && still) {
                if (s.ticks > 260) s.ghost = inverse(s.ball)
                s.order = inverse(s.ball)
            }

            // Gerçek kol: ters kinematikten gelen açılara servo gibi yaklaşır
            let moving = false
            const next: Pose = [...s.real]
            for (const i of [0, 1] as const) {
                const gap = s.order[i] - s.real[i]
                s.speed[i] = (s.speed[i] + gap * 0.012) * 0.82
                next[i] += s.speed[i]
                if (Math.abs(gap) > 0.0015 || Math.abs(s.speed[i]) > 0.0004) moving = true
            }
            s.real = moving ? next : s.order
            draw()

            if (!still || !caught) enter('search')
            else enter(moving ? 'send' : 'done')
            s.frame = !still || !caught || moving || drift > 0.5 || step.error > 0.2 && s.ticks < 300 ? requestAnimationFrame(tick) : 0
        }
        s.frame = requestAnimationFrame(tick)
    }, [draw])

    const aim = useCallback((p: Point) => {
        sim.current.goal = reachable(p)
        sim.current.ticks = 0
        const box = svg.current
        if (box?.clientWidth) {
            const scale = Math.min(box.clientWidth / 640, box.clientHeight / 470)
            sim.current.k = Math.min(1.6, Math.max(1, 0.9 / scale))
            box.style.setProperty('--cloud', sim.current.k.toFixed(2))
        }
        run()
    }, [run])

    const [tx, tz] = target
    useEffect(() => {
        if (!active) return
        const s = sim.current
        // İlk karede kol dinlenme duruşunda görünür, sonra hedefe uzanır
        const id = window.setTimeout(() => aim([tx, tz]), s.ticks ? 0 : 350)
        return () => window.clearTimeout(id)
    }, [active, aim, tx, tz])

    useEffect(() => {
        const s = sim.current
        return () => { cancelAnimationFrame(s.frame); s.frame = 0 }
    }, [])

    const locate = (e: React.PointerEvent | React.MouseEvent): Point | null => {
        const m = svg.current?.getScreenCTM()
        if (!m) return null
        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse())
        return [p.x, -p.y]
    }
    const place = (e: React.PointerEvent | React.MouseEvent) => { const p = locate(e); if (p) { setTouched(true); aim(p) } }

    const onKeyDown = (e: React.KeyboardEvent) => {
        const d = ({ ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, 16], ArrowDown: [0, -16] } as Record<string, Point>)[e.key]
        if (!d) return
        e.preventDefault()
        setTouched(true)
        const { goal } = sim.current
        aim([goal[0] + d[0], goal[1] + d[1]])
    }

    const words = touched ? copy[phase] : copy.hint

    return (
        <div className={`at-arm${detailed ? ' at-arm-detailed' : ''}`}>
            <svg ref={svg} viewBox="-300 -470 640 470" preserveAspectRatio="xMidYMax meet">
                <defs>
                    <linearGradient id="at-cyl" x1="0" x2="1">
                        <stop offset="0" stopColor="#ffffff" />
                        <stop offset="0.55" stopColor="#f1f4f3" />
                        <stop offset="1" stopColor="#b4bcbb" />
                    </linearGradient>
                    <radialGradient id="at-ball" cx="0.36" cy="0.3" r="0.8">
                        <stop offset="0" stopColor="#ee79b4" />
                        <stop offset="0.45" stopColor="#c12f7b" />
                        <stop offset="1" stopColor="#841049" />
                    </radialGradient>
                </defs>

                {/* Kolun uzanabildiği alan; tıklanınca küre oraya gider */}
                <path className="at-space" d={WORKSPACE} onClick={place} />

                {/* Gerçek kol */}
                <g aria-hidden="true" pointerEvents="none">
                    <path data-k="cable" d={INITIAL.cable} fill="none" stroke="#6d4a63" strokeWidth="3.5" strokeLinecap="round" />
                    <path d="M-70 0V-66C-70 -84 -44 -92 0 -92S70 -84 70 -66V0Z" fill="url(#at-cyl)" />
                    <path d="M-70 -66C-70 -52 -40 -46 0 -46S70 -52 70 -66" fill="none" stroke="#c2c9c8" strokeWidth="1.5" />
                    <path d="M-46 -72C-52 -112 -42 -166 0 -168S52 -116 46 -70C30 -62 -28 -62 -46 -72Z" fill="#cad1d0" />
                    <g transform="translate(5 5)">
                        <path data-k="r1" transform={INITIAL.j1} d={UPPER} fill="#a7b0af" />
                        <path data-k="r2" transform={INITIAL.j2} d={FORE} fill="#a7b0af" />
                    </g>
                    <g data-k="r1" transform={INITIAL.j1}>
                        <path d={UPPER} fill="#fcfdfc" />
                        <circle r="13" fill="#dfe4e3" />
                        <circle r="4" fill="#7b8584" />
                        <circle cx="86" cy="-1" r="3" fill="#a7b0af" />
                        <rect x={A2 - 62} y="-15" width="46" height="30" rx="2.5" fill="#33273f" />
                        <rect x={A2 - 56} y="-9" width="20" height="18" rx="1" fill="#c12f7b" />
                    </g>
                    <path d="M-34 -70C-40 -84 -36 -102 -20 -106C-6 -109 4 -100 18 -101C36 -102 42 -86 38 -70C22 -64 -20 -64 -34 -70Z" fill="#f5f7f6" />
                    <g data-k="r2" transform={INITIAL.j2}>
                        <path d={`${FORE}${SLOT}`} fillRule="evenodd" fill="#fcfdfc" />
                        <circle r="13" fill="none" stroke="#98a3a2" strokeWidth="2" strokeDasharray="4.8 5.4" />
                        <circle r="4.5" fill="#7b8584" />
                        <circle cx="58" r="2.5" fill="#a7b0af" />
                    </g>
                </g>

                {/* Sanal kol: yalnızca çizgi */}
                <g className="at-ghost" aria-hidden="true" pointerEvents="none">
                    <g data-k="g1" transform={INITIAL.j1}>
                        <path d={UPPER} />
                        <path d={`M0 0H${A2}`} strokeDasharray="12 4 2 4" />
                    </g>
                    <g data-k="g2" transform={INITIAL.j2}>
                        <path d={`${FORE}${SLOT}`} />
                        <path d={`M0 0H${A3}`} strokeDasharray="12 4 2 4" />
                    </g>
                    {detailed && (
                        <>
                            <path d={`M0 ${-A1}H92`} strokeDasharray="3 4" />
                            <g data-k="ext" transform={INITIAL.j1}><path d="M24 0H76" strokeDasharray="3 4" /></g>
                            <path data-k="a2" />
                            <path data-k="a3" />
                        </>
                    )}
                </g>
                {detailed && (
                    <g className="at-angles" aria-hidden="true">
                        <text data-k="l2" />
                        <text data-k="l3" textAnchor="end" />
                    </g>
                )}

                {detailed && (
                    <g className="at-cloud" aria-hidden="true" pointerEvents="none">
                        <circle data-k="puff0" r="5" />
                        <circle data-k="puff1" r="8" />
                        <g data-k="cloud">
                            <g>
                                <path d={CLOUD} />
                                <text textAnchor="middle" y="-10">{words[0]}</text>
                                <text textAnchor="middle" y="13">{words[1]}</text>
                            </g>
                        </g>
                    </g>
                )}

                <g
                    data-k="ball"
                    className="at-ball"
                    transform={`translate(${START[0].toFixed(2)} ${(-START[1]).toFixed(2)})`}
                    role="button"
                    tabIndex={0}
                    aria-label={copy.target}
                    onKeyDown={onKeyDown}
                    onPointerDown={e => e.currentTarget.setPointerCapture(e.pointerId)}
                    onPointerMove={e => { if (e.currentTarget.hasPointerCapture(e.pointerId)) place(e) }}
                >
                    <circle r="36" fill="transparent" />
                    <circle className="at-ring" r="23" fill="none" />
                    <circle r="14" fill="url(#at-ball)" />
                </g>
            </svg>
        </div>
    )
}
