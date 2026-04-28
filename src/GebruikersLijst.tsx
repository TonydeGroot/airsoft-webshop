import { useState, useEffect } from "react";

function GebruikersLijst() {
    const [gebruikers, setGebruikers] = useState<any[]>([]);
    const [laden, setLaden] = useState(false);
    const [fout, setFout] = useState<string | null>(null);

    useEffect(() => {
        setLaden(true);
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((res) => res.json())
            .then((data) => {
                setGebruikers(data);
                setLaden(false);
            })
            .catch(() => {
                setFout("Er is iets misgegaan!");
                setLaden(false);
            });
    }, []);

    return (
        <div>
            {laden && <p>Laden...</p>}
            {fout && <p>{fout}</p>}
            <ul>
                {gebruikers.map((gebruiker: any) => (
                    <li key={gebruiker.id}>{gebruiker.name}</li>
                ))}
            </ul>
        </div>
    );
}

export default GebruikersLijst;