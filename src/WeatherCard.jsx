const WeatherCard = ({ data }) => {
  const {
    name,
    sys: { country },
    main: { temp, feels_like, humidity, pressure },
    weather,
    wind: { speed },
    clouds: { all },
    dt
  } = data

  const weatherIcon = weather[0].icon
  const weatherDescription = weather[0].description
  const currentDate = new Date(dt * 1000).toLocaleDateString('ar-AR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`
  }

  return (
    <div className="weather-card">
      <div className="weather-header">
        <h2>
          {name}, {country}
        </h2>
        <p className="date">{currentDate}</p>
      </div>
      
      <div className="weather-main">
        <div className="temperature-section">
          <img 
            src={getWeatherIcon(weatherIcon)} 
            alt={weatherDescription}
            className="weather-icon"
          />
          <div className="temperature">
            <span className="current-temp">{Math.round(temp)}°C</span>
            <span className="feels-like">
              تشعر بـ {Math.round(feels_like)}°C
            </span>
          </div>
        </div>
        
        <p className="weather-description">
          {weatherDescription}
        </p>
      </div>
      
      <div className="weather-details">
        <div className="detail-item">
          <span className="label">💧 الرطوبة:</span>
          <span className="value">{humidity}%</span>
        </div>
        
        <div className="detail-item">
          <span className="label">💨 سرعة الرياح:</span>
          <span className="value">{speed} م/ث</span>
        </div>
        
        <div className="detail-item">
          <span className="label">☁️ الغطاء السحابي:</span>
          <span className="value">{all}%</span>
        </div>
        
        <div className="detail-item">
          <span className="label">📊 الضغط الجوي:</span>
          <span className="value">{pressure} هيكتوباسكال</span>
        </div>
      </div>
    </div>
  )
}

export default WeatherCard