import { LogIn } from 'lucide-react'
import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export function Login() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')

  if (user) {
    return <Navigate to="/profile" replace />
  }

  function handleSubmit(event) {
    event.preventDefault()
    const result = login(new FormData(event.currentTarget))

    if (!result.ok) {
      setError(result.message)
      return
    }

    navigate('/profile')
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <span className="eyebrow">Авторизация</span>
        <h1>Вход в Evently</h1>
        <p>
          После входа становятся доступны избранное, бронирование и личная
          подборка событий.
        </p>

        <form onSubmit={handleSubmit} className="auth-form">
          <label>
            Имя
            <input name="name" type="text" placeholder="Амина" />
          </label>
          <label>
            Email
            <input name="email" type="email" placeholder="amina@example.com" />
          </label>
          {error && <span className="form-error">{error}</span>}
          <button type="submit" className="primary-button large">
            <LogIn size={18} />
            Войти
          </button>
        </form>
      </div>
    </section>
  )
}
