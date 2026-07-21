import { BrowserRouter, Routes, Route } from "react-router-dom";

import Inicial from "../Pages/Inicial/Inicial";
import Sobre_nos from "../Pages/Sobre nós/Sobre_nos";
import Footer from "../Components/Footer/Footer";
import NavBar from "../Components/NavBar/NavBar";
import Perfumes from "../Pages/Perfumes/Perfumes";
import PerfumeDetalhes from "../Pages/PerfumeDetalhes/PerfumeDetalhes";
import Cremes from "../Pages/Cremes/Cremes";
import CremeDetalhes from "../Pages/CremeDetalhes/CremeDetalhes";
import RolarParaCima from "../Components/RolarParaCima/RolarParaCima";
import BodySplash from "../Pages/BodySplash/BodySplash";

function AppRoutes() {
  return (
    <BrowserRouter>
      <RolarParaCima />

      <NavBar />

      <Routes>
        <Route path="/" element={<Inicial />} />
        <Route path="/inicial" element={<Inicial />} />
        <Route path="/sobre" element={<Sobre_nos />} />

        <Route path="/perfumes" element={<Perfumes />} />
        <Route
          path="/perfume/:id"
          element={<PerfumeDetalhes />}
        />

         <Route path="/cremes" element={<Cremes />} />
         <Route path="/creme/:id" element={<CremeDetalhes />}/>
         <Route path="/bodysplash" element={<BodySplash />}/>
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default AppRoutes;