import React from 'react'
import { useState } from 'react'

const Form = () => {
  const [userName, setUserName] = useState("")
  const [userEmail, setUserEmail] = useState("")
  const [userPassword, setUserPassword] = useState("")

 function handleNameChange (e) {
    setUserName(e.target.value);
    console.log(e.target.value)
    
}


 function handleEmailChange (e) {
    setUserEmail(e.target.value);
    console.log(e.target.value)
    
}

 function handlePasswordChange (e) {
    setUserPassword(e.target.value);
    console.log(e.target.value)
}

const handleSubmit = (e) => {
  e.preventDefault()
  console.log(userName)
  console.log(userEmail)
  console.log(userPassword)
  
  setUserName("")
  setUserEmail("")
  setUserPassword("")
}
  return (
    <>
      <form onSubmit={handleSubmit} action="" className='flex flex-col items-center justify-center min-h-screen space-y-4 relative'>

      <img src="https://www.gamespot.com/a/uploads/original/1757/17577455/4567116-bug_punk_sunny_%28featured%29_-_outfit_-_fortnite.jpg" className='absolute bg-cover' alt="" />

      <section className='z-10 bg-gray-400 rounded-lg opacity-70'>
        <div className='flex flex-col'>
          <label htmlFor="name" className='mb-2 font-medium w-15'>Name</label>
          <input value={userName} onChange={handleNameChange} 
            type="text" 
            id="name"
            className='border p-2 w-64 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 '
/>
        </div>

       
        <div className='flex flex-col'>
          <label htmlFor="email" className='mb-2 font-medium  '>Email</label>
          <input value={userEmail} onChange={handleEmailChange} 
            type="email" 
            id="email"
            className='border p-2 w-64 rounded focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>

       
        <div className='flex flex-col'>
          <label htmlFor="password" className='mb-2 font-medium '>Password</label>
          <input value={userPassword} onChange={handlePasswordChange} 
            type="password" 
            id="password"
            className='border p-2 w-64 rounded focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>

        <button 
          type="submit" 
          className='bg-blue-500 text-white p-2 mt-4 w-64 rounded hover:bg-blue-600 transition duration-200'
        >
          Submit
        </button>
        </section>
      </form>
    </>
  )
}

export default Form