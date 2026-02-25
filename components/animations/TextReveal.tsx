"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useStore } from "@/store/useStore";
// We'll use Splitting.js for actual text splitting visually
import "splitting/dist/splitting.css";
import "splitting/dist/splitting-cells.css";
// import Splitting dynamically or securely
import Splitting from "splitting";

interface TextRevealProps {
    children: React.ReactNode;
    delay?: number;
    type?: "words" | "lines";
    className?: string;
}

const TextReveal: React.FC<TextRevealProps> = ({
    children,
    delay = 0,
    type = "lines",
    className = "",
}) => {
    const isLoaded = useStore((state) => state.isLoaded);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!isLoaded || !containerRef.current) return;

        // Use splitting.js as a free alternative to SplitText
        const target = containerRef.current;
        Splitting({ target, by: type });

        // Splitting outputs .word elements we can animate
        const items = target.querySelectorAll(".word");

        gsap.fromTo(
            items,
            { y: 110, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                stagger: 0.05,
                ease: "power3.out",
                duration: 1.2,
                delay,
                scrollTrigger: {
                    trigger: target,
                    start: "top 85%",
                },
            }
        );

        return () => {
            ScrollTrigger.getAll().forEach((trigger) => {
                if (trigger.vars.trigger === target) {
                    trigger.kill();
                }
            });
        };
    }, [isLoaded, delay, type]);

    return (
        <div
            ref={containerRef}
            className={`overflow-hidden ${className}`}
            style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)" }}
        >
            {children}
        </div>
    );
};

export default TextReveal;
