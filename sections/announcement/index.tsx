import { route, payment, type Props } from '../../src/shared'
import Link from '../../src/shims/link'
import type { Store } from '@useyampi/storefront-core/model'

function conditions(store: Store) {
  const { pix, parcels } = payment(store)
  return [pix ? `${pix}% off no Pix` : null, parcels > 1 ? `Até ${parcels}x sem juros` : null].filter((line): line is string => !!line)
}

export default function Announcement({ settings, store, model }: Props) {
  const written = String(settings.text ?? '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
  const lines = written.length ? written : conditions(store)
  if (!lines.length || (settings.only_home && model.page !== 'home')) return null
  const ticker = settings.style === 'ticker'
  // Na faixa, as mensagens se repetem até passar da largura de uma tela grande: assim ela emenda sem buraco.
  const copies = ticker ? Math.max(1, Math.ceil(200 / lines.reduce((total, line) => total + line.length + 8, 0))) : 1
  const row = (hidden?: boolean) => (
    <p className="announcement-row" aria-hidden={hidden || undefined}>
      {Array.from({ length: copies }, (_, copy) =>
        lines.map((line, index) => (
          <span key={`${copy}-${index}`} aria-hidden={copy > 0 || undefined}>
            {line}
          </span>
        )),
      )}
    </p>
  )
  const content = ticker ? (
    <div className="ticker" data-speed={settings.speed}>
      {row()}
      {row(true)}
    </div>
  ) : (
    <div className="wrap">{row()}</div>
  )

  return (
    <aside className="announcement" data-style={ticker ? 'ticker' : 'static'} aria-label="Aviso da loja">
      {settings.link ? (
        <Link href={route(settings.link, store)} className="announcement-link">
          {content}
        </Link>
      ) : (
        content
      )}
    </aside>
  )
}
