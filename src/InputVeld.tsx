import { useState } from "react";

function InputVeld() {
    const [input, setInput] = useState("");

    return (
        <div>
            <input
    value={input}
    onChange={(e) => setInput(e.target.value)}
/>
        <p>{input}</p>
        </div>
    );
}

export default InputVeld;