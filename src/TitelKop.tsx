interface Props {
    titel: string;
}

function TitelKop({ titel }: Props) {
    return <h1>{titel}</h1>;
}

export default TitelKop;