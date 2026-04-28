import { useCart } from '../context/CartContext';

function Winkelwagen() {
    const { cart, removeFromCart } = useCart();

    return (
        <div>
            <h1>Winkelwagen</h1>
            {cart.length === 0 ? <p>Je winkelwagen is leeg</p> : null}
            <ul>
                {cart.map((item: any, index: number) => (
                    <li key={index}>
                        {item.title}
                        <button onClick={() => removeFromCart(index)}>❌</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Winkelwagen;