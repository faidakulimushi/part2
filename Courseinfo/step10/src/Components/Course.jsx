import React from 'react'

const Header = ({ course }) => {
  console.log('Header rendering for:', course.name)
  return <h2>{course.name}</h2>
}

const Part = ({ part }) => {
  console.log('Part rendering:', part.name, part.exercises)
  return (
    <p>
      {part.name} {part.exercises}
    </p>
  )
}

const Content = ({ parts }) => {
  console.log('Content rendering with parts:', parts)
  return (
    <div>
      {parts.map(part => 
        <Part key={part.id} part={part} />
      )}
    </div>
  )
}

const Total = ({ parts }) => {
  const total = parts.reduce((sum, part) => sum + part.exercises, 0)
  console.log('Total calculated:', total)
  return <strong>total of {total} exercises</strong>
}

const Course = ({ course }) => {
  console.log('Course module rendering:', course.name)
  return (
    <div>
      <Header course={course} />
      <Content parts={course.parts} />
      <Total parts={course.parts} />
    </div>
  )
}

export default Course