import React from "react";
import { Link } from "react-router-dom";
import { books } from "../data/books";
import { authors } from "../data/authors";
import "./HomePage.css";

const HomePage = () => {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Bienvenue dans votre Bibliotheque Numerique</h1>
          <p className="hero-description">
            Découvrez notre collecton de livres exceptionneles et rencontrez les
            auteurs qui ont marqués la littrature mondiale.
          </p>
          <div className="hero-actions">
            <Link to="/books" className="cta-button primary">
              Explorer les livres
            </Link>
            <Link to="/authors" className="cta-button secondary">
              Découvrir les auteurs
            </Link>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-item">
            <div className="stat-number">{books.length}</div>
            <div className="stat-label">Livres disponibles</div>
          </div>

          <div className="stat-item">
            <div className="stat-number">{authors.length}</div>
            <div className="stat-label">Auteurs référencés</div>
          </div>

          <div className="stat-item">
            <div className="stat-number">
              {books.reduce((total, book) => total + book.pages, 0)}
            </div>
            <div className="stat-label">Pages au total</div>
          </div>
        </div>
      </section>

      <section className="features-section">
        <h2>Pourquoi choisir notre bibliotheque?</h2>

        <div className="feature-grid">
          <div className="feature-item">
            <div className="feature-icon">Livre</div>
            <h3>Collection variée</h3>
            <p>
              Des classiques aux nouveautés, découvrez touys les genre
              littéraires
            </p>
          </div>

          <div className="feature-item">
            <div className="feature-icon">Auteurs</div>
            <h3>Auteurs renommés</h3>
            <p>Trouvez facilement vos prochaines lectures préférées</p>
          </div>
        </div>
      </section>
    </div>
  );
};
export default HomePage;
