import { useState, type ReactNode } from 'react'

interface Props {
  images: string[]
  name: string
  eager: boolean
  /** Wraps the photos, e.g. in the product link. The arrows stay outside it. */
  wrap: (photos: ReactNode) => ReactNode
}

export function PhotoCarousel({ images, name, eager, wrap }: Props) {
  const [index, setIndex] = useState(0)
  const count = images.length
  const move = (step: number) => setIndex((current) => (current + step + count) % count)

  return (
    <div className="card-media">
      {wrap(
        <span className="photo-track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {images.map((src, i) => (
            <span key={src} className="photo-slide" aria-hidden={i !== index}>
              <img
                src={src}
                alt={count > 1 ? `${name}, ảnh ${i + 1}` : name}
                width={900}
                height={1200}
                loading={eager && i === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />
            </span>
          ))}
        </span>,
      )}
      {count > 1 && (
        <>
          <button
            type="button"
            className="photo-arrow photo-arrow-prev"
            aria-label={`Ảnh trước của ${name}`}
            onClick={() => move(-1)}
          >
            <Chevron d="M15 5l-7 7 7 7" />
          </button>
          <button
            type="button"
            className="photo-arrow photo-arrow-next"
            aria-label={`Ảnh tiếp theo của ${name}`}
            onClick={() => move(1)}
          >
            <Chevron d="M9 5l7 7-7 7" />
          </button>
          <span className="visually-hidden" aria-live="polite">
            Ảnh {index + 1} trên {count}
          </span>
        </>
      )}
    </div>
  )
}

function Chevron({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden="true">
      <path
        d={d}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
