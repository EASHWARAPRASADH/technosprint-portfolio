import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Tailwind merge utility
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

// Linear interpolation
export const lerp = (start: number, end: number, factor: number) => {
    return start + (end - start) * factor;
};

// Clamp a value between min and max
export const clamp = (val: number, min: number, max: number) => {
    return Math.min(Math.max(val, min), max);
};

// Map a value from one range to another
export const mapRange = (
    value: number,
    inMin: number,
    inMax: number,
    outMin: number,
    outMax: number
) => {
    return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
};
