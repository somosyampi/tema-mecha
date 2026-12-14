import { Icon, productHair, type Hair } from './shared'
import type { ProductPage } from '@useyampi/storefront-core/model'

export const HAIR_NAMES: Record<Hair, string> = { liso: 'Liso', ondulado: 'Ondulado', cacheado: 'Cacheado', crespo: 'Crespo' }

export function HairChips({ product, title, keys }: { product: Pick<ProductPage, 'flags' | 'specifications' | 'description'>; title: string; keys: string }) {
  const mine = productHair(product, keys)
  if (!mine.length) return null

  return (
    <div className="product-hair">
      <p className="eyebrow">{title}</p>
      <ul>
        {(Object.keys(HAIR_NAMES) as Hair[]).map((hair) => (
          <li key={hair} data-on={mine.includes(hair) || undefined}>
            <Icon name={hair} />
            {HAIR_NAMES[hair]}
            {mine.includes(hair) ? <span className="sr-only"> (indicado)</span> : <span className="sr-only"> (não indicado)</span>}
          </li>
        ))}
      </ul>
    </div>
  )
}
