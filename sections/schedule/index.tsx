import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import { Actions, Block, Heading, Hint, Icon, productSteps, route, STEPS, type Props, type Settings, type Step } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const LETTERS = /[hnr]/gi

export default function Schedule({ id, settings, store, model, preview }: Props) {
  const steps = STEPS.map((step) => ({
    step,
    name: (settings[`${step}_name`] as string) || step.toUpperCase(),
    text: settings[`${step}_text`] as string,
    product: settings[`${step}_product`] as CardProduct | null,
    link: settings[`${step}_link`] as string,
  }))
  const weeks = (settings.weeks as Settings[])
    .map((week) => ({ label: week.label as string, plan: (String(week.plan ?? '').match(LETTERS) ?? []).map((letter) => letter.toLowerCase() as Step) }))
    .filter((week) => week.plan.length)
  if (!weeks.length) return preview && <Hint>Escreva as etapas de cada semana, como H N H.</Hint>
  const product = model.page === 'product' || model.page === 'landing' ? model.product : null
  const mine = product ? productSteps(product, settings.key) : []
  if (product && !mine.length && settings.only_with_step) return preview && <Hint>Este produto não tem etapa do cronograma: dê a ele o selo Hidratação, Nutrição ou Reconstrução, ou a linha "Etapa: Nutrição" nas especificações.</Hint>
  const washes = Math.max(...weeks.map((week) => week.plan.length))
  const name = (step: Step) => steps.find((item) => item.step === step)!.name
  const mark = mine.length > 0 ? mine.map(name).join(' e ') : null

  return (
    <Block settings={settings} name="schedule" id={id}>
      <div className="wrap">
        <Heading settings={settings} />
        {mark && (
          <p className="schedule-mine">
            <Icon name="sparkle" />
            <span>
              Este produto é da etapa de <strong>{mark}</strong>: use nas lavagens marcadas.
            </span>
          </p>
        )}
        <div className="schedule-grid" data-layout={settings.layout || 'calendar'} data-mine={mine.join('') || undefined}>
          {settings.layout === 'weeks' ? (
            <ol className="schedule-weeks">
              {weeks.map((week, index) => (
                <li key={index}>
                  <p className="schedule-week">{week.label || `Semana ${index + 1}`}</p>
                  <ol>
                    {week.plan.map((step, wash) => (
                      <li key={wash} data-step={step} data-on={mine.includes(step) || undefined}>
                        <b aria-hidden="true">{step.toUpperCase()}</b>
                        <span>
                          <span className="sr-only">Lavagem {wash + 1}: </span>
                          {name(step)}
                        </span>
                      </li>
                    ))}
                  </ol>
                </li>
              ))}
            </ol>
          ) : (
            <table className="schedule-table">
              <caption className="sr-only">{settings.title ? String(settings.title).replaceAll('*', '') : 'Cronograma'}, lavagem a lavagem</caption>
              <thead>
                <tr>
                  <td />
                  {Array.from({ length: washes }, (_, wash) => (
                    <th key={wash} scope="col">
                      {settings.wash_label || 'Lavagem'} {wash + 1}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {weeks.map((week, index) => (
                  <tr key={index}>
                    <th scope="row">{week.label || `Semana ${index + 1}`}</th>
                    {Array.from({ length: washes }, (_, wash) => {
                      const step = week.plan[wash]
                      return step ? (
                        <td key={wash} data-step={step} data-on={mine.includes(step) || undefined}>
                          <b aria-hidden="true">{step.toUpperCase()}</b>
                          <span>{name(step)}</span>
                        </td>
                      ) : (
                        <td key={wash} />
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          <ul className="schedule-steps">
            {steps.map((item) => (
              <li key={item.step} data-step={item.step} data-on={mine.includes(item.step) || undefined}>
                <b className="step-letter" aria-hidden="true">
                  {item.step.toUpperCase()}
                </b>
                <div className="step-body">
                  <h3>{item.name}</h3>
                  {item.text && <p>{item.text}</p>}
                  {item.product ? (
                    <Link href={`/produto/${item.product.slug}`} className="step-product">
                      <span className="step-media">{item.product.images.data[0] && <Image src={item.product.images.data[0].url} alt="" fill sizes="72px" />}</span>
                      <span className="step-info">
                        <span className="step-name">{item.product.name}</span>
                        <Price prices={item.product.prices.data} />
                      </span>
                    </Link>
                  ) : (
                    item.link && (
                      <Link href={route(item.link, store)} className="more">
                        {settings.step_link_label || 'Ver produtos'}
                        <Icon name="arrow-right" />
                      </Link>
                    )
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <Actions settings={settings} store={store} />
      </div>
    </Block>
  )
}
