import type { CSSProperties } from 'react'
import { Block, Heading, Hint, type Props, type Settings } from '../../src/shared'

export default function Results({ settings, preview }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.value)
  if (!items.length) return preview && <Hint>Escreva os números da sua loja, com a fonte de cada um.</Hint>

  return (
    <Block settings={settings} name="results">
      <div className="wrap">
        <Heading settings={settings} />
        <dl className="results-list" data-layout={settings.layout || 'giant'} style={{ '--n': items.length } as CSSProperties}>
          {items.map((item, index) => (
            <div key={index}>
              <dt>{item.label}</dt>
              <dd>
                {item.value}
                {item.unit && <small>{item.unit}</small>}
              </dd>
            </div>
          ))}
        </dl>
        {settings.source && <p className="results-source">{settings.source}</p>}
      </div>
    </Block>
  )
}
