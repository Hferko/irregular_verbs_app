//import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Level from './views/Level'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route exact path="/" element={<Level />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
