import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom'; 
import { createLivre, getLivreById, updateLivre } from '../services/api';
import styles from '../styles/FormulaireLivre.module.css'; // <-- Import du CSS

const FormulaireLivre = () => {
  const navigate = useNavigate();
  const { id } = useParams(); 

  const [livre, setLivre] = useState({
    titre: '',
    auteur: '',
    StatusPublication: 'Publié'
  });

  useEffect(() => {
    if (id) {
      getLivreById(id)
        .then(reponse => setLivre(reponse.data))
        .catch(erreur => console.error("Erreur :", erreur));
    }
  }, [id]);

  const handleChange = (e) => {
    setLivre({ ...livre, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        await updateLivre(id, livre);
      } else {
        await createLivre(livre);
      }
      navigate('/'); 
    } catch (erreur) {
      console.error("Erreur :", erreur);
    }
  };

  return (
    <div className={styles.container}>
      <h2>{id ? "✏️ Modifier le livre" : "➕ Ajouter un livre"}</h2>
      
      <form onSubmit={handleSubmit} className={styles.formulaire}>
        <div className={styles.inputGroup}>
          <label>Titre :</label>
          <input type="text" name="titre" value={livre.titre} onChange={handleChange} required className={styles.champ} />
        </div>
        <div className={styles.inputGroup}>
          <label>Auteur :</label>
          <input type="text" name="auteur" value={livre.auteur} onChange={handleChange} required className={styles.champ} />
        </div>
        <div className={styles.inputGroup}>
          <label>Statut :</label>
          <select name="StatusPublication" value={livre.StatusPublication} onChange={handleChange} className={styles.champ}>
            <option value="Publié">Publié</option>
            <option value="Non publié">Non publié</option>
          </select>
        </div>
        <button type="submit" className={`${styles.boutonEnregistrer} ${id ? styles.boutonModification : styles.boutonCreation}`}>
          {id ? "💾 Enregistrer les modifications" : "💾 Enregistrer le livre"}
        </button>
      </form>
    </div>
  );
};

export default FormulaireLivre;