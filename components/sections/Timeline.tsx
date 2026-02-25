"use client";

import React from "react";
import FadeInUp from "@/components/animations/FadeInUp";

const MILESTONES = [
    { year: "2020", title: "Foundation", description: "Founded in August. Built strong technical foundation and assembled the core team." },
    { year: "2021", title: "Expansion", description: "Expanded to include Managed IT and Cybersecurity solutions." },
    { year: "2022", title: "Cloud Era", description: "Launched Cloud and Digital Transformation with Microsoft Azure." },
    { year: "2023", title: "Industry Focus", description: "IT consulting for healthcare, manufacturing, and education." },
    { year: "2024", title: "Innovation", description: "Custom software dev, API integration. Grew client base across India." },
    { year: "2025", title: "Leadership", description: "Leading IT provider focused on innovation, security, and success." },
];

const Timeline: React.FC = () => {
    return (
        <section className="py-20 px-[clamp(1rem,5vw,5rem)] max-w-[1440px] mx-auto">
            <FadeInUp>
                <div className="mb-12 text-center">
                    <span className="font-body text-sm text-accent uppercase tracking-[4px]">[ OUR JOURNEY ]</span>
                    <h2 className="font-heading text-section font-bold text-textPrimary mt-4">The Technosprint Story</h2>
                </div>
            </FadeInUp>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {MILESTONES.map((m, index) => (
                    <FadeInUp key={m.year} delay={index * 0.08}>
                        <div className="relative border border-[var(--border)] rounded-card p-6 bg-[var(--bg-secondary)] hover:border-accent/40 transition-all duration-300 hover:-translate-y-1 group h-full">
                            <span className="font-heading text-5xl font-bold text-accent/10 absolute top-3 right-4">{m.year}</span>
                            <div className="relative z-10">
                                <span className="inline-block px-3 py-1 rounded-btn text-xs font-mono bg-accent/10 text-accent font-semibold mb-3">{m.year}</span>
                                <h3 className="font-heading text-lg font-bold text-textPrimary group-hover:text-accent transition-colors">{m.title}</h3>
                                <p className="text-textMuted text-sm leading-relaxed mt-2">{m.description}</p>
                            </div>
                        </div>
                    </FadeInUp>
                ))}
            </div>
        </section>
    );
};

export default Timeline;
