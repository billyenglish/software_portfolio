"use client";
import { useState, useEffect } from "react";

export default function MousePosition() {

    const [mousePostion, setMousePostion] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMousePosition = (e: MouseEvent) => {
            setMousePostion({
                    x: e.clientX,
                    y: e.clientY,
                })
            }

        window.addEventListener('mousemove', handleMousePosition);

        return () => window.removeEventListener('mousemove', handleMousePosition);


    }, []);

    return mousePostion;
};