import { useState, useEffect } from 'react'
import axios from 'axios'

const App = () => {
  const [query, setQuery] = useState('')
  const [countries, setCountries] = useState([])

  // Fetch all data once on startup
  useEffect(() => {
    axios
      .get('https://studies.cs.helsinki.fi/restcountries/api/all')
      .then(response => {
        setCountries(response.data)
      })
  }, [])

  // Filter based on input
  const filteredCountries = countries.filter(c => 
    c.name.common.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div>
      find countries <input 
        value={query} 
        onChange={(e) => setQuery(e.target.value)} 
      />
      
      <div style={{ marginTop: '10px' }}>
        <Content 
          countries={filteredCountries} 
          setQuery={setQuery} 
        />
      </div>
    </div>
  )
}

// Component to handle the display logic
const Content = ({ countries, setQuery }) => {
  if (countries.length > 10) {
    return <div>Too many matches, specify another filter</div>
  }

  // --- STEP 2.19 LOGIC: Show buttons next to names ---
  if (countries.length > 1 && countries.length <= 10) {
    return (
      <div>
        {countries.map(c => (
          <div key={c.name.common}>
            {c.name.common} 
            <button onClick={() => setQuery(c.name.common)}>show</button>
          </div>
        ))}
      </div>
    )
  }

  // View for exactly one country
  if (countries.length === 1) {
    const country = countries[0]
    return (
      <div>
        <h1>{country.name.common}</h1>
        <div>capital {country.capital}</div>
        <div>area {country.area}</div>
        
        <h3>languages:</h3>
        <ul>
          {Object.values(country.languages).map(lang => (
            <li key={lang}>{lang}</li>
          ))}
        </ul>
        <img src={country.flags.png} alt="flag" width="150" />
      </div>
    )
  }

  return null
}

export default App