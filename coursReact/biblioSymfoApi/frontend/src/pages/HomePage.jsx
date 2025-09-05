import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./HomePage.css";
import { bookService, authorService, editorService } from "../services/api";

const HomePage = () => {
  // état pour stocker les nombres
  const [bookCount, setBookCount] = useState(null);
  const [authorCount, setAuthorCount] = useState(null);
  const [editorCount, setEditorCount] = useState(null);
  const [statsError, setStatsError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setStatsError(null);
        const [books, authors, editors] = await Promise.all([
          bookService.getAll(),
          authorService.getAll(),
          editorService.getAll()
        ]);
        setBookCount(books.length);
        setAuthorCount(authors.length);
        setEditorCount(editors.length);
      } catch (error) {
        setStatsError("Impossible de charger les stat");
      }
    };
    fetchStats();
  }, []);

  return (
    <div>
      <div className="home-page">
        <div className="hero-selection">
          <h1>Bienvenue dans votre bibliotheque numerique</h1>
          <p className="hero-description">
            Gérez votre collection de livres et d'auteurs avec une interface
            moderne et intuitive
          </p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">Livre</div>
            <h3>Gestion des livres</h3>
            <p>Ajoutez, modifiez et organisez votre collection de livres</p>
            <Link to="./books" className="feature-link">
              Voir les livres
            </Link>
          </div>
        </div>
        <div className="feature-card">
          <div className="feature-icon">✍</div>
          <h3>Gestion des Auteurs</h3>
          <p>Découvrez et gérez les auteurs de votre bibliothèque</p>
          <Link to="/authors" className="featurelink">
            {" "}
            Voir les auteurs →
          </Link>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🏠</div>
          <h3>Gestion des Editeurs</h3>
          <p>Découvrez et gérez les auteurs de votre bibliothèque</p>
          <Link to="/editors" className="featurelink">
            {" "}
            Voir les éditeurs →
          </Link>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🔍</div>
          <h3>Recherche Avancée</h3>
          <p>Trouvez rapidement le livre que vous cherchez</p>
          <Link to="/books" className="featurelink">
            {" "}
            Rechercher →{" "}
          </Link>
        </div>
      </div>
      <div className="stats-section">
        <h2>Votre Bibliothèque en Chiffres</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="statnumber">
              {bookCount !== null ? bookCount : "..."}
            </div>
            <div className="stat-label">Livres disponibles</div>
          </div>
          <div className="stat-card">
            <div className="statnumber">
              {authorCount !== null ? authorCount : "..."}
            </div>
            <div className="stat-label">Auteurs référencés</div>
          </div>
          <div className="stat-card">
            <div className="statnumber">
              {editorCount !== null ? editorCount : "..."}
            </div>
            <div className="stat-label">Editeurs référencés</div>
          </div>
        </div>
        {statsError && (
          <div className="stats-error" style={{ color: "red", marginTop: 8 }}>
            {statsError}
          </div>
        )}
      </div>
    </div>
  );
};
export default HomePage;