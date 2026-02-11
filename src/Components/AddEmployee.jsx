import React, { useState } from 'react'
import useEmployeeStore from '../store/EmployeeStore'

const AddEmployee = () => {
  const [name, setName] = useState("")
  const [ID, setID] = useState("")
  const [department, setDepartment] = useState("")
  const [position, setPosition] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")

  const newEmployee = useEmployeeStore((state) => state.newEmployee)

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const employee = {
      name,
      department,
      position,
      ID,
      email,
      phone,
    };

    newEmployee(employee)

    setName("")
    setID("")
    setDepartment("")
    setPosition("")
    setEmail("")
    setPhone("")

  }
  return (
    <section>
      <form onSubmit={handleSubmit} className='flex flex-cols'>
        <label>Name</label>
        <input type="text" onChange={(e) => setName(e.target.value)} value={name} />
        <br />
        <label>ID</label>
        <input type="text" onChange={(e) => setID(e.target.value)} value={ID} />
        <br />
        <label>Department</label>
        <input type="text" onChange={(e) => setDepartment(e.target.value)} value={department} />
        <br />
        <label>Position</label>
        <input type="text" onChange={(e) => setPosition(e.target.value)} value={position} />
        <br />
        <label>Email</label>
        <input type="email" onChange={(e) => setEmail(e.target.value)} value={email} />
        <br />
        <label>Phone</label>
        <input type="tel" onChange={(e) => setPhone(e.target.value)} value={phone} />
        <br />
        <input type="submit" />
      </form>
    </section>
  )
}

export default AddEmployee