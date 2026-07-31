import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "../Components/ProtectedRote/ProtectedRote";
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
import BodySplashDetalhes from "../Pages/BodySplashDetalhes/BodySplashDetalhes";
import Kits from "../Pages/Kits/Kits";
import MonteSeuKit from "../Pages/MonteSeuKit/MonteSeuKit";
import Login from "../Pages/Login/Login";
import Carrinho from "../Pages/Carrinho/Carrinho";
import CriarConta from "../Pages/CriarConta/CriarConta";
import KitsDetalhes from "../Pages/KitsDetalhes/KitsDetalhes";

function AppRoutes() {
  return (
    <>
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
          <Route path="/bodysplash/:id" element={<BodySplashDetalhes />}/>
<Route path="/kits" element={<Kits />}/>
          <Route path="/monteseukit" element={<MonteSeuKit />}/>
          <Route path="/login" element={<Login />}/>
          <Route
  path="/carrinho"
  element={
    <ProtectedRoute>
      <Carrinho />
    </ProtectedRoute>
  }
/>
<Route
          path="/kits/:id"
          element={<KitsDetalhes />}
        />
<Route path="/criarconta" element={<CriarConta />}/>
      </Routes>

      <Footer />
    </>
  );
}

export default AppRoutes;