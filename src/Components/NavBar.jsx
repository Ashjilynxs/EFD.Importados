import './NavBar.css'
import { Link } from "react-router-dom";


function NavBar() {

    return(
        <>
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <a className="navbar-brand" href="/inicial"><img src="/EFD_logo.png" alt="Simbolo" className="Nav-img"/></a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav">
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="/inicial">Inicial</a>
        </li>
        <li className="nav-item">
          <Link className="nav-link active" to="/sobre">Sobre nós</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link active" to="#">Perfumes</Link>
        </li>
        <li className="nav-item">
          <a className="nav-link active" href="#">Cremes</a>
        </li>
        <li className="nav-item">
          <a className="nav-link active" href="#">Body splashes</a>
        </li>
        <li className="nav-item">
          <a className="nav-link active" href="#">Kits</a>
        </li>
      </ul>
    </div>
  </div>
</nav>
        </>
    )
}

export default NavBar