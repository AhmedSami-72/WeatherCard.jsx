import { useState } from 'react'
import SearchBox from './components/SearchBox'
import WeatherCard from './components/WeatherCard'
import './App.css'

function App() {
  const [weatherData, setWeatherData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const API_KEY = "your_api_key_here" // استبدل بمفتاح API الخاص بك
  const API_URL = "https://api.openweathermap.org/data/2.5/weather"

  const handleSearch = async (city) => {
    if (!city.trim()) return
    
    setLoading(true)
    setError(null)
    
    try {
      const response = await fetch(
        `${API_URL}?q=${city}&units=metric&appid=${API_KEY}`
      )
      
      if (!response.ok) {
        throw new Error('City not found')
      }
      
      const data = await response.json()
      setWeatherData(data)
    } catch (err) {
      setError(err.message)
      setWeatherData(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="weather-dashboard">
      <header className="dashboard-header">
        <h1>☀️ لوحة تحكم الطقس</h1>
        <p>ابحث عن مدينة لمعرفة حالة الطقس الحالية</p>
      </header>
      
      <SearchBox onSearch={handleSearch} loading={loading} />
      
      {error && (
        <div className="error-message">
          <p>⚠️ {error}</p>
        </div>
      )}
      
      {weatherData && <WeatherCard data={weatherData} />}
      
      <footer className="dashboard-footer">
        <p>Powered by OpenWeatherMap</p>
      </footer>
    </div>
  )
}

export default App