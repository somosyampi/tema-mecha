import { quickBuySku } from '@useyampi/store-components/lib/cart'
import { brl } from '@useyampi/store-components/lib/format'
import type { CardProduct, Prices } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import { QuickBuy } from '@useyampi/store-components/quick-buy'
import { Rating } from '@useyampi/store-components/rating'
import type { Model } from '@useyampi/storefront-core/model'
import type { CSSProperties, ReactNode } from 'react'
import { EXAMPLE_IMAGE, payment, StepFlags, stepOf } from './shared'
import Image, { getImageProps } from './shims/image'
import Link from './shims/link'

const QUICK_LABELS = { add: 'Adicionar {name} ao carrinho' }
const RATING_LABELS = { count_one: '({count})', count_other: '({count})' }
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='

export type CardOptions = {
  style: string
  quickBuy: boolean
  hover: boolean
  discount: boolean
  flags: boolean
  rating: boolean
  installments: boolean
  pix: boolean
  parcels: number
  minParcel: number
  storePix: number
}

export function cardOptions({ settings, store }: Model): CardOptions {
  const { pix, parcels, minParcel } = payment(store)
  return {
    style: (settings.card_style as string) || 'band',
    quickBuy: settings.quick_buy !== false,
    hover: settings.card_hover !== false,
    discount: settings.card_discount !== false,
    flags: settings.card_flags !== false,
    rating: settings.card_rating !== false,
    installments: settings.card_installments !== false,
    pix: settings.card_pix !== false,
    parcels,
    minParcel,
    storePix: pix,
  }
}

// A busca não traz o texto das parcelas: aí ele sai da regra de parcelamento da loja.
function installments(prices: Prices, { parcels, minParcel }: CardOptions) {
  const text = prices.installments?.data?.text
  if (text) return text
  const count = Math.min(parcels, minParcel > 0 ? Math.floor(prices.price / minParcel) : parcels)
  return count > 1 ? `${count}x de ${brl(prices.price / count)} sem juros` : null
}

function pixPrice(prices: Prices, { storePix }: CardOptions) {
  if (prices.pix && prices.pix.discount_percent > 0 && prices.pix.price < prices.price) return prices.pix.price
  return storePix > 0 ? prices.price * (1 - storePix / 100) : null
}

// <source> com media: no celular, sem hover, a segunda foto nem é baixada.
function Alternate({ src, sizes }: { src: string; sizes: string }) {
  const { props } = getImageProps({ src, alt: '', sizes, fill: true })

  return (
    <picture className="card-alt">
      <source media="(hover: hover) and (pointer: fine)" srcSet={props.srcSet ?? props.src} sizes={props.sizes} />
      <img src={BLANK} alt="" loading="lazy" decoding="async" />
    </picture>
  )
}

type CardProps = { product: CardProduct; options: CardOptions; sizes: string; eager?: boolean; rank?: number }

export function Card({ product, options, sizes, eager = false, rank }: CardProps) {
  const prices = product.prices.data
  const [photo, back] = product.images.data
  const off = prices.has_promotion && prices.price_sale > prices.price ? Math.round((1 - prices.price / prices.price_sale) * 100) : 0
  const pix = options.pix ? pixPrice(prices, options) : null
  const parcels = options.installments ? installments(prices, options) : null
  const quick = options.quickBuy ? quickBuySku(product) : null
  const flags = options.flags ? (product.flags?.data ?? []) : []
  const step = flags.map((flag) => stepOf(flag.name)).find(Boolean)
  const href = `/produto/${product.slug}`

  return (
    <li className="card" data-step={step ?? undefined}>
      <Link href={href} className="card-link">
        <span className="card-media">
          {photo ? <Image src={photo.url} alt="" fill sizes={sizes} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} /> : <img className="example" src={EXAMPLE_IMAGE} alt="" />}
          {options.hover && back && <Alternate src={back.url} sizes={sizes} />}
          {rank !== undefined && <span className="card-rank">{String(rank).padStart(2, '0')}</span>}
          {((options.discount && off >= 1) || flags.length > 0) && (
            <span className="card-badges">
              {options.discount && off >= 1 && <span className="badge badge-sale">−{off}%</span>}
              <StepFlags flags={flags} />
            </span>
          )}
        </span>
        <span className="card-name">{product.name}</span>
      </Link>
      {options.rating && product.total_approved_reviews ? <Rating value={product.rating} count={product.total_approved_reviews} labels={RATING_LABELS} /> : null}
      <div className="card-price">
        <Price prices={prices} />
        {pix !== null && (
          <p className="card-pix">
            <strong>{brl(pix)}</strong> no Pix
          </p>
        )}
        {parcels && <p className="card-parcels">{parcels}</p>}
      </div>
      {quick ? (
        <QuickBuy skuId={quick} name={product.name} labels={QUICK_LABELS} />
      ) : (
        // O card inteiro já é o link: este repete o destino para o mouse, fora do teclado e do leitor de tela.
        <Link href={href} className="card-cta" tabIndex={-1} aria-hidden="true">
          {product.blocked_sale ? 'Esgotado' : 'Escolher'}
        </Link>
      )}
    </li>
  )
}

export const cardSizes = (columns = 4, mobile = 2) => `(min-width: 1000px) ${Math.round(100 / columns)}vw, (min-width: 700px) 34vw, ${Math.round(100 / mobile)}vw`

type GridProps = { products: CardProduct[]; model: Model; layout?: string; columns?: number; mobile?: number; eager?: number; ranked?: boolean; label?: string }

export function Products({ products, model, layout = 'grid', columns = 4, mobile = 2, eager = 0, ranked = false, label }: GridProps) {
  const options = cardOptions(model)
  const sizes = cardSizes(columns, mobile)
  const rail = layout === 'rail'
  const list = (
    <ul
      className={rail ? 'products rail' : 'products'}
      data-layout={layout}
      data-card={options.style}
      style={{ '--cols': columns, '--cols-t': Math.min(columns, 3), '--cols-m': mobile } as CSSProperties}
      tabIndex={rail ? 0 : undefined}
      aria-label={rail ? (label ?? 'Produtos') : label}
    >
      {products.map((product, index) => (
        <Card key={product.id} product={product} options={options} sizes={sizes} eager={index < eager} rank={ranked ? index + 1 : undefined} />
      ))}
    </ul>
  )

  return rail ? <Rail>{list}</Rail> : list
}

export const Rail = ({ children }: { children: ReactNode }) => <div className="rail-frame">{children}</div>

export function ExampleProducts({ count = 4, columns = 4, model }: { count?: number; columns?: number; model: Model }) {
  return (
    <ul className="products" data-layout="grid" data-card={(model.settings.card_style as string) || 'band'} style={{ '--cols': columns, '--cols-t': Math.min(columns, 3), '--cols-m': 2 } as CSSProperties}>
      {Array.from({ length: count }, (_, index) => (
        <li key={index} className="card">
          <span className="card-link">
            <span className="card-media">
              <img className="example" src={EXAMPLE_IMAGE} alt="" />
            </span>
            <span className="card-name">Nome do produto</span>
          </span>
          <div className="card-price">
            <p className="price">
              <span>R$ 0,00</span>
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}
