import { useState } from "react";

function BestelForm() {
    const [naam, setNaam] = useState("");
    const [adres, setAdres] = useState("");
    const [product, setProduct] = useState("M4 Rifle");
    const [besteld, setBesteld] = useState(false);

    function handleBestel() {
        if (naam !== "" && adres !== "") {
            setBesteld(true);
        }
    }

    return (
        <div>
            <input value={naam} onChange={(e) => setNaam(e.target.value)} placeholder="Jouw naam" />
            <input value={adres} onChange={(e) => setAdres(e.target.value)} placeholder="Jouw adres" />
            <select value={product} onChange={(e) => setProduct(e.target.value)}>
                <option>M4 Rifle</option>
                <option>Glock 17</option>
                <option>Sniper Rifle</option>
            </select>
            <button onClick={handleBestel}>Bestel</button>
            {besteld && <p>{naam} bestelde een {product}, wordt bezorgd op {adres}!</p>}
        </div>
    );
}

export default BestelForm;