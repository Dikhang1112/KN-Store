import {
  DEFAULT_PLATFORM,
  PLATFORM_LABELS,
  PLATFORMS,
  type Platform,
  type Product,
} from '../data/products'
import { PlatformIcon } from './PlatformIcon'
import { Price } from './Price'

interface Props {
  product: Product
  /** Platform the visitor is filtering by; the card leads there if possible. */
  preferred?: Platform
  /** Load the photo right away (for cards visible on first paint). */
  eager?: boolean
}

export function ProductCard({ product, preferred = DEFAULT_PLATFORM, eager = false }: Props) {
  const { name, image, links } = product
  const available = PLATFORMS.filter((platform) => links[platform])
  const main = links[preferred] ? preferred : available[0]

  const photo = (
    <img
      src={image}
      alt={name}
      width={900}
      height={1200}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )

  return (
    <li className="card">
      {main ? (
        <a
          className="card-photo"
          href={links[main]}
          target="_blank"
          rel="sponsored noopener"
          aria-label={`Xem ${name} trên ${PLATFORM_LABELS[main]}`}
        >
          {photo}
        </a>
      ) : (
        <div className="card-photo">{photo}</div>
      )}
      <h2 className="card-name">{name}</h2>
      {product.price !== undefined && (
        <Price price={product.price} originalPrice={product.originalPrice} />
      )}
      {available.length > 0 && (
        <div className="card-links">
          {available.map((platform) => (
            <a
              key={platform}
              className={`shop-link shop-link-${platform}`}
              href={links[platform]}
              target="_blank"
              rel="sponsored noopener"
              aria-label={`Mua ${name} trên ${PLATFORM_LABELS[platform]}`}
            >
              <PlatformIcon platform={platform} />
              {PLATFORM_LABELS[platform]}
            </a>
          ))}
        </div>
      )}
    </li>
  )
}
