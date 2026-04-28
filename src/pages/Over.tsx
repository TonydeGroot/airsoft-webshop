import { useNavigate } from 'react-router-dom';

function Ons() {
    const navigate = useNavigate();

    return (
        <div>
<h1>Over Airsoft Inventory</h1>
<p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. </p>
<button onClick={() => navigate('/')}>Terug naar home</button>
</div>
    );
}

export default Ons;