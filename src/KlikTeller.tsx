import { useState } from "react";

function KlikTeller() {
    // ALLE useState bovenaan
    const [teller, setTeller] = useState(0);
    const [hoverTekst, setHoverTekst] = useState("");

    // FUNCTIES hier
    function handleClick() {
        setTeller(teller + 1);
    }

    // RETURN onderaan
    return (
        <div>
            <p>Aantal kliks: {teller}</p>
          <button 
    onClick={handleClick}
    onMouseEnter={() => setHoverTekst("Je hoverde over de knop!")}
    onMouseLeave={() => setHoverTekst("")}
>
    Klik mij!
</button>
            <p>{hoverTekst}</p>
        </div>
    );
}

export default KlikTeller;