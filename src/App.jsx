import React from 'react'
import AddEmployee from './Components/AddEmployee'
import EmployeeList from './Components/EmployeeList'

const App = () => {
  return (
    <section className=' flex justify-center bg-red-400'>
      <AddEmployee />
      <EmployeeList/>
    </section>
  )
}

export default App