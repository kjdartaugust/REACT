import React from 'react'
import {BrowserRouter, Routes, Route } from "react-router-dom"
import Home from './Pages/Home'
import About from './Pages/About'
import Services from './Pages/Services'
import Items from './Pages/Items'
import Details from './Pages/Details'
import Error from './Pages/Error'
import Navbar from './Components/Navbar'


export default function App() {
  return (
    <div className='flex justify-center bg-orange-300 min-h-screen '>
      <BrowserRouter>
    <Navbar />
    <Routes>
      
      <Route path='/' element={<Home />} />
      <Route path='/about' element={<About />} />
      <Route path='/services' element={<Services />} />
      <Route path='/items' element={<Items />} />
      <Route path='/items/:id' element={<Details />} />
      <Route path='*' element={<Error />} />
    </Routes>
    </BrowserRouter>
    </div>
    
    
  )
}
