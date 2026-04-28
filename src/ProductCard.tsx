interface Props {
    name: string; 
    price: number 
    beschrijving: string;
}

function ProductCard({ name, price, beschrijving }: Props) {
    return (
        <li>
            <span>{name}</span>
            <span>€{price}</span>
             <span>{beschrijving}</span>
        </li>
    );
}

export default ProductCard;
