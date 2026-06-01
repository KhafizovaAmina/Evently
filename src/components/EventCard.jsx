import { Calendar, Heart, MapPin, Star, Ticket } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAppState } from '../hooks/useAppState'

export function EventCard({ event, compact = false }) {
  const { favorites, toggleFavorite, addTicket } = useAppState()
  const isFavorite = favorites.includes(event.id)

  return (
    <article className={`event-card ${compact ? 'event-card-compact' : ''}`}>
      <Link to={`/events/${event.id}`} className="event-image-link">
        <img src={event.image} alt={event.title} loading="lazy" />
        <span className="category-label">{event.category}</span>
      </Link>

      <div className="event-content">
        <div className="event-title-row">
          <h3>
            <Link to={`/events/${event.id}`}>{event.title}</Link>
          </h3>
          <button
            type="button"
            className={`round-action ${isFavorite ? 'active' : ''}`}
            onClick={() => toggleFavorite(event.id)}
            aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
          >
            <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
          </button>
        </div>

        <p>{event.description}</p>

        <div className="event-meta">
          <span>
            <Calendar size={16} />
            {event.date}, {event.time}
          </span>
          <span>
            <MapPin size={16} />
            {event.place}
          </span>
          <span>
            <Star size={16} />
            {event.rating}
          </span>
        </div>

        <div className="event-footer">
          <strong>{event.price > 0 ? `${event.price} ₽` : 'Бесплатно'}</strong>
          <button type="button" className="primary-button" onClick={() => addTicket(event.id)}>
            <Ticket size={17} />
            Забронировать
          </button>
        </div>
      </div>
    </article>
  )
}
