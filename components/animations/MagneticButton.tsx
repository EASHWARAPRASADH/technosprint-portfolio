"use client";

import React, { useRef, useCallback } from "react";
import { gsap } from "@/lib/gsap";
import { useStore } from "@/store/useStore";

interface MagneticButtonProps {
    children: React.ReactNode;
    strength?: number;
    className?: string;
    onClick?: () => void;
}

const MagneticButton: React.FC<MagneticButtonProps> = ({
    children,
    strength = 0.4,
    className = "",
    onClick,
}) => {
    const ref = useRef<HTMLButtonElement>(null);
    const setCursorType = useStore((state) => state.setCursorType);

    const handleMouseMove = useCallback(
        (e: React.MouseEvent<HTMLButtonElement>) => {
            if (!ref.current) return;
            const rect = ref.current.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(ref.current, {
                x: x * strength,
                y: y * strength,
                duration: 0.4,
                ease: "power2.out",
            });
        },
        [strength]
    );

    const handleMouseLeave = useCallback(() => {
        if (!ref.current) return;
        gsap.to(ref.current, {
            x: 0,
            y: 0,
            duration: 0.6,
            ease: "elastic.out(1, 0.3)",
        });
        setCursorType("default");
    }, [setCursorType]);

    const handleMouseEnter = useCallback(() => {
        setCursorType("hover");
    }, [setCursorType]);

    return (
        <button
            ref={ref}
            className={className}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onMouseEnter={handleMouseEnter}
            onClick={onClick}
        >
            {children}
        </button>
    );
};

export default MagneticButton;
