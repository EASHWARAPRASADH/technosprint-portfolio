"use client";

import React from "react";
import FadeInUp from "@/components/animations/FadeInUp";

const CLIENTS = [
    { name: "Arun Surgicals", industry: "Healthcare" },
    { name: "ZenHealthcare", industry: "Healthcare" },
    { name: "GL Hospital", industry: "Healthcare" },
    { name: "Idly Junction", industry: "F&B" },
    { name: "Black Gym", industry: "Fitness" },
    { name: "Seker Textiles", industry: "Manufacturing" },
    { name: "Aqua Splash", industry: "Leisure" },
    { name: "RK Event", industry: "Events" },
    { name: "Black and Brown", industry: "Retail" },
    { name: "Sun Constructions", industry: "Real Estate" },
    { name: "PEK Associates", industry: "Consulting" },
    { name: "KT Architecture", industry: "Architecture" },
    { name: "Eton School", industry: "Education" },
    { name: "Tekflowsys", industry: "Technology" },
];

const INDUSTRIES = [
    { name: "Healthcare", icon: "🏥" },
    { name: "Education", icon: "🎓" },
    { name: "Logistics", icon: "🚚" },
    { name: "Real Estate", icon: "🏗️" },
    { name: "Retail & E-Commerce", icon: "🛒" },
    { name: "Manufacturing", icon: "🏭" },
    { name: "Financial Services", icon: "💼" },
];

const Clients: React.FC = () => {
    return (
        <section className="py-20 px-[clamp(1rem,5vw,5rem)] max-w-[1440px] mx-auto">
            <FadeInUp>
                <div className="text-center mb-16">
                    <span className="font-body text-sm text-accent uppercase tracking-[4px]">[ TRUSTED BY ]</span>
                    <h2 className="font-heading text-section font-bold text-textPrimary mt-4">Our Clients</h2>
                    <p className="text-textMuted max-w-[500px] mx-auto mt-4 leading-relaxed">
                        Combining creativity, technology, and strategy to deliver measurable impact across sectors.
                    </p>
                </div>
            </FadeInUp>

            {/* Industries */}
            <FadeInUp delay={0.1}>
                <div className="flex flex-wrap justify-center gap-3 mb-16">
                    {INDUSTRIES.map((ind) => (
                        <div key={ind.name} className="flex items-center gap-2 px-5 py-3 rounded-btn border border-[var(--border)] hover:border-accent/30 transition-colors duration-300 bg-[var(--bg-secondary)]">
                            <span className="text-lg">{ind.icon}</span>
                            <span className="text-sm font-mono text-textPrimary">{ind.name}</span>
                        </div>
                    ))}
                </div>
            </FadeInUp>

            {/* Client grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
                {CLIENTS.map((client, index) => (
                    <FadeInUp key={client.name} delay={index * 0.05}>
                        <div className="glass-card rounded-card p-5 flex flex-col items-center justify-center text-center group hover:border-accent/30 transition-all duration-300 hover:-translate-y-1 min-h-[120px]">
                            {/* Initials logo */}
                            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-3 group-hover:bg-accent/20 transition-colors duration-300">
                                <span className="font-heading text-sm font-bold text-accent">
                                    {client.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
                                </span>
                            </div>
                            <p className="font-heading text-xs font-bold text-textPrimary leading-tight">{client.name}</p>
                            <p className="text-[10px] text-textMuted mt-1 font-mono">{client.industry}</p>
                        </div>
                    </FadeInUp>
                ))}
            </div>
        </section>
    );
};

export default Clients;
