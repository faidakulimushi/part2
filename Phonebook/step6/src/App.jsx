import { useState, useEffect } from 'react'
import axios from 'axios'

// --- SUB-COMPONENTS (Defined outside App) ---
const Filter = ({ value, onChange }) => (
  <div>filter shown with <input value={value} onChange={onChange} /></div>
)

const PersonForm = ({ onSubmit, newName, handleNameChange, newNumber, handleNumberChange }) => (
  <form onSubmit={onSubmit}>
    <div>name: <input value={newName} onChange={handleNameChange} /></div>
    <div>number: <input value={newNumber} onChange={handleNumberChange} /></div>
    <button type="submit">add</button>
  </form>
)

const Persons = ({ personsToShow }) => (
  <ul>
    {personsToShow.map(person => <li key={person.id}>{person.name} {person.number}</li>)}
  </ul>
)

// --- MAIN APP ---
const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')

  // FETCH DATA
  useEffect(() => {
    axios.get('http://localhost:3001/persons').then(response => {
      setPersons(response.data)
    })
  }, [])

  //  THE MISSING FUNCTION 
  
  const addPerson = (event) => {
    event.preventDefault()
    
    if (persons.some(p => p.name === newName)) {
      alert(`${newName} is already added to phonebook`)
      return
    }

    const personObject = {
      name: newName,
      number: newNumber,
      id: String(persons.length + 1) // JSON server prefers strings for IDs
    }

    setPersons(persons.concat(personObject))
    setNewName('')
    setNewNumber('')
  }

  // FILTERING LOGIC
  const personsToShow = filter === ''
    ? persons
    : persons.filter(p => p.name.toLowerCase().includes(filter.toLowerCase()))

  return (
    <div>
      <h2>Phonebook</h2>
      <Filter value={filter} onChange={(e) => setFilter(e.target.value)} />

      <h3>Add a new</h3>
      
      <PersonForm 
        onSubmit={addPerson} 
        newName={newName} 
        handleNameChange={(e) => setNewName(e.target.value)}
        newNumber={newNumber} 
        handleNumberChange={(e) => setNewNumber(e.target.value)}
      />

      <h3>Numbers</h3>
      <Persons personsToShow={personsToShow} />
    </div>
  )
}

export default App