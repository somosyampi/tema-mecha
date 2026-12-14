import { https } from '@useyampi/store-components/lib/home'
import type { CategoryValue, ImageValue, Store } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { HairArt } from '../../src/art'
import { Block, Heading, HAIR, Icon, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

type Tile = { id: number; name: string; slug: string; cover: string | null }

function tiles(store: Store, items: { category: CategoryValue | null; image: ImageValue | null }[]): Tile[] {
  const all = store.categories.flatMap((category) => [category, ...(category.children?.data ?? [])])
  const covers = new Map(all.map((category) => [category.id, category.category_cover]))
  const chosen = items.flatMap(({ category, image }) => {
    if (!category) return []
    const cover = image?.url ?? covers.get(category.id)
    return [{ ...category, cover: cover ? https(cover) : null }]
  })
  // Sem escolha no editor, as categorias principais da loja: a seção já sai pronta.
  return chosen.length ? chosen : store.categories.map(({ id, name, slug, category_cover }) => ({ id, name, slug, cover: category_cover ? https(category_cover) : null }))
}

export default function Categories({ settings, store, model }: Props) {
  const categories = tiles(store, settings.items)
  if (!categories.length) return null
  const style = (model.settings.categories_style as string) || 'tiles'
  const columns = Math.min(Number(settings.columns) || 4, categories.length)

  return (
    <Block settings={settings} name="categories">
      <div className="wrap">
        <Heading settings={settings} />
        <ul className="category-grid" data-style={style} data-mobile={settings.mobile} style={{ '--cols': columns } as CSSProperties}>
          {categories.map((category, index) => (
            <li key={category.id}>
              <Link href={`/categoria/${category.slug}`}>
                <span className="category-media" data-empty={category.cover ? undefined : ''}>
                  {category.cover ? (
                    <Image src={category.cover} alt="" fill sizes={style === 'index' ? '320px' : `(min-width: 900px) ${Math.round(100 / columns)}vw, 45vw`} />
                  ) : (
                    style !== 'index' && <HairArt kind={HAIR[index % HAIR.length]} />
                  )}
                </span>
                <span className="category-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="category-name">{category.name}</span>
                <Icon name="arrow-right" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Block>
  )
}
