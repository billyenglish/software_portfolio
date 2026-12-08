"use client";

type ButtonType = {
    title: string;
}

export default function Button({
    title
}:ButtonType) {

    return (
        <button
            type="button"
            className="
                border
                w-40
                text-md
                tracking-tighter
                pt-1.5
                pb-1.5
                rounded-sm
                cursor-pointer
            "
        >
            {title}
        </button>
    );
};