import { Heart, LogOut, Ticket } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAppState } from '../hooks/useAppState'
import { useAuth } from '../hooks/useAuth'

export function Profile() {
  const { user, logout } = useAuth()
  const { favorites, tickets, totalPrice } = useAppState()
  const ticketCount = tickets.reduce((sum, ticket) => sum + ticket.quantity, 0)

  return (
    <section className="page-section">
      <div className="profile-hero">
        <div>
          <span className="eyebrow">Личный кабинет</span>
          <h1>{user.name}</h1>
          <p>{user.email}</p>
        </div>
        <button type="button" className="secondary-button" onClick={logout}>
          <LogOut size={18} />
          Выйти
        </button>
      </div>

      <div className="profile-grid">
        <Link to="/favorites">
          <Heart size={28} />
          <strong>{favorites.length}</strong>
          <span>событий в избранном</span>
        </Link>
        <Link to="/tickets">
          <Ticket size={28} />
          <strong>{ticketCount}</strong>
          <span>забронированных билетов</span>
        </Link>
        <div>
          <strong>{totalPrice} ₽</strong>
          <span>общая сумма брони</span>
        </div>
      </div>
    </section>
  )
}
