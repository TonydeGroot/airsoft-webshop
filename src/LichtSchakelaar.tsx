import { useState } from "react";

function LichtSchakelaar() {
    const [off, setOff] = useState(false);

    return (
        <div>
            <p>{off ? "Licht is uit" : "Licht is aan"}</p>
            <button onClick={() => setOff(!off)}>+</button>
        </div>
    )
}

export default LichtSchakelaar;