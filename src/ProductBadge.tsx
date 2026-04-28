interface Props {
   label: string;
}

function ProductBadge({ label }: Props) {
    return (
        <li>
            <span>{label}</span>
        </li>
    );
}

export default ProductBadge;
