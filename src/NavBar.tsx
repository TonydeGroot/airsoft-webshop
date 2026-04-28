import { Link } from 'react-router-dom';
import { useCart } from './context/CartContext';

function NavBar() {
    const { cart } = useCart();

    return (
        <div>
            <nav>
                <Link to="/">Home</Link>
                <Link to="/producten">Producten</Link>
                <Link to="/contact">Contact</Link>
                <Link to="/winkelwagen">🛒 {cart.length}</Link>
                <Link to="/gebruikers">Gebruikers</Link>
                <Link to="/over">Over</Link>
                <Link to="/producttoevoegen">Product toevoegen</Link>
            </nav>
        </div>
    );
}

export default NavBar;