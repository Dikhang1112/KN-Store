import { useState } from 'react'
import { CategorySelect } from './components/CategorySelect'
import { FilterGroup } from './components/FilterGroup'
import { ProductCard } from './components/ProductCard'
import {
  PLATFORM_LABELS,
  PLATFORMS,
  products,
  type Category,
  type Platform,
} from './data/products'

const PLATFORM_OPTIONS: { value: Platform | 'all'; label: string }[] = [
  { value: 'all', label: 'Tất cả' },
  ...PLATFORMS.map((value) => ({ value, label: PLATFORM_LABELS[value] })),
]

function App() {
  const [category, setCategory] = useState<Category | 'all'>('all')
  const [platform, setPlatform] = useState<Platform | 'all'>('all')
  const visible = products.filter(
    (product) =>
      (category === 'all' || product.category === category) &&
      (platform === 'all' || product.links[platform]),
  )

  const showAll = () => {
    setCategory('all')
    setPlatform('all')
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
          onSelect={setPlatform}
        />
        <CategorySelect selected={category} onSelect={setCategory} />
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
            <button type="button" onClick={showAll}>
              Xem tất cả
            </button>
          </div>
        )}
      </main>

      <footer className="site-footer">
        <p>
          Trang có dùng link tiếp thị liên kết. Khi bạn mua qua link, K&amp;N Store có thể nhận hoa hồng,
          giá bạn trả không đổi. Giá trên trang chỉ để tham khảo, giá đúng là giá trên sàn.
        </p>
      </footer>
    </>
  )
}

export default App
