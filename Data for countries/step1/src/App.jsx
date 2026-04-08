import { useState, useEffect } from 'react'
import axios from 'axios'

const App = () => {
  const [query, setQuery] = useState('')
  const [countries, setCountries] = useState([])

  // 1. Fetch data from the API on mount
  useEffect(() => {
    axios
      .get('https://studies.cs.helsinki.fi/restcountries/api/all')
      .then(response => {
        setCountries(response.data)
      })
      .catch(error => console.log('Error fetching data', error))
  }, [])

  // 2. Filter the countries based on the input
  const filteredCountries = countries.filter(c => 
    c.name.common.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div style={{ padding: '20px' }}>
      <div>
        find countries <input 
          value={query} 
          onChange={(e) => setQuery(e.target.value)} 
        />
      </div>
      
      <div style={{ marginTop: '20px' }}>
        {/* If query is empty, don't show the "Too many matches" warning */}
        {query.length === 0 ? (
          <div>Type a name to begin searching...</div>
        ) : (
          <Display countries={filteredCountries} setQuery={setQuery} />
        )}
      </div>
    </div>
  )
}

const Display = ({ countries, setQuery }) => {
  // Case: No results
  if (countries.length === 0) {
    return <div>No matches found</div>
  }

  // Case: Too many matches (over 10)
  if (countries.length > 10) {
    return <div>Too many matches, specify another filter</div>
  }

  // Case: Between 2 and 10 matches (Show list with buttons)
  if (countries.length > 1) {
    return (
      <div>
        {countries.map(c => (
          <div key={c.name.common} style={{ marginBottom: '5px' }}>
            {c.name.common} {' '}
            <button onClick={() => setQuery(c.name.common)}>show</button>
          </div>
        ))}
      </div>
    )
  }

  // Case: Exactly one match (Show full details)
  if (countries.length === 1) {
    const country = countries[0]
    return (
      <div className="country-detail">
        <h1>{country.name.common}</h1>
        <div>capital {country.capital?.[0]}</div>
        <div>area {country.area}</div>
        
        <h3>languages:</h3>
        <ul>
          {Object.values(country.languages).map(lang => (
            <li key={lang}>{lang}</li>
          ))}
        </ul>
        
        <img 
          src={country.flags.png} 
          alt={`Flag of ${country.name.common}`} 
          style={{ width: '150px', border: '1px solid #ccc' }} 
        />
      </div>
    )
  }

  return null
}

export default App