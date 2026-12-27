import { useState } from 'react'
import { ProductCard } from './components/ProductCard'
import { PLATFORM_LABELS, PLATFORMS, products, type Platform } from './data/products'

type Filter = Platform | 'all'

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Tất cả' },
  ...PLATFORMS.map((value) => ({ value, label: PLATFORM_LABELS[value] })),
]

function App() {
  const [filter, setFilter] = useState<Filter>('all')
  const visible = filter === 'all' ? products : products.filter((p) => p.links[filter])

  return (
    <>
      <header className="site-header">
        <h1>
          <img src="/logo.svg" alt="" width={48} height={48} />
          <span>Khang Như Store</span>
        </h1>
        <p>Bấm vào món đồ để xem trên sàn.</p>
      </header>

      <div className="filters" role="group" aria-label="Lọc theo sàn">
        {FILTERS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
          >
            {label}
          </button>
        ))}
      </div>

      <main>
        {visible.length > 0 ? (
          <ul className="grid">
            {visible.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                preferred={filter === 'all' ? undefined : filter}
                eager={index < 4}
              />
            ))}
          </ul>
        ) : (
          <p className="empty">Chưa có món nào ở đây. Chọn “Tất cả” để xem các món khác.</p>
        )}
      </main>

      <footer className="site-footer">
        <p>
          Trang có dùng link tiếp thị liên kết. Khi bạn mua qua link, Khang Như Store có thể nhận hoa hồng,
          giá bạn trả không đổi. Giá trên trang chỉ để tham khảo, giá đúng là giá trên sàn.
        </p>
      </footer>
    </>
  )
}

export default App
