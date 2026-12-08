"use client";
import { ReactNode } from "react";
import { MouseContext } from "./mousecontext";
import useMousePosition from "./mouseposition";


export default function MouseProvider({ children }:{ children: ReactNode}) {

    const position = useMousePosition();

    return (
        <MouseContext.Provider value={position}>
            <div>
                {children}
            </div>
        </MouseContext.Provider>
    )
}