import { useState } from "react";

function InlogStatus() {
    const [ingelogd, setIngelogd] = useState(false);

    return (
        <div>
            {ingelogd ? <p>Welkom terug!</p> : <p>Uitgelogd</p>}
            <button onClick={() => setIngelogd(!ingelogd)}>
                {ingelogd ? "Uitloggen" : "inloggen"}
            </button>
        </div>
    );
}

export default InlogStatus;