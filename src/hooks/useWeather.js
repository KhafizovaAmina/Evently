import { useEffect, useState } from 'react'

const WEATHER_CODES = {
  0: 'ясно',
  1: 'почти ясно',
  2: 'облачно',
  3: 'пасмурно',
  45: 'туман',
  48: 'туман',
  51: 'морось',
  61: 'дождь',
  63: 'дождь',
  80: 'ливень',
  95: 'гроза',
}

export function useWeather() {
  const [weather, setWeather] = useState({
    status: 'loading',
    temperature: null,
    wind: null,
    label: '',
  })

  useEffect(() => {
    const controller = new AbortController()

    async function loadWeather() {
      try {
        const response = await fetch(
          'https://api.open-meteo.com/v1/forecast?latitude=55.75&longitude=37.62&current=temperature_2m,weather_code,wind_speed_10m&timezone=Europe%2FMoscow',
          { signal: controller.signal },
        )
        const data = await response.json()

        setWeather({
          status: 'success',
          temperature: Math.round(data.current.temperature_2m),
          wind: Math.round(data.current.wind_speed_10m),
          label: WEATHER_CODES[data.current.weather_code] || 'переменная погода',
        })
      } catch (error) {
        if (error.name !== 'AbortError') {
          setWeather({
            status: 'error',
            temperature: null,
            wind: null,
            label: 'погода временно недоступна',
          })
        }
      }
    }

    loadWeather()

    return () => controller.abort()
  }, [])

  return weather
}
