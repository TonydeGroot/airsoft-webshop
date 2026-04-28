import { useState, useEffect } from "react";

function WebshopProducten() {
    const [producten, setProducten] = useState([]);
    const [laden, setLaden] = useState(false);
    const [fout, setFout] = useState(null);
    const [zoekterm, setZoekterm] = useState("");
    const [gekozen, setGekozen] = useState(null);

    useEffect(() => {
        setLaden(true);
        fetch("https://jsonplaceholder.typicode.com/todos?_limit=10")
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

    const gefilterd = producten.filter((product) =>
        product.title.toLowerCase().includes(zoekterm.toLowerCase())
    );

    return (
        <div>
            <input
                value={zoekterm}
                onChange={(e) => setZoekterm(e.target.value)}
                placeholder="Zoek..."
            />
            {laden && <p>Laden...</p>}
            {fout && <p>{fout}</p>}
            <ul>
                {gefilterd.map((product) => (
                    <li key={product.id} onClick={() => setGekozen(product)}>
                        {product.title}
                    </li>
                ))}
            </ul>
            {gekozen && <p>Gekozen: {gekozen.title}</p>}
        </div>
    );
}

export default WebshopProducten;