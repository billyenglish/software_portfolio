"use client";

type ButtonProps = {
    text: string;
}

export default function Button({
    text = "Button"
}:ButtonProps) {

    return (
        <button>
            {text}
        </button>
    );
};