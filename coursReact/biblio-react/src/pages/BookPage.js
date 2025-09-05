import React, { useState, useMemo } from "react";
import BookCard from "../components/cards/BookCard";
import { books } from "../data/books";
import "./BooksPage.css";

const BooksPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedGenre, setSelectedGenre] = useState('');

    const genres = useMemo(() => {
        const uniqueGenres = [...new Set(books.map(book => book.genre))];
        return uniqueGenres.sort();
    }, [])

    const filteredBooks = useMemo(() => {
        return books.filter(book => {
            const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) || book.author.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesGenre = selectedGenre === '' || book.genre === selectedGenre;
            return matchesSearch && matchesGenre;
        });
    }, [searchTerm, selectedGenre]);

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleGenreChange = (e) => {
        setSelectedGenre(e.target.value);
    };

    return (
        <div className="books-page">
            <div className="page-header">
                <h1>Notre collection de Livres</h1>
                <p>Découvrez {books.length} livres exceptionnels de notre bibliotheque</p>
            </div>

            {/* Filtres et recherche */}
            <div className="filters-section">
                <div className="search-container">
                    <input type="text" placeholder="Rechercher par titre ou auteur..." value={searchTerm} onChange={handleSearchChange} className="search-input" />
                </div>

                <div className="filter-container">
                    <select value={selectedGenre} onChange={handleGenreChange} className="genre-filter">
                        <option value="">
                            Tous les genres
                        </option>
                        {genres.map(genre => (
                            <option value={genre} key={genre}>
                                {genre}
                            </option>
                        ))}
                        
                    </select>
                </div>
            </div>

            {/* Résultats */}
            <div className="results-info">
                <p>
                    {filteredBooks.length === books.length ? `${books.length} livres affichés` : `${filteredBooks.length} livre(s) trouvé(s) sur ${books.length}`}
                </p>
            </div>

            {/* Grille des livres */}
            <div className="books-grid">
                {filteredBooks.length > 0 ? (
                    filteredBooks.map(book => (
                        <BookCard key={book.id} book={book} />
                    ))
                ) : (
                        <div className="no-results">
                            <p>Aucun livre ne correcpond à vos critçres de recherche.</p>
                            <button onClick={() => {
                                setSearchTerm('');
                                setSelectedGenre('');
                            }}
                            className="reset-filter">Reset les filtres</button>
                        </div>
                )}
            </div>
        </div>
    )
}

export default BooksPage;