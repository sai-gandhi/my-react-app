import { Link } from 'react-router-dom'
import './App.css'

function App() {
  return (
    <>
      <div className="header">
        <a className="service_name">MSR</a>
        <Link to="/about">About</Link>
        <a href="/contact">Contact</a>
        <a href="/login">LoginButton</a>
      </div>
    </>
  )
}

export default App
