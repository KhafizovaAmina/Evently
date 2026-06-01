import { ArrowRight, Sparkles, TicketCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { EventCard } from '../components/EventCard'
import { WeatherWidget } from '../components/WeatherWidget'
import { events, featuredEventIds } from '../data/events'

export function Home() {
  const featuredEvents = events.filter((event) => featuredEventIds.includes(event.id))
  const categoriesCount = new Set(events.map((event) => event.category)).size

  return (
    <>
      <section className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow">
            <Sparkles size={16} />
            Афиша недели
          </span>
          <h1>Evently</h1>
          <p>
            Городская афиша с концертами, спектаклями, прогулками и камерными
            встречами. Сохраняйте понравившееся и бронируйте места заранее.
          </p>
          <div className="hero-actions">
            <Link to="/events" className="primary-button large">
              Смотреть афишу
              <ArrowRight size={18} />
            </Link>
            <Link to="/login" className="secondary-button">
              Войти в аккаунт
            </Link>
          </div>
        </div>

        <div className="hero-preview" aria-label="Превью популярного события">
          <img src={featuredEvents[0].image} alt={featuredEvents[0].title} />
          <div className="preview-card">
            <span>Сегодня в подборке</span>
            <strong>{featuredEvents[0].title}</strong>
            <small>{featuredEvents[0].place}</small>
          </div>
        </div>
      </section>

      <section className="stats-row" aria-label="Статистика приложения">
        <div>
          <strong>{events.length}</strong>
          <span>мероприятий</span>
        </div>
        <div>
          <strong>{categoriesCount}</strong>
          <span>категорий</span>
        </div>
        <div>
          <strong>
            <TicketCheck size={24} />
            Личный выбор
          </strong>
          <span>избранное и билеты рядом</span>
        </div>
        <WeatherWidget />
      </section>

      <section className="section-heading">
        <div>
          <span className="eyebrow">Рекомендации</span>
          <h2>Лучшие события для быстрого старта</h2>
        </div>
        <Link to="/events" className="text-link">
          Вся афиша
          <ArrowRight size={17} />
        </Link>
      </section>

      <div className="cards-grid">
        {featuredEvents.map((event) => (
          <EventCard event={event} key={event.id} />
        ))}
      </div>
    </>
  )
}
