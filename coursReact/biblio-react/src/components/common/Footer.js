import React from "react";
import "./Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h4>Bibliotheque numérique</h4>
          <p>Votre destination pour découvrir des livres exceptionnels</p>
        </div>

        <div className="footer-section">
          <h4>Navigation</h4>
          <ul>
            <li>
              <a href="/">Accueil</a>
            </li>
            <li>
              <a href="/books">Livres</a>
            </li>
            <li>
              <a href="authors">Auteurs</a>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: contact@gmail.com</p>
          <p>Telephone : 061212121212</p>
        </div>
          </div>
          
          <div className="footer-bottom">
              <p>&copy; {currentYear} Bibliotheque Numerique. Tous droits réservés.</p>
          </div>
    </footer>
  );
};
export default Footer;