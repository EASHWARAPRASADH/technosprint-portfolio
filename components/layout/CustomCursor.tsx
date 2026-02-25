"use client";

import React, { useRef, useEffect, useCallback } from "react";
import { useStore } from "@/store/useStore";
import { lerp } from "@/lib/utils";

const CustomCursor: React.FC = () => {
    const dotRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);
    const cursorType = useStore((state) => state.cursorType);
    const setCursorType = useStore((state) => state.setCursorType);

    const mousePos = useRef({ x: 0, y: 0 });
    const ringPos = useRef({ x: 0, y: 0 });

    const handleMouseMove = useCallback((e: MouseEvent) => {
        mousePos.current = { x: e.clientX, y: e.clientY };
    }, []);

    useEffect(() => {
        window.addEventListener("mousemove", handleMouseMove);

        // Add hover detection to interactive elements
        const addListeners = () => {
            const links = document.querySelectorAll("a, button");
            links.forEach((el) => {
                el.addEventListener("mouseenter", () => setCursorType("hover"));
                el.addEventListener("mouseleave", () => setCursorType("default"));
            });
        };

        // Run after a short delay to let DOM settle
        const timeout = setTimeout(addListeners, 1000);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            clearTimeout(timeout);
        };
    }, [handleMouseMove, setCursorType]);

    useEffect(() => {
        let rafId: number;

        const animate = () => {
            // Lerp ring position
            ringPos.current.x = lerp(ringPos.current.x, mousePos.current.x, 0.1);
            ringPos.current.y = lerp(ringPos.current.y, mousePos.current.y, 0.1);

            // Apply transforms
            if (dotRef.current) {
                dotRef.current.style.transform = `translate(${mousePos.current.x - 4}px, ${mousePos.current.y - 4}px)`;
            }
            if (ringRef.current) {
                ringRef.current.style.transform = `translate(${ringPos.current.x - 20}px, ${ringPos.current.y - 20}px)`;
            }

            rafId = requestAnimationFrame(animate);
        };

        rafId = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(rafId);
    }, []);

    const getCursorStyles = () => {
        switch (cursorType) {
            case "hover":
                return {
                    ring: "w-[60px] h-[60px] bg-accent/20 border-accent scale-150",
                    dot: "scale-0",
                };
            case "text":
                return {
                    ring: "w-[2px] h-[24px] rounded-none bg-accent border-transparent",
                    dot: "scale-0",
                };
            case "drag":
                return {
                    ring: "w-[80px] h-[80px] bg-accent/10 border-accent",
                    dot: "scale-0",
                };
            case "video":
                return {
                    ring: "w-[80px] h-[80px] bg-accent/20 border-accent",
                    dot: "scale-0",
                };
            default:
                return {
                    ring: "w-[40px] h-[40px] bg-transparent border-textMuted/50",
                    dot: "scale-100",
                };
        }
    };

    const styles = getCursorStyles();

    return (
        <>
            {/* Dot */}
            <div
                ref={dotRef}
                className={`fixed top-0 left-0 w-2 h-2 rounded-full bg-accent pointer-events-none z-[9999] transition-transform duration-200 ${styles.dot}`}
                style={{ willChange: "transform" }}
            />
            {/* Ring */}
            <div
                ref={ringRef}
                className={`fixed top-0 left-0 rounded-full border pointer-events-none z-[9998] transition-all duration-300 ease-out ${styles.ring}`}
                style={{ willChange: "transform" }}
            >
                {cursorType === "drag" && (
                    <span className="absolute inset-0 flex items-center justify-center text-[10px] font-mono uppercase text-accent">
                        Drag
                    </span>
                )}
                {cursorType === "video" && (
                    <span className="absolute inset-0 flex items-center justify-center text-[10px] font-mono uppercase text-accent">
                        Play
                    </span>
                )}
            </div>
        </>
    );
};

export default CustomCursor;
