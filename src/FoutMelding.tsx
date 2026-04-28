interface Props {
    bericht: string;
}

function FoutMelding({ bericht }: Props) {
    return <p style={{ color: "red" }}>{bericht}</p>;
}

export default FoutMelding;