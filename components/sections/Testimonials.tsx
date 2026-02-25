"use client";

import React from "react";

const TESTIMONIALS = [
    {
        quote: "Technosprint transformed our entire digital infrastructure. Their team's expertise in cloud migration saved us months of work.",
        author: "Sarah Chen",
        company: "NovaTech Industries",
        rating: 5,
    },
    {
        quote: "The web application they built handles millions of transactions seamlessly. Exceptional technical execution and communication.",
        author: "James Rodriguez",
        company: "FinFlow Capital",
        rating: 5,
    },
    {
        quote: "Their AI-powered analytics solution gave us insights we never thought possible. A game-changer for our business decisions.",
        author: "Priya Sharma",
        company: "HealthBridge Solutions",
        rating: 5,
    },
    {
        quote: "From concept to deployment, Technosprint delivered beyond our expectations. Their attention to detail is remarkable.",
        author: "Michael Torres",
        company: "EduSphere Global",
        rating: 5,
    },
    {
        quote: "The cybersecurity audit and implementation they provided gave us peace of mind. Highly professional team.",
        author: "Lisa Wang",
        company: "SecureNet Corp",
        rating: 5,
    },
    {
        quote: "Working with Technosprint felt like having an in-house team. They truly understood our vision and made it reality.",
        author: "David Okafor",
        company: "GreenScale Ventures",
        rating: 5,
    },
];

const Testimonials: React.FC = () => {
    // Double the array for infinite loop
    const duplicated = [...TESTIMONIALS, ...TESTIMONIALS];

    return (
        <section className="py-20 overflow-hidden">
            <div className="px-[clamp(1rem,5vw,5rem)] max-w-[1440px] mx-auto mb-16">
                <span className="font-mono text-sm text-accent uppercase tracking-[4px]">
                    [ TESTIMONIALS ]
                </span>
                <h2 className="font-heading text-section font-bold text-textPrimary mt-4">
                    What Clients Say
                </h2>
            </div>

            {/* Auto-scrolling carousel */}
            <div className="relative group">
                <div className="marquee-track animate-scroll-left group-hover:[animation-play-state:paused]" style={{ animationDuration: "40s" }}>
                    {duplicated.map((testimonial, index) => (
                        <div
                            key={index}
                            className="flex-shrink-0 w-[400px] mx-4 p-8 rounded-card bg-[var(--bg-secondary)] border border-[var(--border)] hover:border-accent/30 transition-colors duration-300"
                        >
                            {/* Stars */}
                            <div className="flex gap-1 mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <svg
                                        key={i}
                                        className="w-4 h-4 text-accent"
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>

                            {/* Quote */}
                            <p className="text-textPrimary text-base italic leading-relaxed mb-6">
                                &ldquo;{testimonial.quote}&rdquo;
                            </p>

                            {/* Author */}
                            <div>
                                <p className="font-heading text-sm font-bold text-textPrimary">
                                    {testimonial.author}
                                </p>
                                <p className="text-textMuted text-xs mt-1">{testimonial.company}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
