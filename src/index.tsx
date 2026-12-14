import type { Model } from '@useyampi/storefront-core/model'
import { renderToReadableStream } from 'react-dom/server'
import fonts from '../styles/fonts.css'
import theme from '../styles/theme.css'
import { Page, PageSections } from './page'

const css = fonts + theme

const FILES: Record<string, string> = { 'Big Shoulders Display': 'big-shoulders-display-v24-latin', 'Albert Sans': 'albert-sans-v4-latin', 'Red Hat Display': 'red-hat-display-v21-latin' }

// O título gigante costuma ser o maior elemento da primeira tela: a fonte dele vai junto com a do texto.
function preload(settings: Model['settings']) {
  const chosen = [settings.font_heading ?? 'Big Shoulders Display', settings.font_body ?? 'Albert Sans'].map(String)
  const files = new Set(Object.keys(FILES).filter((name) => chosen.some((font) => font.includes(name))))
  return files.size ? [...files].map((name) => `</_yampi/tema/fonts/${FILES[name]}.woff2>; rel=preload; as=font; type="font/woff2"; crossorigin`).join(', ') : null
}

export default {
  async fetch(request) {
    const { pathname } = new URL(request.url)
    if (pathname === '/assets/theme.css') return new Response(css, { headers: { 'content-type': 'text/css; charset=utf-8' } })
    if ((pathname !== '/render' && pathname !== '/render-section') || request.method !== 'POST') return new Response(null, { status: 404 })

    const model = await request.json<Model>()
    if (pathname === '/render-section') return new Response(await renderToReadableStream(<PageSections model={model} />), { headers: { 'content-type': 'text/html; charset=utf-8' } })
    const stream = await renderToReadableStream(<Page model={model} />)
    const headers = new Headers({ 'content-type': 'text/html; charset=utf-8' })
    const link = preload(model.settings)
    if (link) headers.set('link', link)
    return new Response(stream, { headers })
  },
} satisfies ExportedHandler
