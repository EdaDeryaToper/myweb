// Tema ayarları. Sunucu ve istemci birlikte kullanır; "use client" ekleme.
export const THEMES = ['atolye', 'neon'] as const
export type Theme = (typeof THEMES)[number]

export const DEFAULT_THEME: Theme = 'atolye'
export const THEME_KEY = 'theme'

export const isTheme = (v: unknown): v is Theme => THEMES.includes(v as Theme)

// Sayfa çizilmeden önce çalışır: kayıtlı tema <html data-theme> üzerine yazılır,
// böylece açılışta yanlış tema görünmez.
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem('${THEME_KEY}');if(${JSON.stringify(THEMES)}.indexOf(t)>-1)document.documentElement.dataset.theme=t}catch(e){}})()`
