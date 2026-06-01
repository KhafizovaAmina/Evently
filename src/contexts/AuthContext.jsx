import { AuthContext } from './auth-context'
import { useLocalStorage } from '../hooks/useLocalStorage'

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage('evently-user', null)

  function login(formData) {
    const name = formData.get('name').trim()
    const email = formData.get('email').trim()

    if (!name || !email) {
      return { ok: false, message: 'Заполните имя и email' }
    }

    setUser({
      name,
      email,
      joinedAt: new Date().toISOString(),
    })

    return { ok: true }
  }

  function logout() {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
