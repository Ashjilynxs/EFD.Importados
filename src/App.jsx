import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import NavBar from './Components/NavBar'
import Inicial from './Pages/Inicial'
import Footer from './Components/Footer'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sobre_nos from './Pages/Sobre_nos'

import './App.css'

function App() {

  return (
    <>
     <NavBar />
     <Inicial/>
     <Footer />
     <Sobre_nos/>
     <BrowserRouter>

      <Routes>
        <Route path="/" element={<Inicial/>} />
        <Route path="/Sobre" element={<Sobre_nos />} />
      </Routes>

    </BrowserRouter>
     
    </>
  )
}

export default App
