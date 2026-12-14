import type { Banner } from '@useyampi/store-components/lib/home'
import { MechaArt } from '../../src/art'
import { Actions, Art, Block, isFirst, Rich, Words, type Props } from '../../src/shared'

export default function ImageText({ id, settings, store, model }: Props) {
  const banners: Banner[] = settings.banners.slice(0, 1)

  return (
    <Block settings={settings} name="image-text">
      <div className="image-text-grid wrap" data-flip={settings.flip || undefined} data-media={settings.media_width} data-valign={settings.valign} data-ratio={settings.ratio}>
        <div className="image-text-media">
          {banners.length > 0 ? <Art banner={banners[0]} store={store} sizes="(min-width: 900px) 50vw, 100vw" priority={isFirst(model, id)} portrait /> : <MechaArt />}
          {settings.number && (
            <span className="image-text-number" aria-hidden="true">
              {settings.number}
            </span>
          )}
        </div>
        <div className="image-text-body">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {settings.title && (
            <h2>
              <Words text={settings.title} />
            </h2>
          )}
          <Rich value={settings.text} />
          <Actions settings={settings} store={store} />
        </div>
      </div>
    </Block>
  )
}
