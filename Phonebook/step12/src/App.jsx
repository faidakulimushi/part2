import { useState, useEffect } from 'react'
import personService from './services/persons'
import Notification from './components/Notification'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')
  
  // State for notification: message text and its CSS class type
  const [info, setInfo] = useState({ message: null, type: 'success' })

  useEffect(() => {
    personService.getAll().then(initialPersons => setPersons(initialPersons))
  }, [])

  const notify = (message, type = 'success') => {
    setInfo({ message, type })
    setTimeout(() => {
      setInfo({ message: null, type: 'success' })
    }, 5000)
  }

  const addPerson = (event) => {
    event.preventDefault()
    const existingPerson = persons.find(p => p.name === newName)

    if (existingPerson) {
      if (window.confirm(`${newName} is already added, replace the number?`)) {
        const changedPerson = { ...existingPerson, number: newNumber }

        personService
          .update(existingPerson.id, changedPerson)
          .then(returnedPerson => {
            setPersons(persons.map(p => p.id !== existingPerson.id ? p : returnedPerson))
            notify(`Updated ${returnedPerson.name}'s number`)
            setNewName('')
            setNewNumber('')
          })
          .catch(error => {
            // STEP 12 LOGIC: Handle 404 (already deleted)
            notify(
              `Information of ${newName} has already been removed from server`, 
              'error'
            )
            // Remove the deleted person from the local list
            setPersons(persons.filter(p => p.id !== existingPerson.id))
          })
      }
    } else {
      const personObject = { name: newName, number: newNumber }
      personService.create(personObject).then(returnedPerson => {
        setPersons(persons.concat(returnedPerson))
        notify(`Added ${returnedPerson.name}`)
        setNewName('')
        setNewNumber('')
      })
    }
  }

  const deletePerson = (id, name) => {
    if (window.confirm(`Delete ${name}?`)) {
      personService.remove(id).then(() => {
        setPersons(persons.filter(p => p.id !== id))
        notify(`Deleted ${name}`)
      })
    }
  }

  return (
    <div>
      <h2>Phonebook</h2>

      <Notification message={info.message} type={info.type} />

      <div>
        filter shown with: <input value={filter} onChange={(e) => setFilter(e.target.value)} />
      </div>

      <h3>add a new</h3>
      <form onSubmit={addPerson}>
        <div>name: <input value={newName} onChange={(e) => setNewName(e.target.value)} /></div>
        <div>number: <input value={newNumber} onChange={(e) => setNewNumber(e.target.value)} /></div>
        <button type="submit">add</button>
      </form>

      <h3>Numbers</h3>
      {persons.filter(p => p.name.toLowerCase().includes(filter.toLowerCase())).map(person => 
        <div key={person.id}>
          {person.name} {person.number} 
          <button onClick={() => deletePerson(person.id, person.name)}>delete</button>
        </div>
      )}
    </div>
  )
}

export default App