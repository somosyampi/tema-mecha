import type { ImageValue } from '@useyampi/storefront-core/model'
import { Block, Heading, Icon, specLine, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'

const sentences = (text: string) =>
  text
    .split(/(?<=[.!?])\s+|;\s*|\s+\d+[.)]\s+/)
    .map((part) => part.replace(/^\d+[.)]\s*/, '').trim())
    .filter(Boolean)

export default function HowTo({ settings, model }: Props) {
  const product = model.page === 'product' || model.page === 'landing' ? model.product : null
  const own = product ? specLine(product, settings.key) : null
  const steps = own ? sentences(own).map((text) => ({ title: '', text })) : (settings.steps as Settings[]).filter((step) => step.title || step.text).map((step) => ({ title: step.title as string, text: step.text as string }))
  if (!steps.length) return null
  const image = settings.image as ImageValue | null

  return (
    <Block settings={settings} name="how-to">
      <div className="how-grid wrap" data-layout={settings.layout || 'row'} data-media={image ? '' : undefined}>
        <Heading settings={settings} />
        {image && (
          <div className="how-media">
            <Image src={image.url} alt={image.alt} fill sizes="(min-width: 900px) 40vw, 100vw" />
          </div>
        )}
        <ol className="how-steps">
          {steps.map((step, index) => (
            <li key={index}>
              <span className="how-number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                {step.title && <h3>{step.title}</h3>}
                {step.text && <p>{step.text}</p>}
              </div>
            </li>
          ))}
        </ol>
        {settings.tip && (
          <p className="how-tip">
            <Icon name="sparkle" />
            <span>{settings.tip}</span>
          </p>
        )}
      </div>
    </Block>
  )
}
