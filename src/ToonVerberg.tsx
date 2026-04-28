import { useState } from "react";

function ToonVerberg() {
    const [zichtbaar, setZichtbaar] = useState(false);

    return (
        <div>
            <button onClick={() => setZichtbaar(!zichtbaar)}>
                Toon / Verberg
            </button>
            {zichtbaar && <p>Ik ben zichtbaar!</p>}
        </div>
    );
}

export default ToonVerberg;