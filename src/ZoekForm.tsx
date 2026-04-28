import { useState } from "react";

function ContactForm() {
    const [naam, setNaam] = useState("");
    const [email, setEmail] = useState("");
    const [verzonden, setVerzonden] = useState(false);

    function handleVerzend() {
        if (naam !== "" && email !== "") {
            setVerzonden(true);
        }
    }

    return (
        <div>
            <input value={naam} onChange={(e) => setNaam(e.target.value)} placeholder="Jouw naam" />
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Jouw email" />
            <button onClick={handleVerzend}>Verzend</button>
            {verzonden && <p>Bedankt {naam}, je bericht is verzonden!</p>}
        </div>
    );
}

export default ContactForm;