import { useState } from 'react'

const SearchBox = ({ onSearch, loading }) => {
  const [city, setCity] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch(city)
  }

  return (
    <form onSubmit={handleSubmit} className="search-box">
      <div className="input-group">
        <input
          type="text"
          placeholder="أدخل اسم المدينة..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          disabled={loading}
          aria-label="City name"
        />
        <button 
          type="submit" 
          disabled={loading || !city.trim()}
          aria-label="Search weather"
        >
          {loading ? (
            <span className="spinner"></span>
          ) : (
            'بحث'
          )}
        </button>
      </div>
    </form>
  )
}

export default SearchBox