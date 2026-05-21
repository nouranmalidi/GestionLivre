/**
 * Le fichier myserver.js a pour mission de créer le serveur de l'application
 */
const http = require('http');
const app = require('./app');
const db = require('./models');

const serveur = http.createServer(app);
const numeroPort = 3002;

async function demarrerProjet() {
    try {
        console.log("Modèles détectés par Sequelize :", Object.keys(db));

        await db.sequelize.authenticate();
        console.log('✅ Connexion MySQL réussie !');
        
        await db.sequelize.sync({ force: true });
        console.log('✅ Tables synchronisées avec succès !');

        serveur.listen(numeroPort, () => {
            console.log("🚀 Le serveur NodeMVS est à l'écoute sur le port", numeroPort);
        });

    } catch (error) {
        console.error('❌ Erreur fatale au démarrage :', error);
    }
}

demarrerProjet();