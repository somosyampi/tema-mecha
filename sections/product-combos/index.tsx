import { Combos } from '@useyampi/store-components/combos'
import { KitOffer } from '@useyampi/store-components/kit'
import { Block, Heading, Hint, type Props } from '../../src/shared'

export default function ProductCombos({ settings, model, preview }: Props) {
  if (model.page !== 'product') return null
  const { combos, kits } = model.product
  const showKits = settings.show_kits !== false && kits.length > 0
  if (!combos.length && !showKits) return preview && <Hint>Este produto não tem kits nem compre junto. A seção aparece nos produtos que têm.</Hint>

  return (
    <Block settings={settings} name="routine">
      <div className="wrap" data-combos={settings.style}>
        <Heading settings={settings} />
        {showKits && (
          <div className="routine-kits">
            {kits.map((kit) => (
              <KitOffer key={kit.id} kit={kit} labels={settings.kits_title ? { eyebrow: settings.kits_title } : undefined} />
            ))}
          </div>
        )}
        {combos.length > 0 && <Combos combos={combos} labels={settings.combos_title ? { title: settings.combos_title } : undefined} />}
      </div>
    </Block>
  )
}
