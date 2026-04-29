import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Dashboard from './Pages/Dashboard/Dashboard'
import Login from './Pages/Login/Login'
import Mapel from './Pages/Mapel/Mapel'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Routes>
      <Route path="/" element={<h1>Hello world</h1>}/>
      
      {/* Login */}
      <Route path="/login" element={<Login/>}/>

      {/* Dashboard */}
      <Route path="/dashboard" element={<Dashboard/>}/>

      {/* Mapel */}
      <Route path="/mapel" element={<Mapel/>}/>

    </Routes>
    </>
  )
}

export default App
