interface Props {
    name: string; 
}

function UserGreeting({ name }: Props) {
    return (
        <li>
            <p>Welkom, {name}!</p>
        </li>
    );
}

export default UserGreeting;
