// src/services/api.js
import axios from 'axios';

// On configure Axios pour qu'il pointe vers ton backend
const api = axios.create({
  baseURL: 'http://localhost:3002/api/livres', 
});

// 1. Récupérer tous les livres
export const getAllLivres = () => {
  return api.get('/');
};

// 2. Récupérer UN SEUL livre par son ID
export const getLivreById = (id) => {
  return api.get(`/${id}`);
};

// 3. Créer un nouveau livre
export const createLivre = (data) => {
  return api.post('/', data);
};

// 4. Mettre à jour un livre
export const updateLivre = (id, data) => {
  return api.put(`/${id}`, data);
};

// 5. Supprimer un livre
export const deleteLivre = (id) => {
  return api.delete(`/${id}`);
};

// 6. Rechercher par titre
export const searchLivreByTitre = (titre) => {
  return api.get(`/recherche/${titre}`);
};

export default api;