import { useState } from 'react'
import { CategorySelect } from './components/CategorySelect'
import { FilterGroup } from './components/FilterGroup'
import { ProductCard } from './components/ProductCard'
import {
  PLATFORM_LABELS,
  PLATFORMS,
  products,
  type Platform,
} from './data/products'
import { readFilters, writeFilters, type Filters } from './filterUrl'

const PLATFORM_OPTIONS: { value: Platform | 'all'; label: string }[] = [
  { value: 'all', label: 'Tất cả' },
  ...PLATFORMS.map((value) => ({ value, label: PLATFORM_LABELS[value] })),
]

function App() {
  const [filters, setFilters] = useState(readFilters)
  const { platform, category } = filters
  const visible = products.filter(
    (product) =>
      (category === 'all' || product.category === category) &&
      (platform === 'all' || product.links[platform]),
  )

  const applyFilters = (next: Filters) => {
    setFilters(next)
    writeFilters(next)
  }

  return (
    <>
      <header className="site-header">
        <h1>
          <img src="/logo.svg" alt="" width={48} height={48} />
          <span>K&amp;N Store</span>
        </h1>
        <p>Bấm vào món đồ để xem trên sàn.</p>
      </header>

      <div className="filters">
        <FilterGroup
          label="Lọc theo sàn"
          options={PLATFORM_OPTIONS}
          selected={platform}
          onSelect={(value) => applyFilters({ ...filters, platform: value })}
        />
        <CategorySelect
          selected={category}
          onSelect={(value) => applyFilters({ ...filters, category: value })}
        />
      </div>

      <main>
        {visible.length > 0 ? (
          <ul className="grid">
            {visible.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                preferred={platform === 'all' ? undefined : platform}
                eager={index < 4}
              />
            ))}
          </ul>
        ) : (
          <div className="empty">
            <p>Chưa có món nào khớp với lựa chọn này.</p>
            <button type="button" onClick={() => applyFilters({ platform: 'all', category: 'all' })}>
              Xem tất cả
            </button>
          </div>
        )}
      </main>

      <footer className="site-footer">
        <p>
          Trang có dùng link tiếp thị liên kết. Khi bạn mua qua link, K&amp;N Store có thể nhận hoa hồng,
          giá bạn trả không đổi. Giá có thể thay đổi tùy
          thời điểm trên sàn thương mại lúc bạn ấn vào.
        </p>
      </footer>
    </>
  )
}

export default App
