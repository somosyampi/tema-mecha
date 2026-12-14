import type { ImageValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { HairArt } from '../../src/art'
import { Block, Heading, HAIR, Icon, route, type Hair, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

export default function HairTypes({ settings, store }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.name)
  if (!items.length) return null

  return (
    <Block settings={settings} name="hair-types">
      <div className="wrap">
        <Heading settings={settings} />
        <ul className="hair-list" data-layout={settings.layout || 'ruler'} style={{ '--n': items.length } as CSSProperties}>
          {items.map((item, index) => {
            const image = item.image as ImageValue | null
            const kind: Hair = HAIR.includes(item.icon) ? item.icon : 'liso'
            return (
              <li key={index} data-kind={kind}>
                <Link href={item.link ? route(item.link, store) : `/busca?q=${encodeURIComponent(item.name)}`} className="hair-item">
                  <span className="hair-media">{image ? <Image src={image.url} alt="" fill sizes="(min-width: 900px) 25vw, 50vw" /> : <HairArt kind={kind} />}</span>
                  <span className="hair-body">
                    {item.code && <span className="hair-code">{item.code}</span>}
                    <span className="hair-name">{item.name}</span>
                    {item.text && <span className="hair-text">{item.text}</span>}
                  </span>
                  <Icon name="arrow-right" />
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </Block>
  )
}
