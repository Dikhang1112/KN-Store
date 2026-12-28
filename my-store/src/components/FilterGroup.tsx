interface Props<T extends string> {
  /** Read out by screen readers, e.g. "Lọc theo sàn". */
  label: string
  options: { value: T; label: string }[]
  selected: T
  onSelect: (value: T) => void
}

export function FilterGroup<T extends string>({
  label,
  options,
  selected,
  onSelect,
}: Props<T>) {
  return (
    <div className="filter-group" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === selected}
          onClick={() => onSelect(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
