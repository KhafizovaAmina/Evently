import { useMemo, useState } from 'react'
import { events } from '../data/events'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { useAuth } from '../hooks/useAuth'
import { AppStateContext } from './app-state-context'

export function AppStateProvider({ children }) {
  const { user } = useAuth()
  const [favorites, setFavorites] = useLocalStorage('evently-favorites', [])
  const [tickets, setTickets] = useLocalStorage('evently-tickets', [])
  const [notice, setNotice] = useState('')

  const favoriteEvents = useMemo(
    () => events.filter((event) => favorites.includes(event.id)),
    [favorites],
  )

  const bookedEvents = useMemo(
    () =>
      tickets
        .map((ticket) => {
          const event = events.find((item) => item.id === ticket.eventId)
          return event ? { ...event, quantity: ticket.quantity } : null
        })
        .filter(Boolean),
    [tickets],
  )

  const totalPrice = useMemo(
    () =>
      bookedEvents.reduce(
        (sum, event) => sum + event.price * event.quantity,
        0,
      ),
    [bookedEvents],
  )

  function requireLogin(actionName) {
    if (user) {
      return true
    }

    setNotice(`${actionName} доступно после входа в аккаунт`)
    return false
  }

  function toggleFavorite(eventId) {
    if (!requireLogin('Избранное')) {
      return
    }

    setFavorites((current) =>
      current.includes(eventId)
        ? current.filter((id) => id !== eventId)
        : [...current, eventId],
    )
  }

  function addTicket(eventId) {
    if (!requireLogin('Бронирование')) {
      return
    }

    setTickets((current) => {
      const exists = current.find((ticket) => ticket.eventId === eventId)

      if (exists) {
        return current.map((ticket) =>
          ticket.eventId === eventId
            ? { ...ticket, quantity: ticket.quantity + 1 }
            : ticket,
        )
      }

      return [...current, { eventId, quantity: 1 }]
    })
  }

  function removeTicket(eventId) {
    setTickets((current) =>
      current.filter((ticket) => ticket.eventId !== eventId),
    )
  }

  function updateTicket(eventId, quantity) {
    const nextQuantity = Number(quantity)

    if (nextQuantity <= 0) {
      removeTicket(eventId)
      return
    }

    setTickets((current) =>
      current.map((ticket) =>
        ticket.eventId === eventId
          ? { ...ticket, quantity: nextQuantity }
          : ticket,
      ),
    )
  }

  function clearNotice() {
    setNotice('')
  }

  return (
    <AppStateContext.Provider
      value={{
        favorites,
        favoriteEvents,
        tickets,
        bookedEvents,
        totalPrice,
        notice,
        clearNotice,
        toggleFavorite,
        addTicket,
        removeTicket,
        updateTicket,
      }}
    >
      {children}
    </AppStateContext.Provider>
  )
}
