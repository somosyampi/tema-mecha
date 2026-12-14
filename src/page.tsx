import { CartProvider } from '@useyampi/store-components/cart'
import { CookieNotice } from '@useyampi/store-components/cookie-notice'
import type { Model, SectionModel } from '@useyampi/storefront-core/model'
import { sections as registry } from '@useyampi/storefront-core/sections'
import type { GroupKind } from '@useyampi/storefront-core/theme'
import { Icon, type Settings } from './shared'

const cartOptions = (settings: Settings) => ({
  variant: settings.cart_layout as string,
  savings: { items: settings.cart_item_savings === true, total: settings.cart_savings === true },
  empty: {
    text: settings.cart_empty_text,
    action: settings.cart_empty_button ? { label: settings.cart_empty_button as string, href: (settings.cart_empty_link as string | null) || '/' } : undefined,
  },
})

function Section({ section, model }: { section: SectionModel; model: Model }) {
  const Own = registry[section.type]
  return Own ? <Own id={section.id} settings={section.settings} store={model.store} model={model} preview={model.preview === true} /> : null
}

function Sections({ model, sections = model.sections, group }: { model: Model; sections?: SectionModel[]; group?: GroupKind }) {
  return sections.map((section) => (
    // @ts-expect-error
    <yampi-section key={section.id} data-id={section.id} data-type={section.type} data-group={group}>
      <Section section={section} model={model} />
    </yampi-section>
  ))
}

export function PageSections({ model }: { model: Model }) {
  return (
    <CartProvider checkout={model.store.checkout} {...cartOptions(model.settings)}>
      <Sections model={model} />
    </CartProvider>
  )
}

function NotFound() {
  return (
    <div className="not-found wrap">
      <p className="not-found-code" aria-hidden="true">
        404
      </p>
      <p className="eyebrow">Erro 404</p>
      <h1>Esta página saiu do cronograma</h1>
      <p className="lede">O endereço pode ter mudado ou o produto saiu de linha. Busque pelo que você procura.</p>
      <form action="/busca" role="search" className="not-found-search">
        <input type="search" name="q" placeholder="Shampoo, máscara, finalizador..." aria-label="Buscar produtos" required minLength={2} />
        <button className="button" aria-label="Buscar">
          <Icon name="search" />
        </button>
      </form>
      <a href="/" className="more">
        Voltar para o início
        <Icon name="arrow-right" />
      </a>
    </div>
  )
}

function Content({ model }: { model: Model }) {
  if (model.page === 'home')
    return (
      <>
        <h1 className="sr-only">{model.store.name}</h1>
        <Sections model={model} />
      </>
    )
  if (model.page === 'not-found') return <NotFound />
  return <Sections model={model} />
}

export function Page({ model }: { model: Model }) {
  const { store, settings } = model
  const landing = model.page === 'landing'
  const first = model.sections[0]
  const overHero = first?.type === 'hero' && settings.hero_style === 'image' && !!(first.settings.banners as unknown[] | undefined)?.length

  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <CartProvider checkout={store.checkout} {...cartOptions(settings)}>
        <Sections model={model} sections={model.groups?.header ?? []} group="header" />
        <main
          id="conteudo"
          data-width={settings.page_layout === 'full' ? 'full' : undefined}
          data-page={model.page}
          data-over={overHero || undefined}
          data-heading={String(settings.font_heading ?? 'Big Shoulders').includes('Big Shoulders') ? undefined : 'wide'}
          data-lp={landing ? settings.lp_style || 'poster' : undefined}
          data-lp-offer={landing ? settings.lp_offer || 'side' : undefined}
          data-lp-countdown={landing ? settings.lp_countdown || 'band' : undefined}
          data-lp-guarantees={landing ? settings.lp_guarantees || 'cards' : undefined}
          data-lp-reviews={landing ? settings.lp_reviews || 'wall' : undefined}
        >
          <Content model={model} />
        </main>
        <Sections model={model} sections={model.groups?.footer ?? []} group="footer" />
      </CartProvider>
      {store.cookies && <CookieNotice href={`/atendimento/${store.cookies.slug}`} />}
      <script type="module" src={__CLIENT_SCRIPT__} />
    </>
  )
}

declare const __CLIENT_SCRIPT__: string
