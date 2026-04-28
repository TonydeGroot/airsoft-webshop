import { useState } from "react";

function KleurWisselaar() {
    const [kleur, setKleur] = useState("rood");

    return (
        <div>
            <p>Huidige kleur: {kleur}</p>
            <button onClick={() => setKleur("Rood")}>Rood</button>
            <button onClick={() => setKleur("Blauw")}>Blauw</button>
            <button onClick={() => setKleur("Groen")}>Groen</button>
        </div>
    );
}

export default KleurWisselaar;