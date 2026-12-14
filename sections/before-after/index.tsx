import type { ImageValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { FiberArt } from '../../src/art'
import { CompareRange } from '../../src/compare'
import { Actions, Block, Icon, Words, type Props } from '../../src/shared'
import Image from '../../src/shims/image'

const SIZES = '(min-width: 900px) 50vw, 100vw'

export default function BeforeAfter({ settings, store }: Props) {
  const before = settings.before as ImageValue | null
  const after = settings.after as ImageValue | null
  const start = Number(settings.start) || 50
  const beforeLabel = settings.before_label || 'Antes'
  const afterLabel = settings.after_label || 'Depois'
  const points = String(settings.points ?? '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
  const photo = (image: ImageValue | null, state: 'before' | 'after', label: string) =>
    image ? <Image src={image.url} alt={image.alt || label} fill sizes={SIZES} /> : <FiberArt state={state} />

  return (
    <Block settings={settings} name="before-after">
      <div className="ba-grid wrap" data-flip={settings.flip || undefined}>
        <div className="ba-media">
          {settings.layout === 'pair' ? (
            <div className="ba-pair">
              <figure data-state="before">
                {photo(before, 'before', beforeLabel)}
                <figcaption>{beforeLabel}</figcaption>
              </figure>
              <figure data-state="after">
                {photo(after, 'after', afterLabel)}
                <figcaption>{afterLabel}</figcaption>
              </figure>
            </div>
          ) : (
            <div className="compare" style={{ '--pos': `${start}%` } as CSSProperties}>
              <div className="compare-layer compare-before">{photo(before, 'before', beforeLabel)}</div>
              <div className="compare-layer compare-after">{photo(after, 'after', afterLabel)}</div>
              <span className="compare-handle" aria-hidden="true" />
              <span className="compare-label" data-side="before" aria-hidden="true">
                {beforeLabel}
              </span>
              <span className="compare-label" data-side="after" aria-hidden="true">
                {afterLabel}
              </span>
              <CompareRange start={start} label={`Arraste para comparar ${beforeLabel.toLowerCase()} e ${afterLabel.toLowerCase()}`} />
            </div>
          )}
        </div>
        <div className="ba-text">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {settings.title && (
            <h2>
              <Words text={settings.title} />
            </h2>
          )}
          {settings.text && <p className="lede">{settings.text}</p>}
          {points.length > 0 && (
            <ul className="ba-points">
              {points.map((point, index) => (
                <li key={index}>
                  <Icon name="yes" />
                  {point}
                </li>
              ))}
            </ul>
          )}
          <Actions settings={settings} store={store} />
          {settings.note && <p className="note">{settings.note}</p>}
        </div>
      </div>
    </Block>
  )
}
