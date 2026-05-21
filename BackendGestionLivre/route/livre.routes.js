// route/livre.routes.js
const express = require("express");
const router = express.Router();
const livreController = require("../controllers/livre.controller");

// On appelle les fonctions de notre NOUVEAU controller
// Récupérer tous les livres (GET)
router.get("/", livreController.findAll);
router.get("/:id", livreController.findOne);
// Ajouter un livre (POST)
router.post("/", livreController.create);
// Modifier un livre (PUT)
router.put("/:id", livreController.update);

// Supprimer un livre (DELETE)
router.delete("/:id", livreController.delete);

// Rechercher par titre
router.get("/recherche/:titre", livreController.findByTitre);

module.exports = router;