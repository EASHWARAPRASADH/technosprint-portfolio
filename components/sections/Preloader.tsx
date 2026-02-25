"use client";

import React, { useRef, useEffect, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useStore } from "@/store/useStore";

const Preloader: React.FC = () => {
    const preloaderRef = useRef<HTMLDivElement>(null);
    const counterRef = useRef<HTMLSpanElement>(null);
    const barRef = useRef<HTMLDivElement>(null);
    const setIsLoaded = useStore((state) => state.setIsLoaded);
    const [count, setCount] = useState(0);

    useEffect(() => {
        const tl = gsap.timeline({
            onComplete: () => {
                setIsLoaded(true);
            },
        });

        // Counter animation: 0 -> 100
        tl.to(
            { val: 0 },
            {
                val: 100,
                duration: 2,
                ease: "power2.inOut",
                onUpdate: function () {
                    const val = Math.round(this.targets()[0].val);
                    setCount(val);
                    if (barRef.current) {
                        barRef.current.style.width = `${val}%`;
                    }
                },
            }
        );

        // Brief hold at 100%
        tl.to({}, { duration: 0.2 });

        // Scale up logo
        tl.to(".preloader-logo", {
            scale: 1.1,
            duration: 0.3,
            ease: "power2.out",
        });

        // Slide preloader up and away
        tl.to(preloaderRef.current, {
            clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
            duration: 0.8,
            ease: "expo.inOut",
        });

        // Fade in the page content
        tl.fromTo(
            ".page-content",
            { opacity: 0 },
            { opacity: 1, duration: 0.5 },
            "-=0.3"
        );

        return () => {
            tl.kill();
        };
    }, [setIsLoaded]);

    return (
        <div
            ref={preloaderRef}
            className="fixed inset-0 z-[200] bg-background flex flex-col justify-between"
            style={{
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
            }}
        >
            {/* Top bar */}
            <div className="flex justify-between items-start px-8 pt-8">
                <span className="preloader-logo font-heading text-lg text-textPrimary opacity-80">
                    Technosprint
                </span>
                <span className="font-mono text-xs text-textMuted tracking-widest uppercase">
                    Loading...
                </span>
            </div>

            {/* Center counter */}
            <div className="flex-1 flex items-center justify-center">
                <span
                    ref={counterRef}
                    className="font-heading text-[clamp(5rem,15vw,12rem)] font-bold text-textPrimary leading-none tracking-tighter tabular-nums"
                >
                    {String(count).padStart(3, "0")}
                </span>
            </div>

            {/* Bottom progress bar */}
            <div className="px-8 pb-8">
                <div className="w-full h-[2px] bg-[var(--border)] rounded-full overflow-hidden">
                    <div
                        ref={barRef}
                        className="h-full bg-accent rounded-full transition-none"
                        style={{ width: "0%" }}
                    />
                </div>
            </div>
        </div>
    );
};

export default Preloader;
