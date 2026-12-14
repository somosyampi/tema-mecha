import { Rating } from '@useyampi/store-components/rating'
import type { ImageValue, ReviewValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { HAIR_NAMES } from '../../src/hair'
import { Block, HAIR, Heading, Icon, type Hair, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

type Quote = { rating: number; message: string; name: string; hair: Hair | null; detail: string | null; image: ImageValue | null; product: { name: string; slug: string } | null }

const EXAMPLES: Quote[] = (['cacheado', 'liso', 'crespo'] as Hair[]).map((hair) => ({
  rating: 5,
  message: 'O depoimento de quem comprou aparece aqui, com o tipo de cabelo de quem escreveu.',
  name: 'Nome da cliente',
  hair,
  detail: null,
  image: null,
  product: null,
}))

export default function Testimonials({ settings, preview }: Props) {
  const written = (settings.items as Settings[])
    .filter((item) => item.quote)
    .map((item): Quote => ({ rating: Number(item.rating) || 0, message: item.quote, name: item.name || '', hair: HAIR.includes(item.hair) ? item.hair : null, detail: item.detail, image: item.image, product: null }))
  const reviews = (settings.reviews as ReviewValue[]).map((review): Quote => ({ rating: review.rating, message: review.message, name: review.name, hair: null, detail: null, image: null, product: review.product }))
  const quotes = [...reviews, ...written]
  const shown = quotes.length || !preview ? quotes : EXAMPLES
  if (!shown.length) return null
  const rail = settings.layout === 'rail'

  return (
    <Block settings={settings} name="testimonials">
      <div className="wrap">
        <Heading settings={settings} />
        <div className="rail-frame">
          <ul
            className={rail ? 'quotes rail' : 'quotes'}
            data-layout={settings.layout || 'wall'}
            style={{ '--cols': Math.min(Number(settings.columns) || 3, shown.length) } as CSSProperties}
            tabIndex={rail ? 0 : undefined}
            aria-label={rail ? 'Depoimentos' : undefined}
          >
            {shown.map((quote, index) => (
              <li key={index} className="quote">
                {quote.image && (
                  <span className="quote-photo">
                    <Image src={quote.image.url} alt={quote.image.alt || ''} fill sizes="(min-width: 800px) 30vw, 86vw" />
                  </span>
                )}
                {settings.stars !== false && quote.rating > 0 && <Rating value={quote.rating} />}
                <blockquote>{quote.message}</blockquote>
                <footer className="quote-by">
                  <strong>{quote.name}</strong>
                  {quote.hair && (
                    <span className="quote-hair">
                      <Icon name={quote.hair} />
                      {HAIR_NAMES[quote.hair]}
                    </span>
                  )}
                  {quote.detail && <span>{quote.detail}</span>}
                  {quote.product && <Link href={`/produto/${quote.product.slug}`}>{quote.product.name}</Link>}
                </footer>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Block>
  )
}
