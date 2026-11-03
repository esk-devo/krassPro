import { useSearchParams } from 'react-router-dom'
import { getUsedCategories } from '../../data/projects.js'

export default function CategoryFilter({ onFilter }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const categories = getUsedCategories()
  const requested = searchParams.get('category')
  const valid = categories.some((c) => c.id === requested)
  const active = valid ? requested : null

  const setCategory = (id) => {
    if (id) {
      setSearchParams({ category: id })
    } else {
      setSearchParams({})
    }
  }

  const btnBase =
    'px-4 py-2 rounded-full text-sm font-medium tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap'

  return (
    <nav aria-label="Filter projects by category" className="flex flex-wrap gap-2 justify-center">
      <button
        type="button"
        aria-pressed={active === null}
        onClick={() => {
          setCategory(null)
          onFilter?.()
        }}
        className={`${btnBase} ${active === null ? 'bg-primary text-white' : 'bg-white text-text-dark border border-gray-200 hover:border-primary hover:text-primary'}`}
      >
        All
      </button>
      {categories.map((c) => (
        <button
          key={c.id}
          type="button"
          aria-pressed={active === c.id}
          onClick={() => {
            setCategory(c.id)
            onFilter?.()
          }}
          className={`${btnBase} ${active === c.id ? 'bg-primary text-white' : 'bg-white text-text-dark border border-gray-200 hover:border-primary hover:text-primary'}`}
        >
          {c.label}
        </button>
      ))}
    </nav>
  )
}