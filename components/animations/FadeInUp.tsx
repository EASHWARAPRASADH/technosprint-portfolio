"use client";

import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

interface FadeInUpProps {
    children: React.ReactNode;
    delay?: number;
    distance?: number;
    className?: string;
}

const FadeInUp: React.FC<FadeInUpProps> = ({
    children,
    delay = 0,
    distance = 30,
    className = "",
}) => {
    const el = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!el.current) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                el.current,
                { opacity: 0, y: distance },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    delay,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: el.current,
                        start: "top 90%",
                    },
                }
            );
        });

        // Fallback: ensure content is visible after 2 seconds regardless
        const fallback = setTimeout(() => {
            if (el.current) {
                el.current.style.opacity = "1";
                el.current.style.transform = "translateY(0)";
            }
        }, 2000);

        return () => {
            ctx.revert();
            clearTimeout(fallback);
        };
    }, [delay, distance]);

    return (
        <div ref={el} className={className} style={{ opacity: 0 }}>
            {children}
        </div>
    );
};

export default FadeInUp;
