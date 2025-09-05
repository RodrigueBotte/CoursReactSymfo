import React, { useEffect, useState } from "react";
import { bookService, authorService, editorService } from "../../services/api";
import "./BookForm.css";

const BookForm = ({ bookId = null, onSave, onCancel }) => {
  const [book, setBook] = useState({
    title: "",
    description: "",
    pages: "",
    image: "",
    author: "",
  });
  const [authors, setAuthors] = useState([]);
  const [editors, setEditors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadAuthors();
    if (bookId) {
      loadBook(bookId);
    }
  }, [bookId]);

  useEffect(() => {
    loadEditors();
    if (bookId) {
      loadBook(bookId);
    }
  }, [bookId]);

  const loadAuthors = async () => {
    try {
      const authorsData = await authorService.getAll();
      setAuthors(authorsData);
    } catch (error) {
      console.error("Erreur lors du chargement des auteurs", error);
    }
  };

  const loadEditors = async () => {
    try {
      const EditorsData = await editorService.getAll();
      setEditors(EditorsData);
    } catch (error) {
      console.error("Erreur lors du chargement des auteurs", error);
    }
  };

  const loadBook = async (id) => {
    try {
      const bookData = await bookService.getById(id);
      setBook({
        title: bookData.title,
        description: bookData.description || "",
        pages: bookData.pages,
        image: bookData.image || "",
        author: bookData.author["@id"] || bookData.author,
        editor: bookData.editor["@id"] || bookData.editor,
      });
    } catch (error) {
      setError("Erreur lors du chargement du livre");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBook((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // validation simple
    if (!book.title.trim() || !book.author || book.pages) {
      setError("Veuillez remplir tous les champs");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const bookData = {
        ...book,
        pages: parseInt(book.pages),
        // on s'assure que l'auteur est au format IRI
        author: book.author.startsWith("/api/authors/")
          ? book.author
          : `/api/author/${book.author}`,
      };

      let savedBook;
      if (bookId) {
        savedBook = await bookService.update(bookId, bookData);
      } else {
        savedBook = await bookService.create(bookData);
      }

      if (onSave) {
        onSave(savedBook);
      }
    } catch (error) {
      setError("Erreur lors de la sauevagrde du livre");
      console.error("Erreur: ", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="book-form-container">
      <h3>{bookId ? "Modifier le livre" : "Ajouter un nouveau livre"}</h3>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit} className="book-form">
        <div className="form-group">
          <label htmlFor="title">Titre</label>
          <input
            type="text"
            name="title"
            id="title"
            value={book.title}
            onChange={handleInputChange}
            placeholder="Titre du livre"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="author">Auteur *</label>
          <select
            type="text"
            name="author"
            id="author"
            value={book.author}
            onChange={handleInputChange}
            required
          >
            <option value="">Selectionner un auteur</option>
            {authors.map((author) => (
              <option value={`/api/authors/${author.id}`} key={author.id}>
                {author.firstName} {author.lastName}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="pages">Nombre de pages *</label>
          <input
            type="number"
            name="pages"
            id="pages"
            value={book.pages}
            onChange={handleInputChange}
            placeholder="Nombre de pages"
            min="1"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="image">URL de l'image</label>
          <input
            type="url"
            name="image"
            id="image"
            value={book.image}
            onChange={handleInputChange}
            placeholder="https://exemple.com/image.jpg"
          />
              </div>
              <div className="form-group">
                  <label htmlFor="description">Description</label>
                  <textarea name="description" id="description" value={book.description} onChange={handleInputChange} placeholder="Description du livre" rows='4' ></textarea>
              </div>

              <div className="form-actions">
                  <button className="btn btn-cancel" type="button" onClick={onCancel} disabled={loading}>
                      Annuler
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                      {loading? 'Sauvegarde...' : (bookId? 'Modifier' : 'Créer')}
                  </button>
              </div>
      </form>
    </div>
  );
};
export default BookForm;