import type { CSSProperties } from 'react'
import { Block, fold, Heading, Hint, Icon, specLine, splitList, type Props, type Settings } from '../../src/shared'

type Active = { name: string; benefit?: string; icon?: string }

const symbol = (name: string) => {
  const [first, second] = name.trim().split(/\s+/)
  return second && second.length > 2 ? first[0].toUpperCase() + second[0].toLowerCase() : first.slice(0, 2).replace(/^./, (letter) => letter.toUpperCase())
}

export default function Actives({ settings, model, preview }: Props) {
  const glossary: Active[] = (settings.items as Settings[]).filter((item) => item.name).map((item) => ({ name: item.name, benefit: item.benefit, icon: item.icon }))
  const product = model.page === 'product' || model.page === 'landing' ? model.product : null
  const listed = product ? splitList(specLine(product, settings.key) ?? '') : null
  const items: Active[] = listed ? listed.map((name) => glossary.find((item) => fold(item.name) === fold(name)) ?? { name }) : glossary
  if (!items.length)
    return (
      preview && <Hint>Escreva os ativos nas especificações do produto, numa linha como "Ativos: Queratina, Pantenol". A descrição de cada um vem da lista desta seção.</Hint>
    )

  return (
    <Block settings={settings} name="actives">
      <div className="wrap">
        <Heading settings={settings} />
        <ul className="actives-list" data-layout={settings.layout || 'table'} style={{ '--n': items.length } as CSSProperties}>
          {items.map((item, index) => (
            <li key={item.name}>
              <span className="active-symbol" aria-hidden="true">
                <small>{String(index + 1).padStart(2, '0')}</small>
                {item.icon && item.icon !== 'none' ? <Icon name={item.icon} /> : symbol(item.name)}
              </span>
              <h3>{item.name}</h3>
              {item.benefit && <p>{item.benefit}</p>}
            </li>
          ))}
        </ul>
      </div>
    </Block>
  )
}
