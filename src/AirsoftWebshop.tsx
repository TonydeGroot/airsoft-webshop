import { useState, useEffect } from "react";
import TitelKop from "./TitelKop";
import LaadIndicator from "./LaadIndicator";
import FoutMelding from "./FoutMelding";
import ProductItem from "./ProductItem";
import { useCart } from "./context/CartContext";

function AirsoftWebshop() {
    const [producten, setProducten] = useState([]);
    const [laden, setLaden] = useState(false);
    const [fout, setFout] = useState<string | null>(null);
    const { addToCart } = useCart();
    const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

    useEffect(() => {
        setLaden(true);
        fetch(`${API_URL}/producten`)
            .then((res) => res.json())
            .then((data) => {
                setProducten(data);
                setLaden(false);
            })
            .catch(() => {
                setFout("Er is iets misgegaan!");
                setLaden(false);
            });
    }, []);

    return (
        <div>
            <TitelKop titel="Airsoft Webshop" />
            {laden && <LaadIndicator />}
            {fout && <FoutMelding bericht={fout} />}
            <ul>
                {producten.map((product: any) => (
                    <ProductItem
                        key={product.id}
                        titel={product.naam}
                        onClick={() => addToCart(product)}
                    />
                ))}
            </ul>
        </div>
    );
}
export default AirsoftWebshop;