"use client";

import React from "react";
import FadeInUp from "@/components/animations/FadeInUp";

const LEADERS = [
    { name: "Arun G", role: "Chief Executive Officer", image: "/team/arunsir1.png", color: "from-blue-500 to-blue-700" },
    { name: "Padmavathy V", role: "Chief Marketing Officer", image: "/team/padmavathy1.png", color: "from-cyan-500 to-blue-600" },
    { name: "Ranganadin C", role: "Chief Operating Officer", image: "/team/ranganadin2.png", color: "from-blue-400 to-indigo-600" },
    { name: "Chandralekha Ravi", role: "Chief Administrative Officer", image: "/team/Chandralekha.jpeg", color: "from-sky-500 to-blue-600" },
    { name: "Jaganathan R", role: "Chief Security Officer", image: "/team/jaganathan.jpg", color: "from-blue-600 to-cyan-500" },
    { name: "Ajay Sundar N", role: "Chief Technical Officer", image: "/team/Ajay.jpeg", color: "from-indigo-500 to-blue-500" },
];

const Team: React.FC = () => {
    return (
        <section className="py-20 px-[clamp(1rem,5vw,5rem)] max-w-[1440px] mx-auto">
            <FadeInUp>
                <div className="text-center mb-12">
                    <span className="font-body text-sm text-accent uppercase tracking-[4px]">[ LEADERSHIP ]</span>
                    <h2 className="font-heading text-section font-bold text-textPrimary mt-4">Meet Our Leaders</h2>
                    <p className="text-textMuted max-w-[500px] mx-auto mt-4 leading-relaxed">
                        A passionate team driving innovation, security, and customer success.
                    </p>
                </div>
            </FadeInUp>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {LEADERS.map((leader, index) => (
                    <FadeInUp key={leader.name} delay={index * 0.1}>
                        <div className="glass-card rounded-card p-8 text-center group hover:border-accent/30 transition-all duration-300 hover:-translate-y-1">
                            {/* Avatar */}
                            <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-2 border-accent/20 mb-6 group-hover:scale-110 transition-transform duration-500 relative bg-muted">
                                <img
                                    src={leader.image}
                                    alt={leader.name}
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                                />
                                <div className={`absolute inset-0 bg-gradient-to-br ${leader.color} opacity-20 mix-blend-overlay`} />
                            </div>
                            <h3 className="font-heading text-lg font-bold text-textPrimary">{leader.name}</h3>
                            <p className="text-accent text-sm font-mono mt-2">{leader.role}</p>
                        </div>
                    </FadeInUp>
                ))}
            </div>
        </section>
    );
};

export default Team;
