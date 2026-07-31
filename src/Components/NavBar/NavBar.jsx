import "./NavBar.css";
import { Link } from "react-router-dom";
import { useState } from "react";

import { useAuth } from "../Context/AuthContext";
import { useCart } from "../Context/CartContext";
function NavBar() {
const [aberto, setAberto] = useState(false);

const { isAuthenticated, user, signOut } = useAuth();

const { cartCount } = useCart();

    return(
        <>
        
        <nav className="navbar navbar-expand-lg navbar-dark">
  <div className="container-fluid">
    <a className="navbar-brand" href="/inicial"><img src="/EFD_logo.png" alt="Simbolo" className="Nav-img"/></a>
    <button className="navbar-toggler"
    onClick={() => setAberto(!aberto)} type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className={`navbar-collapse ${aberto ? "show" : ""}`}>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav me-auto">

  <li className="nav-item">
    <Link className="nav-link" to="/inicial">
      Inicial
    </Link>
  </li>

  <li className="nav-item">
    <Link className="nav-link" to="/perfumes">
      Perfumes
    </Link>
  </li>

  <li className="nav-item">
    <Link className="nav-link" to="/cremes">
      Cremes
    </Link>
  </li>

  <li className="nav-item">
    <Link className="nav-link" to="/bodysplash">
      Body Splash
    </Link>
  </li>

  <li className="nav-item">
    <Link className="nav-link" to="/kits">
      Kits
    </Link>
  </li>

</ul>

<div className="navbar-actions">

  {!isAuthenticated ? (

    <Link className="login-button" to="/login">

      <i className="bi bi-person-circle"></i>

      <span>Entrar</span>

    </Link>

  ) : (

    <>
      <Link
        className="cart-button"
        to="/carrinho"
      >

        <i className="bi bi-bag"></i>

        {cartCount > 0 && (

          <span className="cart-badge">

            {cartCount}

          </span>

        )}

      </Link>

      <div className="user-menu">

        <i className="bi bi-person-circle"></i>

        <span>

          {user?.user_metadata?.name ||
            user?.email}

        </span>

        <button onClick={signOut}>

          Sair

        </button>

      </div>

    </>

  )}

</div>
      </div>
    </div>
  </div>
</nav>
        </>
    )
}

export default NavBar