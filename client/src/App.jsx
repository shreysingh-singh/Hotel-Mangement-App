import React from 'react'
import NavBar from './components/NavBar'
import { useLocation } from 'react-router-dom'

function App() {

  const isOwner = useLocation().pathname.includes('owner')
  return (
    <div>
      {!isOwner && <NavBar />} 
    </div>
  )
}

export default App
