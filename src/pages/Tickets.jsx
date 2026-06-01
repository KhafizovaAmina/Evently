import { Minus, Plus, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAppState } from '../hooks/useAppState'

export function Tickets() {
  const { bookedEvents, totalPrice, removeTicket, updateTicket } = useAppState()

  return (
    <section className="page-section">
      <div className="page-title-row">
        <div>
          <span className="eyebrow">Бронирование</span>
          <h1>Мои билеты</h1>
        </div>
        <p>
          Итого: <strong>{totalPrice} ₽</strong>
        </p>
      </div>

      {bookedEvents.length > 0 ? (
        <div className="tickets-layout">
          <div className="ticket-list">
            {bookedEvents.map((event) => (
              <article className="ticket-row" key={event.id}>
                <img src={event.image} alt={event.title} />
                <div>
                  <strong>{event.title}</strong>
                  <span>
                    {event.date}, {event.time} · {event.place}
                  </span>
                </div>
                <div className="quantity-control">
                  <button
                    type="button"
                    onClick={() => updateTicket(event.id, event.quantity - 1)}
                    aria-label="Уменьшить количество"
                  >
                    <Minus size={16} />
                  </button>
                  <input
                    type="number"
                    min="1"
                    value={event.quantity}
                    onChange={(changeEvent) =>
                      updateTicket(event.id, changeEvent.target.value)
                    }
                  />
                  <button
                    type="button"
                    onClick={() => updateTicket(event.id, event.quantity + 1)}
                    aria-label="Увеличить количество"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <strong>{event.price * event.quantity} ₽</strong>
                <button
                  type="button"
                  className="round-action"
                  onClick={() => removeTicket(event.id)}
                  aria-label="Удалить билет"
                >
                  <Trash2 size={18} />
                </button>
              </article>
            ))}
          </div>

          <aside className="summary-panel">
            <span>Сводка заказа</span>
            <strong>{totalPrice} ₽</strong>
            <p>
              Проверьте количество мест и подтвердите бронирование, когда
              будете готовы.
            </p>
            <button type="button" className="primary-button large">
              Подтвердить бронирование
            </button>
          </aside>
        </div>
      ) : (
        <div className="empty-state">
          <h2>Билетов пока нет</h2>
          <p>Выберите событие и нажмите кнопку бронирования.</p>
          <Link to="/events" className="primary-button">
            Выбрать событие
          </Link>
        </div>
      )}
    </section>
  )
}
