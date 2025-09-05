import React, {useState, useCallback, useEffect} from "react";
import { editorService } from "../services/api";
import './AuthorsPage.css'

const EditorsPage = () =>{
    const [editors, setEditors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [filteredEditors, setFilteredEditors] = useState([]);
    const [form, setForm] = useState({
        name: "",
        adress: "",
        createdDate: "",
    });
    const [editingld, setEditingld] = useState(null);

const loadEditors = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await editorService.getAll();
      setEditors(data);
    } catch (error) {
      setError("Erreur lors du chargement des auteurs");
    } finally {
      setLoading(false);
    }
  }, []);

    useEffect(() => {
      loadEditors();
    }, [loadEditors]);
  
      // filtrer les auteurs
      useEffect(() => {
        if (!searchTerm.trim()) {
          setFilteredEditors(editors);
        } else {
          setFilteredEditors(
            editors.filter(
              (a) =>
                a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                a.adress.toLowerCase().includes(searchTerm.toLowerCase()) ||
                a.createdDate.toLowerCase().includes(searchTerm.toLowerCase())
            )
          );
        }
      }, [editors, searchTerm]);

        // gérer le formulaire
        const handleChange = (e) => {
          setForm({ ...form, [e.target.name]: e.target.value });
        };
      
        const handleSubmit = async (e) => {
          e.preventDefault();
          try {
            if (editingld) {
              await editorService.update(editingld, form);
            } else {
              await editorService.create(form);
            }
            setForm({ firstName: "", lastName: "", country: "" });
            setEditingld(null);
            loadEditors();
          } catch (error) {
            setError("Erreur lors de la sauvegarde de l'auteur");
          }
        };
      
        const handleEdit = (author) => {
          setForm({
            name: author.name,
            adress: author.adress,
            createdDate: author.createdDate,
          });
          setEditingld(author.id);
        };
      
        const handleDelete = async (id) => {
          if (!window.confirm("Supprimer cet auteur ?")) {
            return;
          }
          try {
            await editorService.delete(id);
            loadEditors();
          } catch (error) {
            setError("Erreur lors de la suppression");
          }
        };

return (
    <div className="authors-page-container">
      <h2> Liste des auteurs</h2>
      <input
        type="text"
        placeholder="Rechercher un editeur..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-bar"
      />
      {error && <div className="error-message">{error}</div>}
      {loading ? (
        <div>Chargement...</div>
      ) : (
        <table className="authors-table">
          <thead>
            <tr>
              <th>Nom de l'éditeur</th>
              <th>Adresse</th>
              <th>Date de création de l'éditeur</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredEditors.map((editor) => (
              <tr key={editor.id}>
                <td>{editor.name}</td>
                <td>{editor.adress}</td>
                <td>{editor.createdDate}</td>
                <td>
                  <button
                    onClick={() => handleEdit(editor)}
                    className="btnedit"
                  >
                    ✏
                  </button>
                  <button
                    onClick={() => handleDelete(editor.id)}
                    className="btn-delete"
                  >
                    🗑
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <h3>{editingld ? "Modifier" : "Ajouter"} un éditeur</h3>
      <form onSubmit={handleSubmit} className="author-form">
        <input
          type="text"
          name="name"
          placeholder="Nom de l'éditeur"
          value={form.name}
          onChange={handleChange}
          require
        />
        <input
          type="text"
          name="adress"
          placeholder="Adresse de l'éditeur"
          value={form.adress}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="createdDate"
          placeholder="Date de création de l'éditeur"
          value={form.createdDate}
          onChange={handleChange}
        />
        <button type="submit" className="btn-save">
          {editingld ? "Enregistrer" : "Ajouter"}
        </button>
        {editingld && (
          <button
            type="button"
            onClick={() => {
              setForm({ name: "", adress: "", createdDate: "" });
              setEditingld(null);
            }}
            className="btncancel"
          >
            Annuler
          </button>
        )}
      </form>
    </div>
  );
}

export default EditorsPage;