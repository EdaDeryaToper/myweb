import React from 'react'
import Link from 'next/link'
import { BODIES, type Block } from './bodies'
import { PICTURE_SIZE } from './list'

function Text({ children }: { children: string }) {
    return <>{children.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
        return link ? <Link key={i} href={link[2]}>{link[1]}</Link> : part
    })}</>
}

function Part({ block, id }: { block: Block; id: string }) {
    if ('h' in block) return <h2 id={id}>{block.h}</h2>
    if ('p' in block) return <p><Text>{block.p}</Text></p>
    if ('code' in block) return <pre tabIndex={0}><code>{block.code}</code></pre>
    if ('list' in block) return <ul>{block.list.map(item => <li key={item}><Text>{item}</Text></li>)}</ul>
    return (
        <figure>
            {/* eslint-disable-next-line @next/next/no-img-element -- Google Görseller asıl dosyayı görsün diye düz resim */}
            <img src={block.img.src} alt={block.img.alt} {...PICTURE_SIZE} loading="lazy" />
            <figcaption>{block.caption}</figcaption>
        </figure>
    )
}

/** Yazının metni. Sunucuda çizilir; veritabanı ve düzenleyici gerekmez. */
export default function Body({ slug, prefix }: { slug: string; prefix: string }) {
    let n = 0
    return <div className="blog-content">{BODIES[slug].map((block, i) => <Part key={i} block={block} id={`${prefix}-${'h' in block ? ++n : ''}`} />)}</div>
}
