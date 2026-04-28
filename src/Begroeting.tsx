import { useState, useEffect } from "react";

function Begroeting() {
    const [bericht, setBericht] = useState<string>("");

    useEffect(() => {
        setBericht("Welkom bij Airsoft Inventory!");
    }, []);

    return (
        <div>
            <p>{bericht}</p>
        </div>
    );
}

export default Begroeting;
