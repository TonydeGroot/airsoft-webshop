import { useState } from "react";

function ProductLijst() {
    const producten = [
        { id: 1, naam: "M4 Rifle", prijs: 249 },
        { id: 2, naam: "Glock 17", prijs: 89 },
        { id: 3, naam: "Sniper Rifle", prijs: 349 },
        { id: 4, naam: "Pistol M9", prijs: 149 },
    ];

    const [toonAlleen, setToonAlleen] = useState(false);

    const zichtbaar = toonAlleen 
        ? producten.filter((product) => product.prijs < 200)
        : producten;

    return (
        <div>
            <button onClick={() => setToonAlleen(!toonAlleen)}>
                {toonAlleen ? "Toon alles" : "Toon alleen goedkoop"}
            </button>
            <ul>
                {zichtbaar.map((product) => (
                    <li key={product.id}>{product.naam} - €{product.prijs}</li>
                ))}
            </ul>
        </div>
    );
}

export default ProductLijst;