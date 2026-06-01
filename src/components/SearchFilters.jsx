import { Search, SlidersHorizontal } from 'lucide-react'
import { categories } from '../data/events'

export function SearchFilters({
  query,
  setQuery,
  activeCategory,
  setActiveCategory,
  sortBy,
  setSortBy,
}) {
  return (
    <section className="filters-panel" aria-label="Поиск и фильтрация">
      <label className="search-field">
        <Search size={19} />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Найти мероприятие, место или тег"
        />
      </label>

      <div className="category-tabs" role="list">
        {categories.map((category) => (
          <button
            type="button"
            key={category}
            className={activeCategory === category ? 'active' : ''}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <label className="select-field">
        <SlidersHorizontal size={18} />
        <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
          <option value="rating">Сначала популярные</option>
          <option value="price-asc">Сначала дешевле</option>
          <option value="price-desc">Сначала дороже</option>
          <option value="seats">Больше свободных мест</option>
        </select>
      </label>
    </section>
  )
}
