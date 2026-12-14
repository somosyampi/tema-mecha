import { brl } from '@useyampi/store-components/lib/format'
import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import type { CollectionValue } from '@useyampi/storefront-core/model'
import { ExampleProducts, Products } from '../../src/card'
import { Block, EXAMPLE_IMAGE, Heading, Hint, Icon, More, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

function Feature({ product, cta }: { product: CardProduct; cta: string }) {
  const prices = product.prices.data
  const saving = prices.has_promotion && prices.price_sale > prices.price ? prices.price_sale - prices.price : 0
  const off = saving ? Math.round((saving / prices.price_sale) * 100) : 0
  const parcels = prices.installments?.data?.text
  const photo = product.images.data[0]

  return (
    <article className="kit-feature">
      <Link href={`/produto/${product.slug}`} className="kit-feature-media" tabIndex={-1} aria-hidden="true">
        {photo ? <Image src={photo.url} alt="" fill sizes="(min-width: 900px) 30vw, 100vw" /> : <img className="example" src={EXAMPLE_IMAGE} alt="" />}
        {off >= 1 && <span className="kit-feature-off">−{off}%</span>}
      </Link>
      <div className="kit-feature-body">
        <h3>
          <Link href={`/produto/${product.slug}`}>{product.name}</Link>
        </h3>
        <Price prices={prices} />
        {saving >= 0.01 && <p className="kit-feature-saving">Economize {brl(saving)} no kit</p>}
        {parcels && <p className="note">{parcels}</p>}
        <Link href={`/produto/${product.slug}`} className="button">
          {cta}
          <Icon name="arrow-right" />
        </Link>
      </div>
    </article>
  )
}

export default function Kits({ settings, model, preview }: Props) {
  const collection = settings.collection as CollectionValue | null
  const products = collection?.products ?? []
  const feature = settings.layout !== 'grid'

  if (!products.length)
    return (
      preview && (
        <Block settings={settings} name="kits">
          <div className="wrap">
            <Heading settings={settings} />
            <ExampleProducts model={model} />
            <Hint>Escolha a coleção dos seus kits. O card mostra quanto o cliente economiza em cada um.</Hint>
          </div>
        </Block>
      )
    )

  const [first, ...rest] = products
  return (
    <Block settings={settings} name="kits">
      <div className="wrap">
        <Heading settings={settings} link={collection && settings.link_label && <More href={`/colecao/${collection.slug}`} label={settings.link_label} />} />
        {feature ? (
          <div className="kits-grid">
            <Feature product={first} cta={settings.cta || 'Quero este kit'} />
            {rest.length > 0 && <Products products={rest.slice(0, 4)} model={model} columns={2} mobile={2} />}
          </div>
        ) : (
          <Products products={products} model={model} columns={Number(settings.columns) || 4} mobile={2} />
        )}
      </div>
    </Block>
  )
}
