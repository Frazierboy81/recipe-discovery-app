import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'

import './App.css'
import HomePage from './pages/HomePage'
import CategoryPage from './pages/CategoryPages'

function App() {
 

  return (
    <>
      <h1>Recipe App</h1>

      <Routes>
        <Route path='/' element={<HomePage/>} />
        <Route path='/category/:categoryName' element={<CategoryPage/>} />
      </Routes>
    </>
  )
}

export default App
