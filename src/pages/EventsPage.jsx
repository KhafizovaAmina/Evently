import { useMemo, useState } from 'react'
import { EventCard } from '../components/EventCard'
import { SearchFilters } from '../components/SearchFilters'
import { events } from '../data/events'

export function EventsPage() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('Все')
  const [sortBy, setSortBy] = useState('rating')

  const filteredEvents = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return events
      .filter((event) =>
        activeCategory === 'Все' ? true : event.category === activeCategory,
      )
      .filter((event) => {
        const searchableText = [
          event.title,
          event.place,
          event.description,
          event.category,
          ...event.tags,
        ]
          .join(' ')
          .toLowerCase()

        return searchableText.includes(normalizedQuery)
      })
      .sort((first, second) => {
        if (sortBy === 'price-asc') {
          return first.price - second.price
        }

        if (sortBy === 'price-desc') {
          return second.price - first.price
        }

        if (sortBy === 'seats') {
          return second.seats - first.seats
        }

        return second.rating - first.rating
      })
  }, [activeCategory, query, sortBy])

  return (
    <section className="page-section">
      <div className="page-title-row">
        <div>
          <span className="eyebrow">Каталог событий</span>
          <h1>Афиша города</h1>
        </div>
        <p>
          Найдено: <strong>{filteredEvents.length}</strong>
        </p>
      </div>

      <SearchFilters
        query={query}
        setQuery={setQuery}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      {filteredEvents.length > 0 ? (
        <div className="cards-grid">
          {filteredEvents.map((event) => (
            <EventCard event={event} key={event.id} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>Ничего не найдено</h2>
          <p>Попробуйте изменить запрос или выбрать другую категорию.</p>
        </div>
      )}
    </section>
  )
}
