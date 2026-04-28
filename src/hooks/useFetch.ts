import { useState, useEffect } from "react";

function useFetch(url: string) {
    const [data, setData] = useState<any>(null);
    const [laden, setLaden] = useState(false);
    const [fout, setFout] = useState<string | null>(null);

    useEffect(() => {
        setLaden(true);
        fetch(url)
            .then((res) => res.json())
            .then((data) => {
                setData(data);
                setLaden(false);
            })
            .catch(() => {
                setFout("Er is iets misgegaan!");
                setLaden(false);
            });
    }, [url]);

    return { data, laden, fout };
}

export default useFetch;