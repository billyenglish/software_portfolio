type HeaderTitle = {
    title: string;
}

export default function Header3({ title }:HeaderTitle) {

    return (
        <h3
            className="
                text-3xl
                tracking-tight
                font-extralight
            "
        >
            {title}
        </h3>
    );
};