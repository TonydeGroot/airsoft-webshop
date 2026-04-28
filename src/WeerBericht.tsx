import { useState } from "react";

function WeerBericht() {
    const [weer, setWeer] = useState("zonnig");

    return (
        <div>
            <button onClick={() => setWeer("zonnig")}>Zonnig</button>
            <button onClick={() => setWeer("regenachtig")}>Regenachtig</button>
            <button onClick={() => setWeer("bewolkt")}>Bewolkt</button>

            {weer === "zonnig" && <p>☀️ Lekker weer vandaag!</p>}
            {weer === "regenachtig" && <p>🌧️ Neem een paraplu mee!</p>}
            {weer === "bewolkt" && <p>⛅ Beetje bewolkt vandaag.</p>}
        </div>
    );
}

export default WeerBericht;