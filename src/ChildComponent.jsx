import React, {useEffect, useState } from 'react'

export default function ChildComponent() {

const [count, setCount] = useState(0)



  useEffect(() => {
    console.log('component mounted');
    
    
    
    
  },[])

  useEffect(() => {
    console.log('component updated');

    
  },[count])
  return (
    <div className='bg-orange-500 text-[100px]'>
      <h1 className='bg-green-300'>Hello world,number <span className='bg-red-600 text-9xl'> {count} </span> Child Component</h1>
      <button className='px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition duration-300' onClick={() => setCount(count + 1)}> Add up</button>
    </div>
  )
}
