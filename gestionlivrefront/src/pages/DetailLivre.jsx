import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getLivreById } from '../services/api';
import styles from '../styles/DetailLivre.module.css'; // <-- Import du CSS

const DetailLivre = () => {
  const { id } = useParams(); 
  const [livre, setLivre] = useState(null);

  useEffect(() => {
    const fetchLivre = async () => {
      try {
        const reponse = await getLivreById(id);
        setLivre(reponse.data);
      } catch (erreur) {
        console.error("Erreur :", erreur);
      }
    };
    fetchLivre();
  }, [id]);

  if (!livre) return <p>Chargement du livre...</p>;

  // On choisit la bonne classe CSS selon le statut
  const classeStatut = livre.StatusPublication === 'Publié' ? styles.statutPublie : styles.statutNonPublie;

  return (
    <div className={styles.container}>
      <h2>📖 Détails du livre</h2>
      
      <div className={styles.infos}>
        <p><strong>Identifiant (ID) :</strong> {livre.id}</p>
        <p><strong>Titre :</strong> {livre.titre}</p>
        <p><strong>Auteur :</strong> {livre.auteur}</p>
        <p><strong>Statut :</strong> <span className={classeStatut}>{livre.StatusPublication}</span></p>
      </div>

      <div>
        <Link to="/">
          <button className={styles.boutonRetour}>⬅️ Retour à la liste</button>
        </Link>
      </div>
    </div>
  );
};

export default DetailLivre;