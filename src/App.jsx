import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";

import NavBar from './Components/NavBar/NavBar'
import Footer from './Components/Footer/Footer'

import Inicial from './Pages/Inicial/Inicial'
import Sobre_nos from './Pages/Sobre nós/Sobre_nos'

import './App.css'

function App() {

  return (
    <BrowserRouter>

      <NavBar />

      <Routes>
        <Route path="/inicial" element={<Inicial />} />
        <Route path="/sobre" element={<Sobre_nos />} />
      </Routes>
      <Footer />

    </BrowserRouter>
  )
}

export default App
