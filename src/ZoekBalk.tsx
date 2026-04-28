import { useState } from "react";

function ZoekBalk() {
    const [tekst, setTekst] = useState("");

    return (
        <div>
            <input value={tekst} onChange={(e) => setTekst(e.target.value)} />
            <p>{tekst}</p>
            <button onClick={() => setTekst("")}>Wis</button>
        </div>
    );
}

export default ZoekBalk;