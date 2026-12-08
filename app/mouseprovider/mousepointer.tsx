"use client";
import { useContext } from "react";
import { MouseContext } from "./mousecontext"

export default function MousePointer() {

    const position = useContext(MouseContext);

    if (position === null) return null;

    return (
        <div
            className="pointer-events-none fixed left-0 top-0 z-[9999] h-3 w-3 rounded-full bg-black"
            style={{
                transform: `translate(${position.x}px, ${position.y}px) translate(-50%, -50%)`
            }}
        >
        </div>
    )
}