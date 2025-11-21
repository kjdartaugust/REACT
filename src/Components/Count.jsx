import React, { useState } from 'react'

const Count = () => {
   const [count, setCount] = useState(0)

   const handleClick = () =>{
    setCount(count + 1)
   }
  return (
    <>
    <div className='text-center pt-10'>
      <h1>You clicked {count} times!</h1>
      <button className='bg-green-700 ' onClick={handleClick}>Click me</button>
      </div>
    </>
  )
}

export default Count