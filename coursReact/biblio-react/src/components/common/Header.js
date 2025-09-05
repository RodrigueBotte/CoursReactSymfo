import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="header-contrainer">
        <div className="logo">
          <Link to="/">
            <h1>Bibliotheque Numerique</h1>
          </Link>
        </div>

        <nav className="navigation">
          <Link to="/" className="nav-link">
            Accueil
          </Link>
          <Link to="/" className="nav-link">
            Livres
          </Link>
          <Link to="/" className="nav-link">
            Auteurs
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;