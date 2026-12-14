import './App.css'
import { Link, Route, Routes } from 'react-router'
import Home from './Pages/Home'
import About from './Pages/About'
import Menu from './Pages/Menu'
import User from './Pages/User'

function App() {

  let num = 7;

  return (
    <>
      Start
      <div>
        <Link to="/">Home</Link> |
        <Link to="/about">About</Link> |
        <Link to={"/menu/" + num}>Menu</Link>
      </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/menu/:userId" element={<Menu />} />
        <Route path="/user" element={<User />} />
      </Routes>

      End

    </>
  )
}

export default App
