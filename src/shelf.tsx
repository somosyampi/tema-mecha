import type { CardProduct } from '@useyampi/store-components/lib/types'
import type { Model } from '@useyampi/storefront-core/model'
import { Fragment, type CSSProperties, type ReactNode } from 'react'
import { Products } from './card'

type Tab = { id: string; label: string; products: CardProduct[]; more?: ReactNode }

export function Shelf({ id, tabs, model, settings }: { id: string; tabs: Tab[]; model: Model; settings: Record<string, any> }) {
  const grid = (tab: Tab) => (
    <Products
      products={tab.products}
      model={model}
      layout={settings.layout}
      columns={Number(settings.columns) || 4}
      mobile={Number(settings.columns_mobile) || 2}
      ranked={settings.ranked === true}
      label={tab.label}
    />
  )
  if (tabs.length === 1)
    return (
      <>
        {grid(tabs[0])}
        {tabs[0].more}
      </>
    )

  return (
    <div className="shelf-tabs" style={{ '--tabs': tabs.length } as CSSProperties}>
      <div className="shelf-tab-list" role="presentation">
        {tabs.map((tab, index) => (
          <Fragment key={tab.id}>
            <input type="radio" name={`abas-${id}`} id={`aba-${id}-${index}`} defaultChecked={index === 0} />
            <label htmlFor={`aba-${id}-${index}`}>{tab.label}</label>
          </Fragment>
        ))}
      </div>
      {tabs.map((tab, index) => (
        <section key={tab.id} className="shelf-panel" data-index={index} aria-label={tab.label}>
          {grid(tab)}
          {tab.more}
        </section>
      ))}
    </div>
  )
}
