// Projeler sayfasındaki küçük simülasyonlar. Hepsi temsilîdir: gerçek sistemlerin
// verisini ya da ayrıntısını içermez. Koordinatlar CSS pikselidir.

export interface Sim {
    size(w: number, h: number): void
    step(dt: number): void
    draw(c: CanvasRenderingContext2D): void
    /** Dokunulan yerde tutulacak bir şey varsa true döner. */
    down?(x: number, y: number): boolean
    move?(x: number, y: number): void
    up?(): void
}
export type Labels = Record<string, string>

const INK = '#1f1a26', PINK = '#b3246c', TEAL = '#0d6562', WHITE = '#ffffff', GREY = '#8b9493'
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
export const font = { family: 'sans-serif' }
const type = (c: CanvasRenderingContext2D, size: number, weight = 500) => { c.font = `${weight} ${size}px ${font.family}` }
const ball = (c: CanvasRenderingContext2D, x: number, y: number, r: number, color = PINK) => {
    c.fillStyle = color
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill()
    c.fillStyle = 'rgba(255,255,255,.45)'
    c.beginPath(); c.arc(x - r * 0.3, y - r * 0.35, r * 0.28, 0, Math.PI * 2); c.fill()
}
const box = (c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => { c.beginPath(); c.roundRect(x, y, w, h, r) }

/* ── İş akışı ── */
interface FlowNode { id: string; fx: number; fy: number; w: number }
export class Workflow implements Sim {
    labels: Labels = {}
    yes = true
    auto = true
    private w = 0; private h = 0; private narrow = false
    private nodes: FlowNode[] = []
    private held: FlowNode | null = null
    private grab = [0, 0]
    private path: number[] = []
    private at = -1; private t = 0; private idle = 1.2
    private done = new Set<string>()
    private readonly edges = [['start', 'cond'], ['cond', 'doc'], ['doc', 'sms'], ['cond', 'push']]

    size(w: number, h: number) {
        const narrow = w < 540
        if (!this.nodes.length || narrow !== this.narrow) {
            const at = narrow
                ? { start: [0.5, 0.12], cond: [0.5, 0.36], doc: [0.26, 0.62], sms: [0.26, 0.87], push: [0.75, 0.62] }
                : { start: [0.14, 0.5], cond: [0.39, 0.5], doc: [0.635, 0.25], sms: [0.87, 0.25], push: [0.635, 0.76] }
            this.nodes = Object.entries(at).map(([id, [fx, fy]]) => ({ id, fx, fy, w: 0 }))
        }
        this.w = w; this.h = h; this.narrow = narrow
        for (const n of this.nodes) n.w = narrow ? Math.min(150, w * 0.43) : Math.min(156, w * 0.215)
    }
    run() {
        this.path = this.yes ? [0, 1, 2] : [0, 3]
        this.at = 0; this.t = 0
        this.done = new Set(['start'])
    }
    choose(yes: boolean) { this.yes = yes; this.auto = false; this.run() }
    private node(id: string) { return this.nodes.find(n => n.id === id)! }
    private curve(e: number): number[] {
        const [a, b] = this.edges[e].map(id => this.node(id))
        const ax = a.fx * this.w, ay = a.fy * this.h, bx = b.fx * this.w, by = b.fy * this.h
        if (this.narrow) {
            const y1 = ay + 25, y2 = by - 25, m = Math.max(24, Math.abs(y2 - y1) / 2)
            return [ax, y1, ax, y1 + m, bx, y2 - m, bx, y2]
        }
        const x1 = ax + a.w / 2, x2 = bx - b.w / 2, m = Math.max(24, Math.abs(x2 - x1) / 2)
        return [x1, ay, x1 + m, ay, x2 - m, by, x2, by]
    }
    step(dt: number) {
        if (this.at < 0) {
            this.idle -= dt
            if (this.idle < 0 && this.auto && !this.held) { this.idle = 2.4; this.run() }
            return
        }
        this.t += dt * 1.25
        if (this.t < 1.25) return // düğümde kısa bekleme
        this.done.add(this.edges[this.path[this.at]][1])
        this.t = 0
        if (++this.at >= this.path.length) {
            this.at = -1; this.idle = 2.4
            if (this.auto) this.yes = !this.yes
        }
    }
    draw(c: CanvasRenderingContext2D) {
        c.fillStyle = 'rgba(255,255,255,.13)'
        for (let x = 14; x < this.w; x += 28) for (let y = 14; y < this.h; y += 28) c.fillRect(x, y, 2, 2)
        const live = this.yes ? [0, 1, 2] : [0, 3]
        this.edges.forEach((_, i) => {
            const p = this.curve(i)
            c.strokeStyle = live.includes(i) ? '#ffffff' : 'rgba(255,255,255,.38)'
            c.lineWidth = 2.5
            c.setLineDash(live.includes(i) ? [] : [5, 6])
            c.beginPath(); c.moveTo(p[0], p[1]); c.bezierCurveTo(p[2], p[3], p[4], p[5], p[6], p[7]); c.stroke()
        })
        c.setLineDash([])
        type(c, 15); c.textBaseline = 'middle'
        for (const n of this.nodes) {
            const x = n.fx * this.w, y = n.fy * this.h, cond = n.id === 'cond', on = this.done.has(n.id)
            c.fillStyle = 'rgba(0,0,0,.28)'; box(c, x - n.w / 2 + 4, y - 21, n.w, 50, cond ? 25 : 7); c.fill()
            c.fillStyle = cond ? '#f4cd5a' : WHITE; box(c, x - n.w / 2, y - 25, n.w, 50, cond ? 25 : 7); c.fill()
            c.fillStyle = INK; c.textAlign = 'center'
            c.fillText(this.labels[n.id] ?? '', x, y + 1, n.w - 18)
            if (on) {
                c.fillStyle = '#7fd6cf'; c.beginPath(); c.arc(x + n.w / 2 - 5, y - 24, 10, 0, 7); c.fill()
                c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(x + n.w / 2 - 10, y - 24); c.lineTo(x + n.w / 2 - 6, y - 20); c.lineTo(x + n.w / 2, y - 28); c.stroke()
            }
        }
        c.fillStyle = WHITE
        const tag = (i: number, text: string) => {
            const p = this.curve(i), q = (k: number) => (p[k] + 3 * p[k + 2] + 3 * p[k + 4] + p[k + 6]) / 8
            const tw = c.measureText(text).width + 16
            c.fillStyle = '#16393a'; box(c, q(0) - tw / 2, q(1) - 12, tw, 24, 12); c.fill()
            c.fillStyle = WHITE; c.fillText(text, q(0), q(1) + 1)
        }
        tag(1, this.labels.yes ?? ''); tag(3, this.labels.no ?? '')
        if (this.at >= 0) {
            const p = this.curve(this.path[this.at]), k = clamp(this.t, 0, 1), u = 1 - k
            const b = (i: number) => u ** 3 * p[i] + 3 * u * u * k * p[i + 2] + 3 * u * k * k * p[i + 4] + k ** 3 * p[i + 6]
            ball(c, b(0), b(1), 10, '#e0519a')
        }
    }
    down(x: number, y: number) {
        const n = [...this.nodes].reverse().find(k => Math.abs(x - k.fx * this.w) < k.w / 2 + 6 && Math.abs(y - k.fy * this.h) < 31)
        if (!n) return false
        this.held = n; this.grab = [x - n.fx * this.w, y - n.fy * this.h]
        return true
    }
    move(x: number, y: number) {
        const n = this.held
        if (!n) return
        n.fx = clamp((x - this.grab[0]) / this.w, n.w / 2 / this.w + 0.01, 1 - n.w / 2 / this.w - 0.01)
        n.fy = clamp((y - this.grab[1]) / this.h, 0.08, 0.93)
    }
    up() { this.held = null }
}

/* ── Kuyruk ── */
interface Msg { x: number; bad: boolean; tries: number }
export class Queue implements Sim {
    labels: Labels = {}
    rate = 6
    consumers = 2
    private w = 0; private h = 0
    private lanes: Msg[][] = [[], [], [], []]
    private work: { lane: number; left: number }[] = Array.from({ length: 4 }, () => ({ lane: -1, left: 0 }))
    private next = [0, 0, 0, 0]
    private out: { x: number; y: number; tx: number; ty: number; t: number; bad: boolean }[] = []
    private spawn = 0; private turn = 0; private poison = 0
    private handled = 0; private dead = 0

    size(w: number, h: number) {
        const first = !this.w
        this.w = w; this.h = h
        if (first) for (let i = 0; i < 160; i++) this.step(0.05) // boş kuyrukla açılmasın
    }
    setRate(v: number) { this.rate = v }
    setConsumers(v: number) { this.consumers = v }
    breakOne() { this.poison++ }
    private get left() { return this.w < 540 ? 58 : 96 }
    private get end() { return this.w - (this.w < 540 ? 92 : 150) }
    private lane(i: number) { return 62 + i * ((this.h - 172) / 3) }
    private seat(k: number) { return this.consumers === 1 ? (this.lane(0) + this.lane(3)) / 2 : this.lane(0) + k * ((this.lane(3) - this.lane(0)) / (this.consumers - 1)) }

    step(dt: number) {
        this.spawn += dt * this.rate
        while (this.spawn > 1) {
            this.spawn--
            const lane = this.lanes[this.turn++ % 4]
            if (lane.length < 45) lane.push({ x: this.left, bad: this.poison > 0, tries: 0 })
            if (this.poison > 0) this.poison--
        }
        const gap = 17
        for (const lane of this.lanes) lane.forEach((m, i) => { m.x = Math.min(m.x + dt * 330, Math.max(this.left, this.end - 12 - i * gap)) })
        this.work.forEach((job, k) => {
            if (k >= this.consumers) { job.lane = -1; return }
            if (job.lane < 0) {
                // Her tüketici yalnızca kendi bölümlerinden sırayla alır
                for (let n = 0; n < 4; n++) {
                    const l = (this.next[k] + n) % 4
                    if (l % this.consumers !== k) continue
                    const m = this.lanes[l][0]
                    if (m && m.x >= this.end - 13) { job.lane = l; job.left = 0.42; this.next[k] = l + 1; break }
                }
                return
            }
            job.left -= dt
            if (job.left > 0) return
            const m = this.lanes[job.lane][0]
            if (!m) { job.lane = -1; return }
            if (m.bad && ++m.tries < 3) { job.left = 0.6; return }
            this.lanes[job.lane].shift()
            const y = this.lane(job.lane)
            this.out.push(m.bad
                ? { x: this.end, y, tx: this.left + 62, ty: this.h - 42, t: 0, bad: true }
                : { x: this.end, y, tx: this.w + 20, ty: this.seat(k), t: 0, bad: false })
            if (m.bad) this.dead++; else this.handled++
            job.lane = -1
        })
        this.out.forEach(o => { o.t += dt * (o.bad ? 1.3 : 2.6) })
        this.out = this.out.filter(o => o.t < 1)
    }
    draw(c: CanvasRenderingContext2D) {
        const wide = this.w >= 540
        c.textBaseline = 'middle'
        for (let l = 0; l < 4; l++) {
            const y = this.lane(l)
            c.fillStyle = 'rgba(255,255,255,.55)'; box(c, this.left, y - 14, this.end - this.left, 28, 14); c.fill()
            const k = l % this.consumers
            c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(this.end, y); c.bezierCurveTo(this.end + 24, y, this.end + 14, this.seat(k), this.end + 40, this.seat(k)); c.stroke()
            for (const m of [...this.lanes[l]].reverse()) ball(c, m.x + (m.bad && m.tries ? Math.sin(performance.now() / 25) * 2 : 0), y, 7.5, m.bad ? INK : PINK)
        }
        // Üretici
        const mid = (this.lane(0) + this.lane(3)) / 2
        c.strokeStyle = INK; c.lineWidth = 2
        for (let l = 0; l < 4; l++) { c.beginPath(); c.moveTo(this.left - 34, mid); c.bezierCurveTo(this.left - 14, mid, this.left - 24, this.lane(l), this.left, this.lane(l)); c.stroke() }
        c.fillStyle = INK; box(c, wide ? 14 : 6, mid - 30, wide ? 50 : 24, 60, 7); c.fill()
        for (let k = 0; k < this.consumers; k++) {
            const y = this.seat(k), busy = this.work[k].lane >= 0
            c.fillStyle = TEAL; box(c, this.end + 40, y - 18, wide ? 92 : 40, 36, 7); c.fill()
            c.fillStyle = busy ? '#ffffff' : 'rgba(255,255,255,.35)'
            const p = busy ? 1 - Math.max(0, this.work[k].left) / 0.6 : 1
            box(c, this.end + 47, y - 3, (wide ? 78 : 26) * p, 6, 3); c.fill()
        }
        for (const o of this.out) {
            const e = o.t * o.t * (3 - 2 * o.t)
            ball(c, o.x + (o.tx - o.x) * e, o.y + (o.ty - o.y) * e, 7.5, o.bad ? INK : PINK)
        }
        // Alt satır: sayaçlar
        const y = this.h - 42
        type(c, 15); c.textAlign = 'left'
        c.fillStyle = 'rgba(31,26,38,.14)'; box(c, wide ? 14 : 8, y - 17, wide ? 104 : 78, 34, 7); c.fill()
        c.fillStyle = INK; c.fillText(`DLQ  ${this.dead}`, wide ? 28 : 20, y + 1)
        const wait = this.lanes.reduce((n, l) => n + l.length, 0)
        c.textAlign = 'right'
        c.fillText(`${this.labels.wait ?? ''} ${wait}    ${this.labels.handled ?? ''} ${this.handled}`, this.w - 16, y + 1)
        c.textAlign = 'left'; c.fillText(this.labels.topic ?? '', this.left, 26)
        c.textAlign = 'right'; c.fillText(this.labels.consumer ?? '', this.w - 16, 26)
    }
}

/* ── Resim çizen robot ── */
type P = [number, number]
export class Drawer implements Sim {
    labels: Labels = {}
    private w = 0; private h = 0
    private plan: P[][] = []
    private ink: P[][] = []
    private sketch: P[] | null = null
    private pen: P = [0, 0]
    private s = 0; private i = 0
    private own = false
    private rest = 0

    size(w: number, h: number) {
        const first = !this.w
        if (!first && w === this.w && h === this.h) return
        this.w = w; this.h = h
        this.pen = [w * 0.62, h * 0.2]
        this.sample()
    }
    private get paper() { const m = Math.max(20, this.w * 0.06); return { x: m, y: 26, w: this.w - 2 * m, h: this.h - 118 } }
    sample() {
        const p = this.paper, r = Math.min(p.w, p.h) * 0.43, cx = p.x + p.w / 2, cy = p.y + p.h / 2
        const line = (n: number, f: (k: number) => P) => Array.from({ length: n + 1 }, (_, k) => f(k / n))
        this.plan = [
            line(260, k => { const a = k * Math.PI * 2 - Math.PI / 2, q = r * (0.68 + 0.32 * Math.cos(8 * a)); return [cx + q * Math.cos(a), cy + q * Math.sin(a)] }),
            line(50, k => { const a = k * Math.PI * 2; return [cx + r * 0.22 * Math.cos(a), cy + r * 0.22 * Math.sin(a)] }),
        ]
        this.start(false)
    }
    clear() { this.plan = []; this.start(true) }
    private start(own: boolean) { this.ink = []; this.s = 0; this.i = 0; this.own = own; this.rest = 0 }
    step(dt: number) {
        if (this.sketch) return
        let budget = dt * 300
        while (budget > 0 && this.s < this.plan.length) {
            const line = this.plan[this.s], goal = line[this.i]
            const d = Math.hypot(goal[0] - this.pen[0], goal[1] - this.pen[1])
            const go = Math.min(d, this.i ? budget : budget * 1.6)
            if (d > 0.01) this.pen = [this.pen[0] + (goal[0] - this.pen[0]) * go / d, this.pen[1] + (goal[1] - this.pen[1]) * go / d]
            budget -= Math.max(go, 0.2)
            if (this.i) this.ink[this.s]?.push([...this.pen])
            if (d - go < 0.05) {
                if (!this.i) this.ink[this.s] = [[...goal]]
                if (++this.i >= line.length) { this.s++; this.i = 0 }
            }
        }
        if (this.s >= this.plan.length) {
            const home: P = [this.w * 0.8, this.paper.y + 30]
            this.pen = [this.pen[0] + (home[0] - this.pen[0]) * Math.min(1, dt * 3), this.pen[1] + (home[1] - this.pen[1]) * Math.min(1, dt * 3)]
            this.rest += dt
            if (!this.own && this.rest > 4) this.start(false)
        }
    }
    draw(c: CanvasRenderingContext2D) {
        const p = this.paper
        c.fillStyle = 'rgba(31,26,38,.16)'; c.fillRect(p.x + 6, p.y + 7, p.w, p.h)
        c.fillStyle = WHITE; c.fillRect(p.x, p.y, p.w, p.h)
        const stroke = (lines: P[][], color: string, width: number, dash: number[] = []) => {
            c.strokeStyle = color; c.lineWidth = width; c.setLineDash(dash); c.lineCap = c.lineJoin = 'round'
            for (const l of lines) { if (!l?.length) continue; c.beginPath(); l.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke() }
            c.setLineDash([])
        }
        stroke(this.sketch ? [...this.plan, this.sketch] : this.plan, '#b9aecb', 2, [2, 6])
        stroke(this.ink, PINK, 4)
        if (!this.plan.length && !this.sketch) {
            type(c, 18); c.fillStyle = '#5a5662'; c.textAlign = 'center'; c.textBaseline = 'middle'
            c.fillText(this.labels.empty ?? '', p.x + p.w / 2, p.y + p.h / 2)
        }
        // Kol: kalem konumundan iki eksen için ters kinematik
        const bx = this.w / 2, by = this.h - 40
        const L = Math.hypot(Math.max(bx - p.x, 1), by - p.y) * 0.54
        const dx = this.pen[0] - bx, dy = this.pen[1] - by, d = clamp(Math.hypot(dx, dy), 20, 2 * L - 1)
        const a = Math.atan2(dy, dx) + Math.acos(d / (2 * L)), ex = bx + L * Math.cos(a), ey = by + L * Math.sin(a)
        const arm = (off: number, color: string, wide: number) => {
            c.strokeStyle = color; c.lineWidth = wide; c.lineCap = c.lineJoin = 'round'
            c.beginPath(); c.moveTo(bx + off, by + off); c.lineTo(ex + off, ey + off); c.lineTo(this.pen[0] + off, this.pen[1] + off); c.stroke()
        }
        c.fillStyle = '#33273f'; box(c, bx - 62, by - 20, 124, 60, 9); c.fill()
        arm(5, 'rgba(31,26,38,.2)', 24); arm(0, '#a6a0ae', 24); arm(0, '#faf9fb', 21)
        for (const [x, y] of [[bx, by], [ex, ey]]) { c.fillStyle = '#d8d3dd'; c.beginPath(); c.arc(x, y, 7, 0, 7); c.fill(); c.fillStyle = '#6e6678'; c.beginPath(); c.arc(x, y, 2.5, 0, 7); c.fill() }
        ball(c, this.pen[0], this.pen[1], 7)
    }
    down(x: number, y: number) {
        const p = this.paper
        if (x < p.x || y < p.y || x > p.x + p.w || y > p.y + p.h) return false
        if (!this.own) this.clear()
        this.sketch = [[x, y]]
        return true
    }
    move(x: number, y: number) {
        const p = this.paper, s = this.sketch
        if (!s) return
        const q: P = [clamp(x, p.x + 4, p.x + p.w - 4), clamp(y, p.y + 4, p.y + p.h - 4)], last = s[s.length - 1]
        if (Math.hypot(q[0] - last[0], q[1] - last[1]) > 3) s.push(q)
    }
    up() { if (this.sketch && this.sketch.length > 1) this.plan.push(this.sketch); this.sketch = null; this.rest = 0 }
}

/* ── Hedef takip eden robot ── */
interface Shape { id: string; kind: 'circle' | 'square' | 'triangle'; r: number; color: string; x: number; y: number }
export class Tracker implements Sim {
    labels: Labels = {}
    target = 0
    private w = 0; private h = 0
    private shapes: Shape[] = []
    private bot = { x: 0, y: 0, a: 0 }
    private trail: P[] = []
    private held: Shape | null = null
    private touched = false
    private time = 0

    size(w: number, h: number) {
        if (!this.w) {
            this.shapes = [
                { id: 'circle', kind: 'circle', r: 25, color: PINK, x: w * 0.7, y: h * 0.3 },
                { id: 'square', kind: 'square', r: 24, color: '#e9b22e', x: w * 0.91, y: h * 0.21 },
                { id: 'triangle', kind: 'triangle', r: 27, color: TEAL, x: w * 0.11, y: h * 0.2 },
                { id: 'small', kind: 'circle', r: 13, color: PINK, x: w * 0.12, y: h * 0.86 },
            ]
            for (const s of this.shapes) s.x = clamp(s.x, s.r + 16, w - s.r - 16)
            this.bot = { x: w * 0.2, y: h * 0.7, a: -0.4 }
        } else {
            for (const s of [...this.shapes, this.bot]) { s.x *= w / this.w; s.y *= h / this.h }
            this.trail = []
        }
        this.w = w; this.h = h
    }
    nextTarget() { this.target = (this.target + 1) % this.shapes.length; this.touched = true }
    step(dt: number) {
        this.time += dt
        const s = this.shapes[this.target], b = this.bot
        if (!this.touched) { // Ziyaretçi dokunana kadar hedef yavaşça dolaşır
            s.x = this.w * (0.56 + 0.24 * Math.cos(this.time * 0.42))
            s.y = this.h * (0.52 + 0.24 * Math.sin(this.time * 0.63))
        }
        const dx = s.x - b.x, dy = s.y - b.y, d = Math.hypot(dx, dy)
        const err = Math.atan2(Math.sin(Math.atan2(dy, dx) - b.a), Math.cos(Math.atan2(dy, dx) - b.a))
        b.a += clamp(err * 3.2, -2.6, 2.6) * dt
        const v = clamp((d - s.r - 62) * 1.6, -60, 150) * Math.max(0, Math.cos(err))
        b.x = clamp(b.x + Math.cos(b.a) * v * dt, 30, this.w - 30)
        b.y = clamp(b.y + Math.sin(b.a) * v * dt, 30, this.h - 30)
        const last = this.trail[this.trail.length - 1]
        if (!last || Math.hypot(last[0] - b.x, last[1] - b.y) > 9) { this.trail.push([b.x, b.y]); if (this.trail.length > 46) this.trail.shift() }
    }
    draw(c: CanvasRenderingContext2D) {
        const b = this.bot, t = this.shapes[this.target]
        this.trail.forEach(([x, y], i) => { c.fillStyle = `rgba(31,26,38,${0.3 * i / this.trail.length})`; c.beginPath(); c.arc(x, y, 2.2, 0, 7); c.fill() })
        c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.moveTo(b.x, b.y)
        c.arc(b.x, b.y, Math.min(this.w, 560) * 0.42, b.a - 0.42, b.a + 0.42); c.closePath(); c.fill()
        for (const s of this.shapes) {
            const path = (o: number) => {
                c.beginPath()
                if (s.kind === 'circle') c.arc(s.x + o, s.y + o, s.r, 0, 7)
                else if (s.kind === 'square') c.rect(s.x - s.r + o, s.y - s.r + o, s.r * 2, s.r * 2)
                else { c.moveTo(s.x + o, s.y - s.r + o); c.lineTo(s.x + s.r + o, s.y + s.r * 0.8 + o); c.lineTo(s.x - s.r + o, s.y + s.r * 0.8 + o); c.closePath() }
                c.fill()
            }
            c.fillStyle = 'rgba(31,26,38,.18)'; path(4)
            c.fillStyle = s.color; path(0)
        }
        // Tanıma çerçevesi
        const r = t.r + 11, k = 11
        c.strokeStyle = INK; c.lineWidth = 2.5; c.lineCap = 'butt'
        for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { c.beginPath(); c.moveTo(t.x + sx * r, t.y + sy * (r - k)); c.lineTo(t.x + sx * r, t.y + sy * r); c.lineTo(t.x + sx * (r - k), t.y + sy * r); c.stroke() }
        type(c, 15); c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'
        c.fillText(this.labels[t.id] ?? '', clamp(t.x, 60, this.w - 60), t.y < 74 || (b.y < t.y && t.y < this.h - 80) ? t.y + r + 16 : t.y - r - 15)
        c.save(); c.translate(b.x, b.y); c.rotate(b.a)
        c.fillStyle = 'rgba(31,26,38,.2)'; box(c, -22, -17, 52, 42, 9); c.fill()
        c.fillStyle = '#33273f'; for (const y of [-26, 16]) for (const x of [-20, 6]) { box(c, x, y, 17, 10, 3); c.fill() }
        c.fillStyle = '#faf9fb'; box(c, -26, -20, 52, 40, 9); c.fill()
        c.fillStyle = GREY; c.fillRect(-18, -11, 17, 22)
        c.fillStyle = '#33273f'; box(c, 9, -9, 14, 18, 4); c.fill()
        c.fillStyle = '#e0519a'; c.beginPath(); c.arc(19, 0, 4, 0, 7); c.fill()
        c.restore()
    }
    down(x: number, y: number) {
        const s = [...this.shapes].reverse().find(q => Math.hypot(q.x - x, q.y - y) < Math.max(q.r + 8, 26))
        if (!s) return false
        this.held = s; this.touched = true
        return true
    }
    move(x: number, y: number) {
        if (!this.held) return
        this.held.x = clamp(x, 34, this.w - 34); this.held.y = clamp(y, 34, this.h - 40)
    }
    up() { this.held = null }
}
