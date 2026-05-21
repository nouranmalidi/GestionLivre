import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
// On importe bien la page !
import ListeLivres from './pages/ListeLivres'; 
import FormulaireLivre from './pages/FormulaireLivre';
import DetailLivre from './pages/DetailLIvre';

function App() {
  return (
    <BrowserRouter>
      <div>
        <nav style={{ padding: '10px', background: '#eee', marginBottom: '20px' }}>
          <Link to="/" style={{ marginRight: '15px' }}>📚 Ma Bibliothèque</Link>
          <Link to="/ajouter">➕ Ajouter un livre</Link>
        </nav>

        <Routes>
          {/* C'est cette ligne qui fait la magie ! */}
          <Route path="/" element={<ListeLivres />} />
          <Route path="/ajouter" element={<FormulaireLivre />} />
          {/* Route pour modifier un livre (avec un ID dans l'URL) */}
          <Route path="/modifier/:id" element={<FormulaireLivre />} />
          {/* Route pour voir les détails d'un livre */}
          <Route path="/livre/:id" element={<DetailLivre />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;