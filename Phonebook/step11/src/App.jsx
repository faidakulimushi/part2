import { useState, useEffect } from 'react'
import axios from 'axios' // Using axios directly if your service isn't set up yet
import Notification from './components/Notification'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')
  const [notificationMessage, setNotificationMessage] = useState(null)

  // 1. Load data from server
  useEffect(() => {
    axios
      .get('http://localhost:3001/persons')
      .then(response => {
        setPersons(response.data)
      })
      .catch(error => console.log('Error fetching data:', error))
  }, [])

  const addPerson = (event) => {
    event.preventDefault()
    
    const personObject = {
      name: newName,
      number: newNumber
    }

    // 2. Send data to server
    axios
      .post('http://localhost:3001/persons', personObject)
      .then(response => {
        setPersons(persons.concat(response.data))
         
        setNotificationMessage(`Added ${newName}`)
        
        // 4. Clear message after 5 seconds
        setTimeout(() => {
          setNotificationMessage(null)
        }, 5000)

        setNewName('')
        setNewNumber('')
      })
      .catch(error => {
        
        console.error('Server error:', error.response)
        alert('Failed to add person. Check if your server is running.')
      })
  }

  const personsToShow = filter === ''
    ? persons
    : persons.filter(p => p.name.toLowerCase().includes(filter.toLowerCase()))

  return (
    <div>
      <h2>Phonebook</h2>

      <Notification message={notificationMessage} />

      <div>
        filter shown with: 
        <input value={filter} onChange={(e) => setFilter(e.target.value)} />
      </div>

      <h3>add a new</h3>
      <form onSubmit={addPerson}>
        <div>name: <input value={newName} onChange={(e) => setNewName(e.target.value)} /></div>
        <div>number: <input value={newNumber} onChange={(e) => setNewNumber(e.target.value)} /></div>
        <button type="submit">add</button>
      </form>

      <h3>Numbers</h3>
      {personsToShow.map(person => 
        <p key={person.id}>{person.name} {person.number}</p>
      )}
    </div>
  )
}

export default App