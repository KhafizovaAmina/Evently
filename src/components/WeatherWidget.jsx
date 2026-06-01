import { CloudSun, Wind } from 'lucide-react'
import { useWeather } from '../hooks/useWeather'

export function WeatherWidget() {
  const weather = useWeather()

  return (
    <aside className="weather-widget">
      <div>
        <CloudSun size={24} />
        <span>Погода для прогулок</span>
      </div>

      {weather.status === 'loading' && <strong>Загрузка...</strong>}
      {weather.status !== 'loading' && (
        <>
          <strong>{weather.temperature !== null ? `${weather.temperature}°C` : 'Нет данных'}</strong>
          <p>{weather.label}</p>
          {weather.wind !== null && (
            <small>
              <Wind size={14} />
              ветер {weather.wind} км/ч
            </small>
          )}
        </>
      )}
    </aside>
  )
}
