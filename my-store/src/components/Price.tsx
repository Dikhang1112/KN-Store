interface Props {
  price: number
  originalPrice?: number
}

const formatVnd = (value: number) => `${value.toLocaleString('vi-VN')}₫`

export function Price({ price, originalPrice }: Props) {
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
    </p>
  )
}
