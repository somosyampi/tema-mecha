import type { CSSProperties } from 'react'
import { Actions, Block, Heading, Icon, More, route, type Props, type Settings } from '../../src/shared'

export default function Multicolumn({ settings, store }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.title || item.text)
  if (!items.length) return null
  const columns = Math.min(Number(settings.columns) || 3, items.length)

  return (
    <Block settings={settings} name="multicolumn">
      <div className="wrap">
        <Heading settings={settings} />
        <ul className="columns" data-style={settings.style || 'boxes'} data-align={settings.align} style={{ '--cols': columns } as CSSProperties}>
          {items.map((item, index) => (
            <li key={index}>
              <span className="column-mark" aria-hidden="true">
                {item.icon && item.icon !== 'none' ? <Icon name={item.icon} /> : String(index + 1).padStart(2, '0')}
              </span>
              {item.title && <h3>{item.title}</h3>}
              {item.text && <p>{item.text}</p>}
              {item.link_label && <More href={route(item.link, store)} label={item.link_label} />}
            </li>
          ))}
        </ul>
        <Actions settings={settings} store={store} />
      </div>
    </Block>
  )
}
