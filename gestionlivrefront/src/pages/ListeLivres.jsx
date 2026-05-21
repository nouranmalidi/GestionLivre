import { useState, useEffect } from 'react'; // On importe les fonctions de l'API
import { Link } from 'react-router-dom'; // On importe les fonctions de l'API
import { getAllLivres, deleteLivre, searchLivreByTitre } from '../services/api'; // 1. On importe la fonction de recherche

// 1. On importe le fichier de style CSS
import styles from '../styles/ListeLivres.module.css';

// 2. On remplace la fonction ListeLivres 
const ListeLivres = () => {
  const [livres, setLivres] = useState([]);
  const [texteRecherche, setTexteRecherche] = useState("");

  const fetchLivres = async () => {
    try {
      const reponse = await getAllLivres();
      setLivres(reponse.data); 
    } catch (erreur) {
      console.error(erreur);
    }
  };

  useEffect(() => {
    fetchLivres();
  }, []);


  // 3. Nouvelle fonction pour lancer la recherche
  const lancerRecherche = async () => {
    if (texteRecherche.trim() === "") {
      fetchLivres(); 
      return;
    }
    try {
      const reponse = await searchLivreByTitre(texteRecherche);
      setLivres(reponse.data); 
    } catch (erreur) {
      console.error(erreur);
    }
  };

  const handleSupprimer = async (id) => {
    if (window.confirm("Es-tu sûr de vouloir supprimer ce livre ?")) {
      try {
        await deleteLivre(id);
        fetchLivres(); 
      } catch (erreur) {
        console.error(erreur);
      }
    }
  };

  return (
    // 2. On remplace les style={{...}} par className={styles.nomDeLaClasse}
    // 3. On affiche un message si aucun livre n'est trouvé, sinon on affiche la liste c'est une condition ternaire 
    // avec livre.length === 0 ? (affiche message) : (affiche la liste)
    <div className={styles.container}>
      <h2>📚 Ma Bibliothèque</h2>

      <div className={styles.searchBar}>
        <input 
          type="text" 
          placeholder="Rechercher un titre..." 
          value={texteRecherche} 
          onChange={(e) => setTexteRecherche(e.target.value)}
          className={styles.searchInput}
        />
        <button onClick={lancerRecherche} className={styles.boutonClassique}>
          🔍 Chercher
        </button>
        <button onClick={fetchLivres} className={styles.boutonClassique} style={{ marginLeft: '5px' }}>
          🔄 Réinitialiser
        </button>
      </div>
      
      
      {livres.length === 0 ? (
        <p>Aucun livre trouvé.</p>
      ) : (
        <ul className={styles.liste}>
          {livres.map((livre) => (
            <li key={livre.id} className={styles.carteLivre}>
              <h3 className={styles.titreLivre}>{livre.titre}</h3>
              <p><strong>Auteur :</strong> {livre.auteur}</p>
              <p><strong>Statut :</strong> {livre.StatusPublication}</p>

              <div className={styles.boutonsAction}>
                <Link to={`/livre/${livre.id}`}>
                  <button className={styles.boutonDetail}>👁️ Détails</button>
                </Link>
                
                <Link to={`/modifier/${livre.id}`}>
                  <button className={styles.boutonClassique}>✏️ Modifier</button>
                </Link>
                
                <button onClick={() => handleSupprimer(livre.id)} className={styles.boutonSupprimer}>
                  🗑️ Supprimer
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ListeLivres;