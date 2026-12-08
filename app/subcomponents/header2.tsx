type HeaderType = {
    title: string;
}

export default function Header2({ title }:HeaderType) {

    return (
        <h2 className="text-4xl font-semibold tracking-tight">
            {title}
        </h2>
    );
};