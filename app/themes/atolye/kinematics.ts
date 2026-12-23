// Makaledeki 3 eksenli kolun yandan görünüşü (θ1 sabit).
// Uzunluklar çizim birimidir; gerçek kolun ölçüleri değildir.
export const A1 = 130
export const A2 = 170
export const A3 = 150

export type Pose = [t2: number, t3: number] // radyan
export type Point = [x: number, z: number]

const rad = (d: number) => (d * Math.PI) / 180
export const deg = (r: number) => (r * 180) / Math.PI
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

// Makaledeki "dirsek yukarıda" seçimi: θ3, 0 ile -90 derece arasında.
const T2: Point = [rad(2), rad(150)]
const T3: Point = [rad(-90), rad(-3)]
const FLOOR = 14

const limit = ([a, b]: Pose): Pose => [clamp(a, ...T2), clamp(b, ...T3)]

/** İleri kinematik: açılardan dirsek ve uç konumu. */
export function forward([t2, t3]: Pose): { elbow: Point; tip: Point } {
    const elbow: Point = [A2 * Math.cos(t2), A1 + A2 * Math.sin(t2)]
    return { elbow, tip: [elbow[0] + A3 * Math.cos(t2 + t3), elbow[1] + A3 * Math.sin(t2 + t3)] }
}

/** Ters kinematik: makaledeki (11)-(17) denklemleri, sınırlar uygulanmış hâliyle. */
export function inverse([x, z]: Point): Pose {
    const r1 = z - A1
    const r2 = clamp(Math.hypot(r1, x), 1, A2 + A3)
    const phi1 = Math.atan2(r1, x)
    const phi3 = Math.acos(clamp((A2 ** 2 + A3 ** 2 - r2 ** 2) / (2 * A2 * A3), -1, 1))
    const t3 = clamp(phi3 - Math.PI, ...T3)
    const phi2 = Math.atan2(-A3 * Math.sin(t3), A2 + A3 * Math.cos(t3))
    return limit([phi1 + phi2, t3])
}

/** Verilen noktayı kolun uzanabildiği en yakın yere çeker. */
export function reachable([x, z]: Point): Point {
    const { tip } = forward(inverse([x, Math.max(z, FLOOR)]))
    return [tip[0], Math.max(tip[1], FLOOR)]
}

const EPS = 0.01
const miss = (p: Pose, [x, z]: Point) => {
    const { tip } = forward(p)
    return Math.hypot(tip[0] - x, tip[1] - z)
}

/** Gradyan inişinin bir adımı: eğim makaledeki (19) gibi sayısal farkla bulunur. */
export function descend(p: Pose, target: Point, rate: number): { pose: Pose; error: number } {
    const f = miss(p, target)
    const g2 = (miss([p[0] + EPS, p[1]], target) - f) / EPS
    const g3 = (miss([p[0], p[1] + EPS], target) - f) / EPS
    const k = (rate * f) / (g2 * g2 + g3 * g3 + 400)
    const pose = limit([p[0] - k * g2, p[1] - k * g3])
    return { pose, error: miss(pose, target) }
}

/** Çalışma alanının sınırı (SVG yolu, y aşağı doğru). */
export const WORKSPACE = (() => {
    const pts: Point[] = []
    const arc = (from: Pose, to: Pose) => {
        for (let i = 0; i <= 40; i++) {
            const k = i / 40
            const { tip } = forward([from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k])
            pts.push([tip[0], Math.max(tip[1], 0)])
        }
    }
    arc([T2[0], T3[1]], [T2[1], T3[1]])
    arc([T2[1], T3[1]], [T2[1], T3[0]])
    arc([T2[1], T3[0]], [T2[0], T3[0]])
    arc([T2[0], T3[0]], [T2[0], T3[1]])
    return `M${pts.map(([x, z]) => `${x.toFixed(1)} ${(-z).toFixed(1)}`).join('L')}Z`
})()
