import './NavBar.css'
import { Link } from "react-router-dom";
import { useState } from "react";

function NavBar() {

  const [aberto, setAberto] = useState(false);
    return(
        <>
        <nav className="navbar navbar-expand-lg navbar-dark fixed-top">
  <div className="container-fluid">
    <a className="navbar-brand" href="/inicial"><img src="/EFD_logo.png" alt="Simbolo" className="Nav-img"/></a>
    <button className="navbar-toggler"
    onClick={() => setAberto(!aberto)} type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className={`navbar-collapse collapse ${aberto ? "show" : ""}`}>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav">
        <li className="nav-item">
          <Link className="nav-link" aria-current="page" to="/inicial">Inicial</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/perfumes">Perfumes</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/cremes">Cremes </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/bodysplash">Body Splash </Link>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#">Kits</a>
        </li>
      </ul>
      </div>
    </div>
  </div>
</nav>
        </>
    )
}

export default NavBar