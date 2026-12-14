import { brl } from '@useyampi/store-components/lib/format'
import { OFFER_ID } from '@useyampi/store-components/lib/landing'
import { Price } from '@useyampi/store-components/price'
import { Icon, type Props } from '../../src/shared'
import Image from '../../src/shims/image'

export default function BuyBar({ settings, model }: Props) {
  if (model.page !== 'product' && model.page !== 'landing') return null
  const { product } = model
  const prices = product.prices
  const pix = prices.pix && prices.pix.discount_percent > 0 && prices.pix.price < prices.price ? prices.pix.price : null
  const photo = product.images[0]

  return (
    <aside className="buy-bar" data-position={settings.position || 'bottom'} data-always={settings.always || undefined} aria-label="Barra de compra">
      <div className="buy-bar-inner wrap">
        {settings.show_image !== false && photo && (
          <span className="buy-bar-media">
            <Image src={photo.url} alt="" width={56} height={56} />
          </span>
        )}
        <p className="buy-bar-name">{product.name}</p>
        <div className="buy-bar-price">
          <Price prices={prices} />
          {pix !== null && settings.show_pix !== false && (
            <p className="buy-bar-pix">
              <strong>{brl(pix)}</strong> no Pix
            </p>
          )}
        </div>
        <a href={`#${OFFER_ID}`} className="button buy-bar-button">
          {settings.button || 'Comprar agora'}
          <Icon name="arrow-right" />
        </a>
      </div>
    </aside>
  )
}
