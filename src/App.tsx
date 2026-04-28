import { Routes, Route } from 'react-router-dom';
import NavBar from './NavBar';
import Home from './pages/Home';
import Producten from './pages/Producten';
import Contact from './pages/Contact';
import NietGevonden from './pages/NietGevonden';
import Winkelwagen from './pages/WinkelWagen';
import Gebruikers from './pages/Gebruikers';
import Over from './pages/Over';
import ProductToevoegen from './pages/ProductToevoegen';

function App() {
    return (
        <div>
            <NavBar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/producten" element={<Producten />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/winkelwagen" element={<Winkelwagen />} />
                <Route path="/gebruikers" element={<Gebruikers />} />
                <Route path="/over" element={<Over />} />
                <Route path="/producttoevoegen" element={<ProductToevoegen />} />
                <Route path="*" element={<NietGevonden />} />
            </Routes>
        </div>
    );
}

export default App;