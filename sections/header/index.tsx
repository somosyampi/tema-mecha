import { CartButton } from '@useyampi/store-components/cart'
import type { Category } from '@useyampi/store-components/lib/types'
import { SearchBox } from '@useyampi/store-components/search'
import { Icon, route, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const CART_LABELS = { open_one: 'Abrir carrinho, {count} item', open_other: 'Abrir carrinho, {count} itens' }

type Hair = { label: string; icon: string; href: string }

function Panel({ category }: { category: Category }) {
  const children = category.children?.data ?? []
  if (!children.length) return null

  return (
    <div className="nav-panel">
      <ul data-long={children.length > 8 || undefined}>
        {children.map((child) => (
          <li key={child.id}>
            <Link href={`/categoria/${category.slug}/${child.slug}`}>{child.name}</Link>
          </li>
        ))}
      </ul>
      <Link href={`/categoria/${category.slug}`} className="more">
        Ver tudo em {category.name}
        <Icon name="arrow-right" />
      </Link>
    </div>
  )
}

function HairLinks({ items, className, label }: { items: Hair[]; className: string; label: string }) {
  return (
    <nav className={className} aria-label={label}>
      <ul>
        {items.map((item) => (
          <li key={item.label}>
            <Link href={item.href}>
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default function Header({ settings, store, model }: Props) {
  const global = model.settings
  const style = (global.header_style as string) || 'types'
  const promotions = settings.promotions !== false ? store.promotions : []
  const hair: Hair[] = (settings.hair as Settings[])
    .filter((item) => item.label)
    .map((item) => ({ label: item.label, icon: item.icon, href: item.link ? route(item.link, store) : `/busca?q=${encodeURIComponent(item.label)}` }))
  const logo = (
    <Link href="/" className="logo">
      {store.logo_url ? <Image src={store.logo_url} alt={store.name} fill sizes="260px" loading="eager" /> : <span className="logo-text">{store.name}</span>}
    </Link>
  )
  const categories = style !== 'minimal' && store.categories.length + promotions.length > 0 && (
    <nav className="nav" aria-label="Categorias">
      <ul className="wrap">
        {store.categories.map((category) => (
          <li key={category.id}>
            <Link href={`/categoria/${category.slug}`}>
              {category.name}
              {category.children?.data.length ? <Icon name="chevron-down" /> : null}
            </Link>
            <Panel category={category} />
          </li>
        ))}
        {promotions.map((promotion) => (
          <li key={promotion.slug}>
            <Link href={`/promocao/${promotion.slug}`} className="nav-sale">
              {promotion.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )

  return (
    <header
      className="site-header"
      data-style={style}
      data-sticky={global.header_sticky !== false || undefined}
      data-transparent={global.header_transparent || undefined}
      data-divider={settings.divider || undefined}
    >
      <div className="header-bar wrap">
        <div className="header-start">
          <button className="icon-button menu-toggle" popoverTarget="menu" aria-label="Abrir menu">
            <Icon name="menu" />
            <span className="menu-word">Menu</span>
          </button>
          {style === 'center' && (
            <button className="icon-button search-toggle" popoverTarget="busca" aria-label="Buscar">
              <Icon name="search" />
            </button>
          )}
        </div>
        {logo}
        {style === 'types' && hair.length > 0 && <HairLinks items={hair} className="hair-nav" label="Por tipo de cabelo" />}
        <div className="header-actions">
          {style !== 'center' && (
            <button className="icon-button" popoverTarget="busca" aria-label="Buscar">
              <Icon name="search" />
            </button>
          )}
          <CartButton labels={CART_LABELS} />
        </div>
      </div>

      {categories}
      {style === 'types' && hair.length > 0 && <HairLinks items={hair} className="hair-strip" label="Tipos de cabelo" />}

      <div id="busca" popover="auto" className="search-panel">
        <div className="wrap">
          <SearchBox
            endpoint={model.searchUrl}
            storeId={store.id}
            complete={settings.search_complete !== false}
            popular={settings.search_popular !== false}
            terms={settings.search_terms?.split('\n')}
            panel="busca"
            labels={{ ...(settings.search_placeholder && { placeholder: settings.search_placeholder }), ...(settings.search_title && { top: settings.search_title }) }}
          />
          <button className="icon-button" popoverTarget="busca" popoverTargetAction="hide" aria-label="Fechar busca">
            <Icon name="close" />
          </button>
        </div>
      </div>

      <nav id="menu" popover="auto" className="menu" aria-label="Menu" data-full={global.mobile_menu === 'fullscreen' || undefined} data-scheme={global.mobile_menu === 'fullscreen' ? 'accent' : undefined}>
        <div className="menu-head">
          <p className="eyebrow">Menu</p>
          <button className="icon-button" popoverTarget="menu" popoverTargetAction="hide" aria-label="Fechar menu">
            <Icon name="close" />
          </button>
        </div>
        {hair.length > 0 && (
          <div className="menu-hair">
            {settings.hair_title && <p className="eyebrow">{settings.hair_title}</p>}
            <ul>
              {hair.map((item) => (
                <li key={item.label}>
                  <Link href={item.href}>
                    <Icon name={item.icon} />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        <ul className="menu-list">
          {store.categories.map((category) =>
            category.children?.data.length ? (
              <li key={category.id}>
                <details>
                  <summary>
                    {category.name}
                    <Icon name="chevron-down" />
                  </summary>
                  <ul>
                    <li>
                      <Link href={`/categoria/${category.slug}`}>Ver tudo</Link>
                    </li>
                    {category.children.data.map((child) => (
                      <li key={child.id}>
                        <Link href={`/categoria/${category.slug}/${child.slug}`}>{child.name}</Link>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            ) : (
              <li key={category.id}>
                <Link href={`/categoria/${category.slug}`}>{category.name}</Link>
              </li>
            ),
          )}
          {promotions.map((promotion) => (
            <li key={promotion.slug}>
              <Link href={`/promocao/${promotion.slug}`} className="nav-sale">
                {promotion.name}
              </Link>
            </li>
          ))}
        </ul>
        {settings.pages !== false && store.pages.length > 0 && (
          <ul className="menu-pages">
            {store.pages.map((page) => (
              <li key={page.slug}>
                <Link href={`/atendimento/${page.slug}`}>{page.name}</Link>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  )
}
