// controllers/authentificationController.js (ou userController.js selon où tu l'as mis)
const db = require('../models'); 
const User = db.User; 

exports.registerUser = async (req, res) => {
    // 1. Récupération des données
    const emailUser = req.body.email;
    const passwordUser = req.body.psw;

    // 2. Validation des données d'entrée
    if (!emailUser || !passwordUser) {
        // On remplace res.render par res.status(400).json()
        return res.status(400).json({
            message: "Email et mot de passe sont requis."
        }); 
    }

    // 3. Bloc Try/Catch pour la création
    try {
        const user = {
            email: emailUser,
            password: passwordUser
        };

        // On attend que l'utilisateur soit créé en base
        const data = await User.create(user);

        // 4. Succès : on renvoie du JSON au lieu d'un res.redirect
        console.log('Utilisateur créé avec succès !');
        return res.status(201).json({ 
            message: "Utilisateur créé avec succès !", 
            user: data 
        });

    } catch (error) {
        // 5. Gestion des erreurs en JSON
        console.error('Erreur lors de la création :', error);
        return res.status(500).json({ 
            message: "Une erreur interne est survenue lors de l'inscription.",
            error: error.message 
        });
    }
};