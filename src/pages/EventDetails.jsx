import { ArrowLeft, Calendar, Heart, MapPin, Star, Ticket } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { useAppState } from '../hooks/useAppState'
import { events } from '../data/events'

export function EventDetails() {
  const { eventId } = useParams()
  const { favorites, toggleFavorite, addTicket } = useAppState()
  const event = events.find((item) => item.id === eventId)

  if (!event) {
    return (
      <section className="empty-state">
        <h1>Событие не найдено</h1>
        <Link to="/events" className="primary-button">
          Вернуться в афишу
        </Link>
      </section>
    )
  }

  const isFavorite = favorites.includes(event.id)

  return (
    <section className="details-page">
      <Link to="/events" className="back-link">
        <ArrowLeft size={17} />
        Назад к афише
      </Link>

      <div className="details-layout">
        <div className="details-media">
          <img src={event.image} alt={event.title} />
          <span>{event.category}</span>
        </div>

        <div className="details-content">
          <div>
            <span className="eyebrow">Подробности</span>
            <h1>{event.title}</h1>
            <p>{event.description}</p>
          </div>

          <div className="details-facts">
            <span>
              <Calendar size={18} />
              {event.date}, {event.time}
            </span>
            <span>
              <MapPin size={18} />
              {event.address}
            </span>
            <span>
              <Star size={18} />
              рейтинг {event.rating}
            </span>
          </div>

          <div className="tag-list">
            {event.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          <div className="booking-panel">
            <div>
              <span>Стоимость</span>
              <strong>{event.price > 0 ? `${event.price} ₽` : 'Бесплатно'}</strong>
              <small>Осталось мест: {event.seats}</small>
            </div>
            <button type="button" className="secondary-button" onClick={() => toggleFavorite(event.id)}>
              <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
              {isFavorite ? 'В избранном' : 'В избранное'}
            </button>
            <button type="button" className="primary-button" onClick={() => addTicket(event.id)}>
              <Ticket size={18} />
              Забронировать
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
