import { LandingOffer } from '@useyampi/store-components/landing-offer'
import { HairChips } from '../../src/hair'
import type { Props } from '../../src/shared'
import { PHOTO_SIZES, THUMB } from '../product-main'

export default function KitOffer({ settings, store, model }: Props) {
  if (model.page !== 'landing') return null
  const { name, images, prices, installments, variations, skus, flags, tiers, spend, kits, rated } = model.product
  const thumbs = (model.settings.product_gallery as string) || 'bottom'

  return (
    <div className="product-page lp-offer wrap" data-layout="classic" data-thumbs={thumbs}>
      <LandingOffer
        settings={settings}
        product={{ name, images, prices, installments, variations, skus, flags, tiers, spend, kits, rated: rated && { ratings: rated.ratings } }}
        checkout={store.checkout}
        cashbacks={store.cashbacks}
        sizes={PHOTO_SIZES}
        thumb={THUMB}
      >
        <HairChips product={model.product} title="Para qual cabelo" keys="Tipo de cabelo, Tipo de fio" />
      </LandingOffer>
    </div>
  )
}
