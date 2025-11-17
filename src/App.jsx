import React from 'react'
import './App.css'
import { BrowserRouter,Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Contact from './pages/Contact'
import Services from './pages/Services'
import About from './pages/About'
import Navbar from './components/Navbar'
import Footer from './components/Footer'


function App() {
 

  return (
    <>
   
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='services' element={<Services/>}/>
      <Route path='about' element={<About/>}/>
    </Routes>
    <Footer/>
   
    
    </BrowserRouter>
      
    </>
  )
}

export default App
