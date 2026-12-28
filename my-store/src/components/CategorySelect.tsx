import { CATEGORIES, CATEGORY_LABELS, type Category } from '../data/products'

interface Props {
  selected: Category | 'all'
  onSelect: (value: Category | 'all') => void
}

export function CategorySelect({ selected, onSelect }: Props) {
  return (
    <span className="category-select">
      <select
        aria-label="Lọc theo danh mục"
        value={selected}
        onChange={(event) => onSelect(event.target.value as Category | 'all')}
      >
        <option value="all">Mọi loại</option>
        {CATEGORIES.map((category) => (
          <option key={category} value={category}>
            {CATEGORY_LABELS[category]}
          </option>
        ))}
      </select>
      <svg viewBox="0 0 24 24" width={14} height={14} aria-hidden="true">
        <path
          d="M5 9l7 7 7-7"
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}
