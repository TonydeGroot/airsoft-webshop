import { useNavigate } from 'react-router-dom';

function Home() {
    const navigate = useNavigate();

    return (
        <div>
            <h1>Welkom bij Airsoft Inventory</h1>
            <p>De beste airsoft uitrusting</p>
            <button onClick={() => navigate('/producten')}>
                Bekijk producten
            </button>
        </div>
    );
}

export default Home;