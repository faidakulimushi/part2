import { useState, useEffect } from 'react'
import axios from 'axios'


 
const Display = ({ countries, setQuery, weather }) => {
  if (countries.length > 10) return <div>Too many matches, specify another filter</div>

  if (countries.length > 1) {
    return (
      <div>
        {countries.map(c => (
          <div key={c.name.common}>
            {c.name.common} <button onClick={() => setQuery(c.name.common)}>show</button>
          </div>
        ))}
      </div>
    )
  }

  if (countries.length === 1) {
    const country = countries[0]
    return (
      <div>
        <h1>{country.name.common}</h1>
        <div>Capital {country.capital[0]}</div>
        <div>Area {country.area}</div>

        <h3>Languages</h3>
        <ul>
          {Object.values(country.languages).map(lang => <li key={lang}>{lang}</li>)}
        </ul>
        
        <img src={country.flags.png} alt="flag" width="150" />

        {weather && (
          <div>
            <h2>Weather in {country.capital[0]}</h2>
            <p>Temperature {weather.main.temp} Celsius</p>
            <img 
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} 
              alt="weather icon" 
            />
            <p>Wind {weather.wind.speed} m/s</p>
          </div>
        )}
      </div>
    )
  }
  return null
}

const App = () => {
  const [query, setQuery] = useState('')
  const [countries, setCountries] = useState([])
  const [weather, setWeather] = useState(null)

  const api_key = import.meta.env.VITE_SOME_KEY

  useEffect(() => {
    axios
      .get('https://studies.cs.helsinki.fi/restcountries/api/all')
      .then(response => setCountries(response.data))
  }, [])

  const filteredCountries = countries.filter(c => 
    c.name.common.toLowerCase().includes(query.toLowerCase())
  )

  useEffect(() => {
    if (filteredCountries.length === 1) {
      const capital = filteredCountries[0].capital[0]
      axios
        .get(`https://api.openweathermap.org/data/2.5/weather?q=${capital}&units=metric&appid=${api_key}`)
        .then(response => setWeather(response.data))
        .catch(error => console.log('Weather error', error))
    }
  }, [filteredCountries.length, api_key])

  return (
    <div style={{ padding: '20px' }}>
      find countries <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <div style={{ marginTop: '20px' }}>
        <Display 
          countries={filteredCountries} 
          setQuery={setQuery} 
          weather={weather} 
        />
      </div>
    </div>
  )
}


export default App