import { Link } from 'react-router-dom'
import { EventCard } from '../components/EventCard'
import { useAppState } from '../hooks/useAppState'

export function Favorites() {
  const { favoriteEvents } = useAppState()

  return (
    <section className="page-section">
      <div className="page-title-row">
        <div>
          <span className="eyebrow">Личная подборка</span>
          <h1>Избранные события</h1>
        </div>
        <p>{favoriteEvents.length} сохранено</p>
      </div>

      {favoriteEvents.length > 0 ? (
        <div className="cards-grid">
          {favoriteEvents.map((event) => (
            <EventCard event={event} key={event.id} compact />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>Пока ничего нет</h2>
          <p>Добавьте события в избранное на странице афиши.</p>
          <Link to="/events" className="primary-button">
            Перейти к афише
          </Link>
        </div>
      )}
    </section>
  )
}
