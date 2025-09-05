import React, { useState, useMemo } from "react";
import AuthorCard from "../components/cards/AuthorCard";
import { authors } from "../data/authors";
import { books } from "../data/books";
import "./AuthorsPage.css";

const AuthorsPage = () => {
    const [sortBy, setSortBy] = useState('lastName');
    const [filterByCountry, setFilterByCountry] = useState('');

    // récupération des pays uniques pour le filtre
    const countries = useMemo(() => {
        const uniqueCountries = [...new Set(authors.map(author => author.country))];
        return uniqueCountries.sort();
    }, []);

    // fonftion pour compter les livres par auteur
    const getBookCountByAuthor = (authorName) => {
        return books.filter(book =>
            book.author.includes(authorName.split('')[0]) || book.author.includes(authorName.split('')[1])
        ).length;
    };

    // Tri et filtrage des auteurs
    const sortedAndFilteredAuthors = useMemo(() => {
        let result = [...authors];

        // filtre par pays
        if (filterByCountry) {
            result = result.filter(author => author.country === filterByCountry);
        }

        // Tri
        result.sort((a, b) => {
            switch (sortBy) {
                case "firstName":
                    return a.firstName.localeCompare(b.firstName);

                case "lastName":
                    return a.lastName.localeCompare(b.lastName);
                case "country":
                    return a.country.localeCompare(b.country);
                case "age":
                    return a.age.localeCompare(b.age);

                default:
                    return a.lastName.localeCompare(b.lastName);
            }
        });
        return result;
    }, [sortBy, filterByCountry])

    return (
        <div className="authors-page">
            <div className="page-header">
                <h1>Nos auteurs</h1>
                <p>Découvrez les {authors.length} auteurs de notre collection</p>
            </div>

            {/* controle de tri et filtrage */}
            <div className="controls-section">
                <div className="sort-container">
                    <label htmlFor="sort-selected">Trier par :</label>
                    <select id="sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="sort-select">
                        <option value="firstName">Nom de famille</option>
                        <option value="lastName">Prénom</option>
                        <option value="country">Pays</option>
                        <option value="age">Age</option>
                    </select>
                </div>

                <div className="filter-country">
                    <label htmlFor="country-filter">Filtrer par pays :</label>
                    <select id="country-filter" value={filterByCountry} onChange={(e) => setFilterByCountry(e.target.value)} className="country-filter">
                        <option value="">Tous les pays</option>
                        {countries.map(country => (
                            <option value={country} key={country}>{ country}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Stat rapides */}
            <div className="authors-stats">
                <div className="stat">
                    <span className="stat-number">{sortedAndFilteredAuthors.length}</span>
                    <span className="stat-label">auteur(s) affiché(s)</span>
                </div>
                <div className="stat">
                    <span className="stat-number">{ countries.length}</span>
                    <span className="stat-label">pays représentés</span>
                </div>
            </div>

            {/* Grilles des auteurs  */}
            <div className="authors-grid">
                {sortedAndFilteredAuthors.map(author => {
                    const fullName = `${author.firstName} ${author.lastName}`;
                    const bookCount = getBookCountByAuthor(fullName);

                    return (
                        <div className="author-card-container" key={author.id}>
                            <AuthorCard author={author} />
                            <div className="author-book-count">
                                {bookCount > 0 && (
                                    <p className="book-count-info">
                                        {bookCount} livre(s) dans notre collection
                                    </p>
                                )}
                            </div>
                        </div>
                    )
                })}
            </div>

            {sortedAndFilteredAuthors.length === 0 && (
                <div className="no-results">
                    <p>Aucun auteur ne correspond à vos critères.</p>
                    <button onClick={() => setFilterByCountry('')} className="reset-filter">
                        Reset le filtre
                    </button>
                </div>
            )}
        </div>
    )
}

export default AuthorsPage;