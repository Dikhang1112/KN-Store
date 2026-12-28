import { useRef, useState, type MouseEvent, type PointerEvent, type ReactNode } from 'react'

/** Movement in px before a press counts as a swipe instead of a click. */
const SWIPE_START = 8
/** Share of the photo width to swipe before it changes photo. */
const SWIPE_COMMIT = 0.2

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
  // Arrows wrap around; swiping stops at the first and last photo.
  const move = (step: number) => setIndex((current) => (current + step + count) % count)

  /** Current swipe distance in px, or null when not swiping. */
  const [offset, setOffset] = useState<number | null>(null)
  const startX = useRef<number | null>(null)
  const swiped = useRef(false)

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    swiped.current = false
    const onArrow = (event.target as Element).closest('button')
    if (count < 2 || !event.isPrimary || event.button !== 0 || onArrow) return
    startX.current = event.clientX
  }

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (startX.current === null || !event.isPrimary) return
    const distance = event.clientX - startX.current
    if (!swiped.current) {
      if (Math.abs(distance) < SWIPE_START) return
      swiped.current = true
      event.currentTarget.setPointerCapture(event.pointerId)
    }
    const pastEnd = distance > 0 ? index === 0 : index === count - 1
    setOffset(pastEnd ? distance * 0.25 : distance)
  }

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (startX.current === null || !event.isPrimary) return
    const distance = event.clientX - startX.current
    if (swiped.current && Math.abs(distance) > event.currentTarget.clientWidth * SWIPE_COMMIT) {
      setIndex(Math.min(Math.max(index - Math.sign(distance), 0), count - 1))
    }
    cancelSwipe()
  }

  const cancelSwipe = () => {
    startX.current = null
    setOffset(null)
  }

  // Letting go after a swipe must not open the shop. Keyboard clicks have detail 0.
  const onClickCapture = (event: MouseEvent) => {
    if (!swiped.current || event.detail === 0) return
    swiped.current = false
    event.preventDefault()
    event.stopPropagation()
  }

  return (
    <div
      className="card-media"
      data-swipeable={count > 1 || undefined}
      data-swiping={offset !== null || undefined}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={cancelSwipe}
      onClickCapture={onClickCapture}
      onDragStart={(event) => event.preventDefault()}
    >
      {wrap(
        <span
          className="photo-track"
          style={{ transform: `translateX(calc(${index * -100}% + ${offset ?? 0}px))` }}
        >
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
