import { BrowserRouter, Routes, Route } from "react-router-dom";

import Inicial from "../Pages/Inicial/Inicial";
import Sobre_nos from "../Pages/Sobre nós/Sobre_nos";
import Footer from "../Components/Footer/Footer";
import NavBar from "../Components/NavBar/NavBar";
import Perfumes from "../Pages/Perfumes/perfumes";

function AppRoutes() {
  return (
    
    <BrowserRouter>
      <NavBar /> 

      <Routes>
        <Route path="/" element={<Inicial />} />
        <Route path="/inicial" element={<Inicial />} />
        <Route path="/sobre" element={<Sobre_nos />} />
        <Route path="/perfumes" element={<Perfumes />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default AppRoutes;