import React from 'react'
import NavBar from './components/NavBar'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Footer from './components/Footer'
import AllRooms from './pages/AllRooms'

function App() {

  const isOwner = useLocation().pathname.includes('owner')
  return (
    <div>
      {!isOwner && <NavBar />} 
      <div className='min-h-[70vh]'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/rooms' element={<AllRooms />} />
        </Routes>
      </div>
      <Footer />
    </div>
  )
}

export default App
