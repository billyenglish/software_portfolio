"use client";
import { createContext } from "react";

type MousePosition = {
    x: number;
    y: number;
};

export const MouseContext = createContext<MousePosition | null>(null);