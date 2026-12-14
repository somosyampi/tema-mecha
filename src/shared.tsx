import type { Banner } from '@useyampi/store-components/lib/home'
import { plain } from '@useyampi/store-components/lib/format'
import type { RichText as RichValue } from '@useyampi/store-components/lib/rich-text'
import { toRoute } from '@useyampi/store-components/lib/routes'
import { specs } from '@useyampi/store-components/lib/specs'
import type { Flag } from '@useyampi/store-components/lib/types'
import { Prose } from '@useyampi/store-components/prose'
import { RichText } from '@useyampi/store-components/rich-text'
import type { Model, ProductPage, Store } from '@useyampi/storefront-core/model'
import type { SectionProps } from '@useyampi/storefront-core/sections'
import type { CSSProperties, ReactNode } from 'react'
import { ICONS } from './icons'
import { getImageProps } from './shims/image'
import Link from './shims/link'

export type Settings = Record<string, any>
export type Props = SectionProps<Settings>

export const EXAMPLE_IMAGE = '/_yampi/tema/placeholder.svg'
export const exampleBanner = (id: number): Banner => ({ id, name: '', link: null, image_url: EXAMPLE_IMAGE, mobile_image_url: null, dimensions: null })

// A primeira seção da página é a que costuma ter o maior elemento da tela (LCP): só ela carrega a imagem sem esperar.
export const isFirst = (model: Model, id: string) => model.sections[0]?.id === id

export const route = (link: string | null | undefined, store: Store) => toRoute(link || '/', store.base_url)

export function Hint({ children }: { children: ReactNode }) {
  return <p className="hint">{children}</p>
}

