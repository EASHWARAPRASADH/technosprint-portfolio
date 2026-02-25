"use client";

import React from "react";
import FadeInUp from "@/components/animations/FadeInUp";

const PARTNERS = [
    {
        name: "Microsoft",
        description: "Azure & Microsoft 365",
        logo: "M",
        color: "from-blue-500 to-blue-700",
    },
    {
        name: "Amazon Web Services",
        description: "Cloud Infrastructure",
        logo: "AWS",
        color: "from-orange-400 to-orange-600",
    },
    {
        name: "GoDaddy",
        description: "Domain & Hosting",
        logo: "GD",
        color: "from-green-500 to-teal-600",
    },
    {
        name: "Hostinger",
        description: "Hosting Solutions",
        logo: "H",
        color: "from-purple-500 to-indigo-600",
    },
    {
        name: "cPanel",
        description: "Website Management",
        logo: "cP",
        color: "from-orange-500 to-red-500",
    },
];

const Partners: React.FC = () => {
    return (
        <section className="py-20 px-[clamp(1rem,5vw,5rem)] overflow-hidden">
            <div className="max-w-[1440px] mx-auto">
                <FadeInUp>
                    <div className="text-center mb-16">
                        <span className="font-body text-sm text-accent uppercase tracking-[4px]">[ TECHNOLOGY PARTNERS ]</span>
                        <h2 className="font-heading text-section font-bold text-textPrimary mt-4">Powered By The Best</h2>
                        <p className="text-textMuted max-w-[500px] mx-auto mt-4 leading-relaxed">
                            Strong partnerships with major technology providers to deliver world-class solutions.
                        </p>
                    </div>
                </FadeInUp>

                <div className="flex flex-wrap justify-center gap-6">
                    {PARTNERS.map((partner, index) => (
                        <FadeInUp key={partner.name} delay={index * 0.1}>
                            <div className="glass-card rounded-card p-8 min-w-[200px] text-center group hover:border-accent/30 transition-all duration-300 hover:-translate-y-1">
                                <div className={`w-16 h-16 mx-auto rounded-[16px] bg-gradient-to-br ${partner.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                                    <span className="text-white font-heading text-lg font-bold">{partner.logo}</span>
                                </div>
                                <h3 className="font-heading text-base font-bold text-textPrimary">{partner.name}</h3>
                                <p className="text-textMuted text-xs font-mono mt-2">{partner.description}</p>
                            </div>
                        </FadeInUp>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Partners;
