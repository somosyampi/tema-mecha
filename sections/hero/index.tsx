import type { Banner } from '@useyampi/store-components/lib/home'
import type { CSSProperties } from 'react'
import { MechaArt, Sticker } from '../../src/art'
import { Actions, Art, isFirst, Words, type Props } from '../../src/shared'

const SIZES: Record<string, string> = { split: '(min-width: 900px) 50vw, 100vw', poster: '(min-width: 900px) 58vw, 100vw', image: '100vw' }

export default function Hero({ id, settings, store, model }: Props) {
  const style = (model.settings.hero_style as string) || 'split'
  const banners: Banner[] = settings.banners
  const priority = isFirst(model, id)
  const first = store.categories[0]
  const buttons = { ...settings, cta_link: settings.cta_link || (first ? `/${first.slug}` : '/') }
  const photo = banners.length > 0

  return (
    <section
      className="hero"
      data-style={style}
      data-scheme={style === 'image' && photo ? 'overlay' : settings.scheme || 'accent'}
      data-flip={settings.flip || undefined}
      data-height={settings.height}
      data-align={settings.align}
      data-art={photo ? undefined : ''}
      style={{ '--shade': `${settings.overlay ?? 35}%` } as CSSProperties}
    >
      <div className="hero-inner">
        <div className="hero-text">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {settings.title && (
            <h2 className="hero-title">
              <Words text={settings.title} />
            </h2>
          )}
          {settings.text && <p className="lede">{settings.text}</p>}
          <Actions settings={buttons} store={store} />
        </div>
        <div className="hero-media">
          {photo ? (
            // ponytail: sem troca automática, que pede JavaScript; as setas e os marcadores são os do navegador (::scroll-button), onde houver.
            <ul className="hero-slides rail" data-count={banners.length} tabIndex={banners.length > 1 ? 0 : undefined} aria-label={banners.length > 1 ? 'Banners' : undefined}>
              {banners.map((banner, index) => (
                <li key={banner.id}>
                  <Art banner={banner} store={store} sizes={SIZES[style] ?? SIZES.split} priority={priority && index === 0} link={false} portrait={style === 'split'} />
                </li>
              ))}
            </ul>
          ) : (
            <MechaArt />
          )}
          {settings.badge && <Sticker id={id} text={settings.badge} />}
        </div>
      </div>
    </section>
  )
}
