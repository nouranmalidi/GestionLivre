const express = require("express");
const cors = require('cors'); // Indispensable ! Permets a react de contacter ce serveur sans se faire bloquer par les règles de sécurité du navigateur (CORS)
const app = express();





app.use(cors()); // Autorise React à contacter ce serveur
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public")); 

// On importe ton nouveau fichier de routes (doit etre en dessus de app.use json et urlencoded)
const livreRoutes = require('./route/livre.routes');

// On dit à Express que l'URL de base sera /api/livres
app.use('/api/livres', livreRoutes);



// On importe tes modèles
const db = require('./models');
const Livre = db.Livre;

// La synchronisation de ta base de données
db.sequelize.sync({ force: true }) // Attention : force: true supprime et recrée la table à chaque redémarrage (pratique pour tester, dangereux en production)
  .then(() => {
    console.log("Base de données synchronisée.");
    
    // --- C'EST ICI QU'ON AJOUTE LES LIGNES FACILEMENT ---
    
    // On insère plusieurs livres d'un coup dans la table 'livre'
    Livre.bulkCreate([
      {
        titre: "1984",
        auteur: "George Orwell",
        StatusPublication: "Publié"
      },
      {
        titre: "Le Petit Prince",
        auteur: "Antoine de Saint-Exupéry",
        StatusPublication: "Publié"
      },
      {
        titre: "Manuscrit inachevé",
        auteur: "Auteur Inconnu",
        StatusPublication: "Non publié"
      }
    ]).then(() => {
      console.log("Le ou les  livres ont été ajoutés avec succès !");
    }).catch(err => {
      console.error("Erreur lors de l'ajout des livres :", err);
    });
    
  })
  .catch((err) => {
    console.log("Erreur lors de la synchronisation : " + err.message);
  });







app.set("views", "./views"); 
app.set("view engine", "ejs"); 



module.exports = app;