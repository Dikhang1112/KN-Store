interface Props {
  price: number
  originalPrice?: number
  note?: string
}

const formatVnd = (value: number) => `${value.toLocaleString('vi-VN')}₫`

export function Price({ price, originalPrice, note }: Props) {
  const discounted = originalPrice !== undefined && originalPrice > price

  return (
    <p className="price">
      <span className="price-now">{formatVnd(price)}</span>
      {discounted && (
        <span className="price-was">
          <s>
            <span className="visually-hidden">Giá gốc </span>
            {formatVnd(originalPrice)}
          </s>
          <span className="price-off">-{Math.round((1 - price / originalPrice) * 100)}%</span>
        </span>
      )}
      {note && <span className="price-note">{note}</span>}
    </p>
  )
}
