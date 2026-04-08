
import { useState } from 'react'

const App = () => {
  // 1. State for the phonebook list
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas' },
    { name: 'Ada Lovelace' }
  ]) 
  
  // 2. State for the name input field
  const [newName, setNewName] = useState('')

  // 3. Function to handle adding the name
  const addPerson = (event) => {
    event.preventDefault() // Prevents the page from reloading
    const personObject = {
      name: newName
    }

    setPersons(persons.concat(personObject)) // Adds new person to list
    setNewName('') // Clears the input box after adding
  }

  // 4. Function to track typing in the input
  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <form onSubmit={addPerson}>
        <div>
          name: <input value={newName} onChange={handleNameChange} />
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      {persons.map(person => 
        <p key={person.name}>{person.name}</p>
      )}
    </div>
  )
}

export default App