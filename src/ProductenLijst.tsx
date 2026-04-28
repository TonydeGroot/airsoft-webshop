import { useState, useEffect } from "react";
import ProductItem from "./ProductItem";
import LaadIndicator from "./LaadIndicator";
import TitelKop from "./TitelKop";
import FoutMelding from "./FoutMelding";

function ProductenLijst() {
    const [producten, setProducten] = useState([]);
    const [laden, setLaden] = useState(false);
    const [fout, setFout] = useState(null);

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
            <TitelKop titel="Airsoft Producten" />
            {laden && <LaadIndicator />}
            {fout && <FoutMelding bericht={fout} />}
            <ul>
                {producten.map((product) => (
                    <ProductItem
                        key={product.id}
                        titel={product.title
                        }
                        onClick={() => alert(product.title)}
                    />
                ))}
            </ul>
        </div>
    );
}

export default ProductenLijst;