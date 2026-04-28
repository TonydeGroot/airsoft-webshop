import { useState } from "react";

function ProductToevoegen() {
    const [naam, setNaam] = useState("");
    const [prijs, setPrijs] = useState("");
    const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

    async function handleVerzend() {
        await fetch(`${API_URL}/producten`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ naam, prijs: Number(prijs) })
});
        setNaam("");
        setPrijs("");
    }

    return (
        <div>
            <h1>Product toevoegen</h1>
            <input value={naam} onChange={(e) => setNaam(e.target.value)} placeholder="Naam" />
            <input value={prijs} onChange={(e) => setPrijs(e.target.value)} placeholder="Prijs" />
            <button onClick={handleVerzend}>Toevoegen</button>
        </div>
    );
}

export default ProductToevoegen;