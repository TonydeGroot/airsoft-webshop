import { useState, useEffect } from "react";

function ProductenLijst() {
    const [producten, setProducten] = useState<any[]>([]);
    const [laden, setLaden] = useState(false);

    useEffect(() => {
        setLaden(true);
        fetch("https://jsonplaceholder.typicode.com/todos?_limit=5")
            .then((res) => res.json())
            .then((data) => {
                setProducten(data);
                setLaden(false);
            });
    }, []);

    return (
        <div>
            {laden && <p>Laden...</p>}
            <ul>
                {producten.map((product: any) => (
                    <li key={product.id}>{product.title}</li>
                ))}
            </ul>
        </div>
    );
}

export default ProductenLijst;