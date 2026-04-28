interface Props {
    titel: string;
    onClick: () => void;
}

function ProductItem({ titel, onClick }: Props) {
    return (
        <li onClick={onClick} style={{ cursor: "pointer" }}>
            {titel}
        </li>
    );
}

export default ProductItem;