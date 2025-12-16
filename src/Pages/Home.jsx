import React from 'react'
import { Link } from 'react-router-dom'


export default function Home() {
  return (
    <div className='bg-indigo-500 max-w-full h-screen rounded-xl shadow-2xl flex flex-col items-center justify-center text-white text-center p-6 hover:scale-105 transition-transform duration-300 cursor-pointer'>
      <h1>Home</h1>
      <Link className='bg-blue-500 rounded' to="/items">
      items page
      </Link>
    </div>
  )
}

