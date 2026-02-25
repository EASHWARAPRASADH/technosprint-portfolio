"use client";

import React, { useRef, useCallback, useEffect } from "react";

interface ScrambleTextProps {
    text: string;
    trigger?: "hover" | "auto";
    className?: string;
}

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

const ScrambleText: React.FC<ScrambleTextProps> = ({
    text,
    trigger = "hover",
    className = "",
}) => {
    const ref = useRef<HTMLSpanElement>(null);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);
    const iterationRef = useRef(0);

    const scramble = useCallback(() => {
        if (!ref.current) return;

        iterationRef.current = 0;

        if (intervalRef.current) clearInterval(intervalRef.current);

        intervalRef.current = setInterval(() => {
            if (!ref.current) return;

            ref.current.innerText = text
                .split("")
                .map((char, index) => {
                    if (char === " ") return " ";
                    if (index < iterationRef.current) return text[index];
                    return CHARS[Math.floor(Math.random() * CHARS.length)];
                })
                .join("");

            iterationRef.current += 1 / 3;

            if (iterationRef.current >= text.length) {
                if (intervalRef.current) clearInterval(intervalRef.current);
                if (ref.current) ref.current.innerText = text;
            }
        }, 30);
    }, [text]);

    useEffect(() => {
        if (trigger === "auto") {
            const timeout = setTimeout(scramble, 300);
            return () => clearTimeout(timeout);
        }
    }, [trigger, scramble]);

    useEffect(() => {
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, []);

    return (
        <span
            ref={ref}
            className={className}
            onMouseEnter={trigger === "hover" ? scramble : undefined}
        >
            {text}
        </span>
    );
};

export default ScrambleText;
