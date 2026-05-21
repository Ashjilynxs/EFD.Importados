import './NavBar.css'

function NavBar() {
    const navigate = useNavigate();

    return(
        <>
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <a className="navbar-brand" href="#"><img src="/EFD_logo.png" alt="Simbolo" className="Nav-img"/></a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav">
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="./Pages/Inicial">Inicial</a>
        </li>
        <li className="nav-item">
          <link className="nav-link" to="./Pages/Sobre_nos">Sobre nós</link>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#">Produtos</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#">Fotos</a>
        </li>
      </ul>
    </div>
  </div>
</nav>
        </>
    )
}

export default NavBar