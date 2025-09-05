import React, { useState, useEffect, useCallback } from "react";
import { bookService, authorService, editorService } from '../../services/api';
import BookCard from './BookCard';
import SearchBar from '../common/SearchBar';
import LoadingSpinner from '../common/LoadingSpinner';
import './BookList.css';

const BookListAdvanced = ({ onEdit }) => {
    const [books, setBooks] = useState([]);
    const [authors, setAuthors] = useState([]);
    const [editors, setEditors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredBooks, setFilteredBooks] = useState([]);

    // charger les données de base
    useEffect(() => {
        loadInitialData();
    }, []);

    // filter les livres en temps réel
    useEffect(() => {
        filterBooks();
    }, [books, searchTerm]);

    const loadInitialData = async () => {
        try {
            setLoading(true);
            setError(null);

            // charger books et authors en paralleles
            const [booksData, AuthorsData, editorsData] = await Promise.all([
                bookService.getAll(),
                authorService.getAll(),
                editorService.getAll()
            ]);

            setBooks(booksData);
            setAuthors(AuthorsData);
            setEditors(editorsData)
        } catch (error) {
            setError('Erreur lors du chargement des données');
            console.error('Erreur: ', error);
        } finally {
            setLoading(false);
        }
    };

    const filterBooks = useCallback(() => {
        if (!searchTerm.trim()) {
            setFilteredBooks(books);
            return;
        }

        const filtered = books.filter(book =>
            book.title.toLowerCase().includes(searchTerm.toLowerCase()) || (book.description.toLowerCase().includes(searchTerm.toLowerCase()))
        );

        setFilteredBooks(filtered)
    }, [books, searchTerm]);

    const handleDeleteBook = async (bookId) => {
        if (!window.confirm('Etes vous sur de vouloir supprimer ce livre?')) {
            return;
        }
        try {
            // mise à jour optimiste de la liste de livre
            setBooks(prev => prev.filter(book => book.id !== bookId))
            
        } catch (error) {
            alert('Erreur lors de la suppression du livre');
            console.error('Erreur: ', error);
        }
    };

    const getAuthorInfo = (authorTri) => {
        const authorId = authorTri.split('/').pop();
        return authors.find(author => String(author.id) === String(authorId));
    };
    const getEditorInfo = (editorTri) => {
        const editorId = editorTri.split('/').pop();
        return editors.find(editor => String(editor.id) === String(editorId));
    };

    if (loading) {
        return <LoadingSpinner message="Chargement de la bibliotheque..." />
    }

    if (error) {
        return (
            <div className="error-container">
                <p className="error-message">{error}</p>
                <button onClick={loadInitialData} className="retry-btn">Ressayer</button>
            </div>
        );
    }

    return (
        <div className="book-list-container">
            <div className="book-list-header">
                <h2>Notre collection de livre</h2>
                <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Recherche d'un livre" />
                <p className="book-count">
                    {filterBooks.length} livre{filterBooks.length > 1? "s": ""}{searchTerm && `trouvé${filteredBooks.length > 1? 's' : ''} pour "${searchTerm}"`}
                </p>
            </div>
            {filteredBooks.length === 0 ? (
                <div className="empty-state">
                    {searchTerm ? (
                        <p>Aucun livre trouvé pour"{searchTerm}"</p>) : (<p>Aucun livre dans labibliothèque</p>)
                    }
                </div>) : (
                    <div className="books-grid">
                        {filteredBooks.map(book => {
                            const authorInfo = getAuthorInfo(book.author);
                            return (<BookCard key= {book.id} book = {{ ...book, authorInfo }}onEdit={onEdit}onDelete={handleDeleteBook}/>
                            );
                        })}
                </div>
            )}
        </div>
    );
}
export default BookListAdvanced;