import { useState } from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './pages/Home'
import Favorites from './pages/Favorites'
import NavBar from './components/NavBar'
import "./css/App.css"
function App() {

  

  return (
    <>
    <BrowserRouter>
    <NavBar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/Favorites" element={<Favorites/>}/>
    </Routes>
    </BrowserRouter>
      
    </>
  )
}

export default App
