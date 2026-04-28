import useFetch from '../hooks/useFetch';

function Gebruikers() {
    const { data, laden, fout } = useFetch("https://jsonplaceholder.typicode.com/users");

    return (
        <div>
            <h1>Gebruikers</h1>
            {laden && <p>Laden...</p>}
            {fout && <p>{fout}</p>}
            <ul>
                {data && data.map((gebruiker: any) => (
                    <li key={gebruiker.id}>{gebruiker.name}</li>
                ))}
            </ul>
        </div>
    );
}

export default Gebruikers;
