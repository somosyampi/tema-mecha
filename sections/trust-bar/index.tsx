import type { CSSProperties } from 'react'
import { Icon, route, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

export default function TrustBar({ settings, store }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.text)
  if (!items.length) return null

  return (
    <section className="trust" data-scheme={settings.scheme || 'accent-2'} data-style={settings.style || 'grid'} aria-label="Vantagens da loja">
      <ul className="wrap" style={{ '--n': items.length } as CSSProperties}>
        {items.map((item, index) => {
          const content = (
            <>
              <Icon name={item.icon} />
              <span>
                <strong>{item.text}</strong>
                {item.detail && <small>{item.detail}</small>}
              </span>
            </>
          )
          return <li key={index}>{item.link ? <Link href={route(item.link, store)}>{content}</Link> : content}</li>
        })}
      </ul>
    </section>
  )
}
