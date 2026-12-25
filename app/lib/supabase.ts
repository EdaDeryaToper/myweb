import { createClient } from '@supabase/supabase-js'

// Ayar yoksa site yine açılır: sorgular hata döndürür, site içindeki yazılar görünür
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://ayar-yok.invalid'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'ayar-yok'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Post = {
    id: number
    title: string
    slug: string
    content: Record<string, unknown> | null  // Tiptap JSON
    excerpt: string | null
    cover_image_url: string | null
    cover_image_alt: string | null
    published: boolean
    published_at: string | null
    author: string
    tags: string | null
    reading_time: number | null
    language: 'tr' | 'en'
    created_at: string
    updated_at: string | null
}