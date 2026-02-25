"use client";

import React from "react";

const WORDS = "CLOUD SOLUTIONS ✦ CYBERSECURITY ✦ IT CONSULTING ✦ WEB DEVELOPMENT ✦ MANAGED IT ✦ DIGITAL TRANSFORMATION ✦ API INTEGRATION ✦ ";

const Marquee: React.FC = () => {
    return (
        <section className="py-10 overflow-hidden border-y border-[var(--border)]">
            <div className="marquee-track animate-scroll-left hover:[animation-play-state:paused]">
                {[...Array(4)].map((_, i) => (
                    <span key={`row1-${i}`} className="flex-shrink-0 font-heading text-large uppercase tracking-wider text-textPrimary whitespace-nowrap px-4">
                        {WORDS}
                    </span>
                ))}
            </div>
            <div className="marquee-track animate-scroll-right hover:[animation-play-state:paused] mt-4">
                {[...Array(4)].map((_, i) => (
                    <span key={`row2-${i}`} className="flex-shrink-0 font-heading text-large uppercase tracking-wider whitespace-nowrap px-4"
                        style={{ WebkitTextStroke: "1px var(--text-primary)", color: "transparent" }}
                    >
                        {WORDS}
                    </span>
                ))}
            </div>
        </section>
    );
};

export default Marquee;