export function Icon({ name, className = 'icon' }: { name: string; className?: string }) {
  const d = ICONS[name]
  if (!d) return null

  return (
    <svg className={className} viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

export function Rich({ value }: { value: string | RichValue | null }) {
  if (!value?.length) return null
  return typeof value === 'string' ? <Prose html={value} /> : <RichText value={value} />
}

export function Words({ text }: { text: string }) {
  return text.split(/\*([^*]+)\*/).map((part, index) => (index % 2 ? <em key={index}>{part}</em> : part))
}

export function Block({ settings, name, children, id }: { settings: Settings; name: string; children: ReactNode; id?: string }) {
  return (
    <section id={id} className={`block ${name}`} data-scheme={settings.scheme || 'bg'} data-pad={settings.padding || 'm'}>
      {children}
    </section>
  )
}

export function Heading({ settings, link, center }: { settings: Settings; link?: ReactNode; center?: boolean }) {
  const { eyebrow, title, text } = settings
  if (!eyebrow && !title && !text && !link) return null

  return (
    <header className="heading" data-align={center || settings.align === 'center' ? 'center' : undefined}>
      <div className="heading-text">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        {title && (
          <h2>
            <Words text={title} />
          </h2>
        )}
        {typeof text === 'string' ? text && <p className="lede">{text}</p> : <Rich value={text} />}
      </div>
      {link}
    </header>
  )
}

export function More({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="more">
      {label}
      <Icon name="arrow-right" />
    </Link>
  )
}

export function Actions({ settings, store }: { settings: Settings; store: Store }) {
  const buttons = [
    { label: settings.cta_label, link: settings.cta_link, className: 'button' },
    { label: settings.cta2_label, link: settings.cta2_link, className: 'button button-secondary' },
  ].filter((button) => button.label)
  if (!buttons.length) return null

  return (
    <div className="actions">
      {buttons.map((button) => (
        <Link key={button.className} href={route(button.link, store)} className={button.className}>
          {button.label}
          {button.className === 'button' && <Icon name="arrow-right" />}
        </Link>
      ))}
    </div>
  )
}

const PORTRAIT = { width: 800, height: 1000 }
const WIDE = { width: 1440, height: 640 }

const size = (banner: Banner, art: 'desktop' | 'mobile', fallback: { width: number; height: number }) => ({
  width: Math.round(Number(banner.dimensions?.[art].width)) || fallback.width,
  height: Math.round(Number(banner.dimensions?.[art].height)) || fallback.height,
})

type ArtProps = { banner: Banner; store: Store; sizes: string; priority?: boolean; className?: string; link?: boolean; portrait?: boolean }

export function Art({ banner, store, sizes, priority = false, className, link = true, portrait = false }: ArtProps) {
  const common = { alt: banner.name, sizes, loading: priority ? 'eager' : 'lazy', fetchPriority: priority ? 'high' : undefined } as const
  const desktop = getImageProps({ ...common, src: banner.image_url, ...size(banner, 'desktop', portrait ? PORTRAIT : WIDE) }).props
  const mobile = banner.mobile_image_url && getImageProps({ ...common, src: banner.mobile_image_url, ...size(banner, 'mobile', PORTRAIT) }).props

  const picture = (
    <picture className={className}>
      {mobile && <source media="(max-width: 699px)" srcSet={mobile.srcSet ?? mobile.src} sizes={sizes} width={mobile.width} height={mobile.height} />}
      <img {...desktop} />
    </picture>
  )

  return link && banner.link ? <Link href={route(banner.link, store)}>{picture}</Link> : picture
}

export const fold = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()

const LINES = /<br\b[^>]*>|<\/(?:p|li|div|h[1-6]|dd|tr)>|\n/i

type Described = Pick<ProductPage, 'flags' | 'specifications' | 'description'>

export function specLine(product: Described, key: string | null | undefined) {
  const names = (key || '').split(',').map(fold).filter(Boolean)
  if (!names.length) return null
  for (const html of [product.specifications, product.description]) {
    if (!html) continue
    const row = specs(html)?.rows.find(([name]) => names.includes(fold(name)))
    if (row) return row[1]
    for (const part of html.split(LINES)) {
      const text = plain(part)
      const at = text.indexOf(':')
      if (at > 0 && at <= 40 && names.includes(fold(text.slice(0, at)))) return text.slice(at + 1).trim() || null
    }
  }
  return null
}

export const splitList = (text: string) =>
  text
    .split(/\s*(?:[,;/|•·]|\se\s)\s*/)
    .map((part) => part.replace(/\.$/, '').trim())
    .filter(Boolean)

export const HAIR = ['liso', 'ondulado', 'cacheado', 'crespo'] as const
export type Hair = (typeof HAIR)[number]
const HAIR_WORDS: [RegExp, Hair[]][] = [
  [/^lis/, ['liso']],
  [/^ondul|^onda/, ['ondulado']],
  [/^cache|^cacho/, ['cacheado']],
  [/^cresp/, ['crespo']],
  [/^tod/, [...HAIR]],
]

export const hairOf = (word: string): Hair[] => HAIR_WORDS.find(([pattern]) => pattern.test(fold(word)))?.[1] ?? []

export const STEPS = ['h', 'n', 'r'] as const
export type Step = (typeof STEPS)[number]
const STEP_WORDS: [RegExp, Step][] = [
  [/^hidrata/, 'h'],
  [/^nutri/, 'n'],
  [/^reconstru/, 'r'],
]

export const stepOf = (word: string): Step | null => STEP_WORDS.find(([pattern]) => pattern.test(fold(word)))?.[1] ?? null

const wordsOf = (product: Described, key: string) => [...(product.flags ?? []).map((flag) => flag.name), ...splitList(specLine(product, key) ?? '')]

export const productSteps = (product: Described, key: string) => {
  const words = wordsOf(product, key)
  return STEPS.filter((step) => words.some((word) => stepOf(word) === step))
}

export const productHair = (product: Described, key: string) => {
  const words = wordsOf(product, key)
  return HAIR.filter((hair) => words.some((word) => hairOf(word).includes(hair)))
}

export function StepFlags({ flags = [] }: { flags?: Flag[] }) {
  if (!flags.length) return null

  return (
    <span className="flags">
      {flags.map((flag) => {
        const step = stepOf(flag.name)
        return step ? (
          <span key={flag.id} className="flag step-flag" data-step={step}>
            <b aria-hidden="true">{step.toUpperCase()}</b>
            {flag.name}{' '}
          </span>
        ) : (
          <span key={flag.id} className="flag" style={{ '--flag-color': flag.text_color ?? undefined, '--flag-background': flag.background_color ?? undefined } as CSSProperties}>
            {flag.name}{' '}
          </span>
        )
      })}
    </span>
  )
}

export function payment({ payment_methods }: Store) {
  const card = payment_methods.find((method) => method.type === 'credit_card')?.installments as { interest_free?: number; min_value?: number | string } | null | undefined
  return {
    pix: payment_methods.find((method) => method.type === 'pix')?.discount_percent ?? 0,
    parcels: card?.interest_free ?? 0,
    minParcel: Number(card?.min_value) || 0,
  }
}
