import { CalendarDays, Heart, LogIn, LogOut, Ticket, UserRound } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useAppState } from '../hooks/useAppState'
import { useAuth } from '../hooks/useAuth'

export function Layout({ children }) {
  const { user, logout } = useAuth()
  const { favorites, tickets, notice, clearNotice } = useAppState()

  const ticketCount = tickets.reduce((sum, ticket) => sum + ticket.quantity, 0)

  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink to="/" className="brand" aria-label="Evently на главную">
          <span className="brand-mark">E</span>
          <span>
            <strong>Evently</strong>
            <small>городская афиша</small>
          </span>
        </NavLink>

        <nav className="nav-links" aria-label="Основная навигация">
          <NavLink to="/events">
            <CalendarDays size={18} />
            Афиша
          </NavLink>
          <NavLink to="/favorites">
            <Heart size={18} />
            Избранное
            {favorites.length > 0 && <span className="nav-badge">{favorites.length}</span>}
          </NavLink>
          <NavLink to="/tickets">
            <Ticket size={18} />
            Билеты
            {ticketCount > 0 && <span className="nav-badge">{ticketCount}</span>}
          </NavLink>
        </nav>

        <div className="auth-actions">
          {user ? (
            <>
              <NavLink to="/profile" className="user-pill">
                <UserRound size={17} />
                {user.name}
              </NavLink>
              <button type="button" className="icon-button" onClick={logout} aria-label="Выйти">
                <LogOut size={19} />
              </button>
            </>
          ) : (
            <NavLink to="/login" className="primary-link">
              <LogIn size={18} />
              Войти
            </NavLink>
          )}
        </div>
      </header>

      {notice && (
        <div className="notice" role="status">
          <span>{notice}</span>
          <button type="button" onClick={clearNotice}>
            Понятно
          </button>
        </div>
      )}

      <main>{children}</main>
    </div>
  )
}
