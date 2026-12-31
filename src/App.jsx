import { useState } from 'react'
import './App.css'
import Header from './Components/Header'
import Home from './Pages/Home'
import SavedProfiles from './Pages/SavedProfile'
import { Routes,Route } from 'react-router-dom'



function App() {

  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/saved" element={<SavedProfiles />} />
      </Routes>
    </>
  )
}

export default App
