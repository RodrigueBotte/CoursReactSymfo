import React, { useState } from "react";
import "./BookCard.css";

const BookCard = ({ book }) => {
  const [showBackCover, setShowBackCover] = useState(false);

  const handleFlip = () => {
    setShowBackCover(!showBackCover);
  };

  return (
    <div className="book-card">
      <div className={`book-content ${showBackCover ? "flipped" : ""}`}>
        {/* Face avant */}
        <div className="book-front">
          <img
            src={book.coverImage}
            alt={`Couverture de ${book.title}`}
            className="book-image"
          />
          <div className="book-info">
            <h3 className="book-title">{book.title}</h3>
            <p className="book-author">par{book.author}</p>
            <div className="book-details">
              <span className="book-genre">{book.genre}</span>
              <span className="book-pages">{book.pages} pages</span>
              <span className="book-year">{book.publicationYear}</span>
            </div>
            <button className="flip-button" onClick={handleFlip}>
              Voir le résumé
            </button>
          </div>
        </div>

        {/* Face arrière */}
        <div className="book-back">
          <div className="back-cover-content">
            <h3>{book.title}</h3>
            <p className="back-cover-text">{book.backCover}</p>

            <div className="book-meta">
              <p>
                <strong>Auteur :</strong>
                {book.author}
              </p>
              <p>
                <strong>Genre :</strong>
                {book.genre}
              </p>
              <p>
                <strong>Pages :</strong>
                {book.pages}
              </p>
              <p>
                <strong>Année :</strong>
                {book.publicationYear}
              </p>
            </div>
            <button className="flip-button secondary" onClick={handleFlip}>
              Retour à la converture
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
