import { pageMeta } from '../lib/meta'

export const metadata = pageMeta('/blog', 'Yazılar | Eda Derya Toper', 'Robotik, elektronik ve yazılım üzerine kısa, çizimli yazılar: robot kol, Kafka, OCR, LED devresi.')

export default function Layout({ children }: { children: React.ReactNode }) {
    return children
}
