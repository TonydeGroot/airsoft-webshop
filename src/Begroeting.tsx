import { useState, useEffect } from "react";

function ProductenLijst() {
    const [producten, setProducten] = useState([]);
    const [laden, setLaden] = useState(false);

    useEffect(() => {
        setLaden(true);
        setTimeout(() => {
            setProducten([
                { id: 1, naam: "M4 Rifle", prijs: 249 },
                { id: 2, naam: "Glock 17", prijs: 89 },
                { id: 3, naam: "Sniper Rifle", prijs: 349 },
            ]);
            setLaden(false);
        }, 1500);
    }, []);

    return (
        <div>
            {laden && <p>Producten laden...</p>}
            <ul>
                {producten.map((product) => (
                    <li key={product.id}>{product.naam} - €{product.prijs}</li>
                ))}
            </ul>
        </div>
    );
}

export default ProductenLijst;
