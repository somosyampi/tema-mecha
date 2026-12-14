import type { CollectionValue } from '@useyampi/storefront-core/model'
import { ExampleProducts } from '../../src/card'
import { Block, Heading, Hint, More, type Props } from '../../src/shared'
import { Shelf } from '../../src/shelf'

export default function Collection({ id, settings, model, preview }: Props) {
  const collections = [settings.collection, settings.collection_2, settings.collection_3].filter((collection): collection is CollectionValue => !!collection?.products.length)

  if (!collections.length)
    return (
      preview && (
        <Block settings={settings} name="shelf">
          <div className="wrap">
            <Heading settings={{ ...settings, title: settings.title || 'Vitrine de coleção' }} />
            <ExampleProducts model={model} columns={Number(settings.columns) || 4} count={Number(settings.columns) || 4} />
            <Hint>Escolha uma coleção para mostrar os produtos dela. Com duas ou três, a vitrine ganha abas.</Hint>
          </div>
        </Block>
      )
    )

  const tabs = collections.map((collection, index) => ({
    id: String(collection.id),
    label: (settings[index ? `tab_${index + 1}` : 'tab_1'] as string) || collection.name,
    products: collection.products,
    more: settings.link_label ? (
      <p className="shelf-more">
        <More href={`/colecao/${collection.slug}`} label={settings.link_label} />
      </p>
    ) : undefined,
  }))

  return (
    <Block settings={settings} name="shelf">
      <div className="wrap">
        <Heading settings={{ ...settings, title: settings.title || (collections.length === 1 ? collections[0].name : '') }} />
        <Shelf id={id} tabs={tabs} model={model} settings={settings} />
      </div>
    </Block>
  )
}
