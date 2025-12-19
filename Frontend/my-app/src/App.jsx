import { useState } from 'react'
import './App.css'
import Navbar from './Navbar'
import SimpleDashboard from './SimpleDashboard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <div className="container mt-5 pt-4">
        <h1>That is the App Container</h1>
        <SimpleDashboard/>
      </div>
    </>
  )
}

export default App
