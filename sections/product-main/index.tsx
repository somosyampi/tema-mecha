import { Accordion } from '@useyampi/store-components/accordion'
import { Crumbs } from '@useyampi/store-components/crumbs'
import { JsonLd } from '@useyampi/store-components/json-ld'
import { KitOffer } from '@useyampi/store-components/kit'
import { brl, plain } from '@useyampi/store-components/lib/format'
import { productSchema } from '@useyampi/store-components/lib/schema'
import { Price } from '@useyampi/store-components/price'
import { ProductView } from '@useyampi/store-components/product-view'
import { Prose } from '@useyampi/store-components/prose'
import { Rating, REVIEWS_ID } from '@useyampi/store-components/rating'
import { Specs } from '@useyampi/store-components/specs'
import { SpendTiers } from '@useyampi/store-components/spend-tiers'
import { Video } from '@useyampi/store-components/video'
import { Fragment, type CSSProperties, type ReactNode } from 'react'
import { HairChips } from '../../src/hair'
import { Icon, Rich, StepFlags, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'

export const PHOTO_SIZES = '(min-width: 900px) 52vw, 100vw'
const GRID_SIZES = '(min-width: 900px) 28vw, 86vw'
const GRID_FIRST = '(min-width: 900px) 56vw, 86vw'
export const THUMB = { width: 80, height: 80 }

const cashbackText = (text: string) => text.replaceAll('{percentual}', '{percent}%').replaceAll('{valor}', '{value}').replaceAll('{minimo}', '{min}')

export function Trust({ items }: { items: Settings[] }) {
  const shown = items.filter((item) => item.text)
  if (!shown.length) return null

  return (
    <ul className="product-trust">
      {shown.map((item, index) => (
        <li key={index}>
          <Icon name={item.icon} />
          {item.text}
        </li>
      ))}
    </ul>
  )
}

export default function ProductMain({ settings, store, model }: Props) {
  if (model.page !== 'product') return null
  const { product, siteUrl } = model
  const chosen = (model.settings.product_layout as string) || 'top'
  const layout = chosen === 'grid' && product.images.length < 2 ? 'classic' : chosen
  const grid = layout === 'grid'
  const minimal = settings.info_layout !== 'standard'
  // Na grade, a foto da ProductView fica escondida: com o mesmo `sizes`, o navegador baixa uma só vez a primeira foto.
  const sizes = grid ? GRID_FIRST : PHOTO_SIZES
  const details = [
    product.description && { id: 'descricao', title: settings.description_title || 'Descrição', open: settings.description_open, body: <Prose html={product.description} /> },
    settings.show_specifications && product.specifications && { id: 'detalhes', title: settings.specifications_title || 'Detalhes', open: false, body: <Specs html={product.specifications} /> },
    settings.show_shipping && {
      id: 'entrega',
      title: settings.shipping_title || 'Entrega e trocas',
      open: false,
      body: (
        <div className="prose">
          <Rich value={settings.shipping_text} />
          {store.pages.length > 0 && (
            <ul>
              {store.pages.map((page) => (
                <li key={page.slug}>
                  <a href={`/atendimento/${page.slug}`}>{page.name}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      ),
    },
  ].filter(Boolean) as { id: string; title: string; open: boolean; body: ReactNode }[]
  const ratings = settings.show_ratings ? product.rated?.ratings : undefined
  const pix = product.prices.pix && product.prices.pix.discount_percent > 0 && product.prices.pix.price < product.prices.price ? product.prices.pix.price : null

  return (
    <div id="comprar" className="product-page wrap" data-layout={layout} data-thumbs={(model.settings.product_gallery as string) || 'bottom'} data-fit={settings.image_fit} data-tiers={settings.tiers_style} data-kits={settings.kits_style}>
      <JsonLd
        data={productSchema({
          id: product.id,
          name: product.name,
          url: `${siteUrl}/${product.slug}/p`,
          images: product.images,
          description: plain(product.description ?? '').slice(0, 5000) || undefined,
          brand: product.brand,
          category: product.trail.map((category) => category.name).join(' > ') || undefined,
          variations: product.variations,
          skus: product.skus,
          prices: product.prices,
          ratings: product.rated?.ratings,
          reviews: product.rated?.reviews,
        })}
      />
      {settings.show_breadcrumbs && <Crumbs trail={product.trail} current={product.name} siteUrl={siteUrl} />}

      {layout === 'top' && (
        <div className="pdp-head">
          <p className="pdp-title" aria-hidden="true" style={{ '--chars': Math.max(product.name.length, 8) } as CSSProperties}>
            {product.name}
          </p>
          <div className="pdp-meta">
            {settings.show_brand && product.brand && <p className="eyebrow">{product.brand}</p>}
            <StepFlags flags={product.flags} />
            {ratings?.total ? (
              <a className="product-rating" href={`#${REVIEWS_ID}`}>
                <Rating value={ratings.average_rating} count={ratings.total} />
              </a>
            ) : null}
            <div className="pdp-price">
              <Price prices={product.prices} />
              {pix !== null && (
                <p>
                  <strong>{brl(pix)}</strong> no Pix
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {grid && (
        // ponytail: a grade mostra as fotos do produto, não as da variação escolhida; para trocá-las, ela teria de ir para a ProductView.
        <ul className="gallery-grid rail" tabIndex={0} aria-label={`Fotos de ${product.name}`}>
          {product.images.map((image, index) => (
            <li key={image.url}>
              <Image src={image.url} alt={index ? '' : product.name} fill sizes={index ? GRID_SIZES : sizes} loading={index ? 'lazy' : 'eager'} fetchPriority={index ? undefined : 'high'} />
            </li>
          ))}
        </ul>
      )}

      <ProductView
        name={product.name}
        brand={settings.show_brand && layout !== 'top' ? product.brand : undefined}
        images={product.images}
        prices={settings.show_installments ? product.prices : { ...product.prices, installments: undefined }}
        variations={product.variations}
        skus={product.skus}
        tiers={settings.show_tiers ? product.tiers : []}
        ratings={layout === 'top' ? undefined : ratings}
        warranty={settings.show_warranty ? product.warranty : undefined}
        installments={settings.show_installments ? product.installments : undefined}
        cashbacks={settings.show_cashback ? store.cashbacks : []}
        cashbackFormat={settings.cashback_format}
        cashbackThreshold={settings.cashback_threshold}
        cashbackFrom={settings.cashback_from}
        lowStock={settings.low_stock}
        groups={product.groups}
        sizes={sizes}
        thumb={THUMB}
        labels={{
          add: settings.add_label || 'Adicionar ao carrinho',
          ...(settings.tiers_title && { tiers: settings.tiers_title }),
          ...(settings.cashback_text && { cashback: cashbackText(settings.cashback_text) }),
          ...(settings.cashback_from_text && { cashbackFrom: cashbackText(settings.cashback_from_text) }),
        }}
      >
        {layout !== 'top' && product.flags?.length ? (
          <div className="pdp-flags">
            <StepFlags flags={product.flags} />
          </div>
        ) : null}
        {settings.show_hair && <HairChips product={product} title={settings.hair_title || 'Para qual cabelo'} keys={settings.hair_key} />}
        <Trust items={settings.trust as Settings[]} />
        {settings.show_spend && product.spend && <SpendTiers tiers={product.spend} labels={{ ...(settings.spend_title && { title: settings.spend_title }), note: settings.spend_note }} />}
        {settings.show_kits && product.kits.map((kit) => <KitOffer key={kit.id} kit={kit} labels={settings.kits_title ? { eyebrow: settings.kits_title } : undefined} />)}
        {settings.show_video && product.video && <Video url={product.video} title={`Vídeo de ${product.name}`} sizes={PHOTO_SIZES} />}
        {details.length > 0 &&
          (minimal ? (
            <div className="product-details" data-style="minimal">
              {details.map((detail) => (
                <Accordion key={detail.id} title={detail.title}>
                  {detail.body}
                </Accordion>
              ))}
            </div>
          ) : model.settings.product_info === 'tabs' ? (
            <div className="info-tabs">
              {details.map((detail, index) => (
                <Fragment key={detail.id}>
                  <input type="radio" name="informacoes" id={`info-${detail.id}`} defaultChecked={index === 0} />
                  <label htmlFor={`info-${detail.id}`}>{detail.title}</label>
                </Fragment>
              ))}
              {details.map((detail) => (
                <section key={detail.id}>
                  <h2>{detail.title}</h2>
                  {detail.body}
                </section>
              ))}
            </div>
          ) : (
            <div className="product-details">
              {details.map((detail) => (
                <Accordion key={detail.id} title={detail.title} open={detail.open}>
                  {detail.body}
                </Accordion>
              ))}
            </div>
          ))}
      </ProductView>
    </div>
  )
}
