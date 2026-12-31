"use client";

export default function HandWrittenArrow() {

    return (
        <svg
            viewBox="0 0 100 100"
            fill="none"
            className="w-24 h-24"
            aria-hidden="true"
        >
            <path
                d="M15 10 C90 10 95 65 25 85"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
            />

            <path
                d="M35 67 L25 85 L46 88"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
};