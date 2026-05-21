// controllers/livre.controller.js
const db = require('../models'); 
const Livre = db.Livre; // On utilise bien la table Livre !
const { Op } = require("sequelize"); //Pour rechercher une chaine de caractère 



// Récupérer tous les livres
exports.findAll = async (req, res) => {
    try {
        const data = await Livre.findAll();
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la récupération des livres.", error });
    }
};

// Récupérer un seul livre par son ID
exports.findOne = async (req, res) => {
    const idLivre = req.params.id;
    try {
        const data = await Livre.findByPk(idLivre);
        if (data) {
            res.json(data);
        } else {
            res.status(404).json({ message: "Livre introuvable." });
        }
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur.", error });
    }
};

// Créer un livre
exports.create = async (req, res) => {
    try {
        const nouveauLivre = {
            titre: req.body.titre,
            auteur: req.body.auteur,
            StatusPublication: req.body.StatusPublication
        };
        const data = await Livre.create(nouveauLivre);
        res.status(201).json({ message: "Livre ajouté !", livre: data });
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de l'ajout.", error });
    }
};


// Mettre à jour un livre (PUT)
exports.update = async (req, res) => {
    const idLivre = req.params.id; // On récupère l'ID dans l'URL

    // Ajoute cette ligne pour voir ce que Postman envoie vraiment :
    console.log("Données reçues pour modification :", req.body);

    try {
        // Sequelize met à jour avec les données envoyées dans req.body
        const num = await Livre.update(req.body, {
            where: { id: idLivre }
        });

       if (num[0] === 1 || num[0] > 0) {
    res.json({ message: "Le livre a été mis à jour avec succès." });
} else {
    res.status(404).json({ message: `Impossible de modifier le livre n°${idLivre}.` });
}
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la mise à jour.", error: error.message });
    }
};

// Supprimer un livre (DELETE)
exports.delete = async (req, res) => {
    const idLivre = req.params.id;

    try {
        // Sequelize détruit la ligne correspondante
        const num = await Livre.destroy({
            where: { id: idLivre }
        });

        if (num[0] === 1 || num[0] > 0) {
    res.json({ message: "Le livre a été mis à jour avec succès." });
} else {
    res.status(404).json({ message: `Impossible de modifier le livre n°${idLivre}.` });
}
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la suppression.", error: error.message });
    }
};

// Rechercher un livre par son titre
exports.findByTitre = async (req, res) => {
    const titreRecherche = req.params.titre;

    try {
        const data = await Livre.findAll({
            where: {
                titre: { [Op.like]: `%${titreRecherche}%` } // Le % permet de chercher le mot n'importe où dans le titre
            }
        });
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la recherche.", error });
    }
};