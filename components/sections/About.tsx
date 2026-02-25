"use client";

import React from "react";
import CountUp from "@/components/animations/CountUp";
import FadeInUp from "@/components/animations/FadeInUp";

const STATS = [
    { value: 50, suffix: "+", label: "Projects Delivered" },
    { value: 5, suffix: "+", label: "Years of Excellence" },
    { value: 15, suffix: "+", label: "Clients Served" },
    { value: 7, suffix: "+", label: "Industries" },
];

const TEAMS = [
    { name: "Team Titan", desc: "High-impact results", color: "bg-blue-500" },
    { name: "Team Athena", desc: "Strategic solutions", color: "bg-cyan-500" },
    { name: "Team Nexus", desc: "Connecting platforms", color: "bg-indigo-500" },
    { name: "Team Dynamix", desc: "Agile collaboration", color: "bg-sky-500" },
];

const About: React.FC = () => {
    return (
        <section id="about" className="py-20 px-[clamp(1rem,5vw,5rem)] max-w-[1440px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 items-start">
                {/* Left text */}
                <div>
                    <FadeInUp>
                        <span className="font-body text-sm text-accent uppercase tracking-[4px]">[ ABOUT US ]</span>
                    </FadeInUp>
                    <FadeInUp delay={0.1}>
                        <h2 className="font-heading text-section font-bold text-textPrimary mt-4 leading-[1.1]">
                            Where Innovation<br />Meets Opportunity.
                        </h2>
                    </FadeInUp>
                    <FadeInUp delay={0.2}>
                        <p className="text-textMuted leading-[1.8] mt-6 max-w-[560px]">
                            Founded in August 2020, Technosprint Info Solutions was born with a vision to transform
                            businesses through innovative IT solutions. The name &ldquo;Technosprint&rdquo; reflects our
                            commitment to achieving success with speed, agility, and continuous improvement.
                        </p>
                    </FadeInUp>
                    <FadeInUp delay={0.3}>
                        <p className="text-textMuted leading-[1.8] mt-3 max-w-[560px]">
                            We envision becoming a global IT leader focused on service excellence, continuous
                            innovation, cybersecurity, digital transformation, and customer-first solutions.
                        </p>
                    </FadeInUp>

                    {/* Core Teams */}
                    <FadeInUp delay={0.4}>
                        <div className="mt-8">
                            <p className="text-sm font-mono text-accent uppercase tracking-widest mb-3">Our Core Teams</p>
                            <div className="grid grid-cols-2 gap-2">
                                {TEAMS.map((team) => (
                                    <div key={team.name} className="rounded-card p-4 border border-[var(--border)] bg-[var(--bg-secondary)] hover:border-accent/30 transition-colors duration-300">
                                        <div className={`w-6 h-1 rounded-full ${team.color} mb-2`} />
                                        <p className="font-heading text-sm font-bold text-textPrimary">{team.name}</p>
                                        <p className="text-xs text-textMuted mt-0.5">{team.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </FadeInUp>
                </div>

                {/* Right stats */}
                <div className="grid grid-cols-2 gap-6 lg:pt-16">
                    {STATS.map((stat, index) => (
                        <FadeInUp key={stat.label} delay={index * 0.1}>
                            <div className="border border-[var(--border)] rounded-card p-6 bg-[var(--bg-secondary)] text-center">
                                <div className="font-heading text-[clamp(2rem,4vw,3.5rem)] font-bold text-accent leading-none">
                                    <CountUp end={stat.value} suffix={stat.suffix} />
                                </div>
                                <p className="text-textMuted text-xs mt-2 uppercase tracking-wider font-mono">{stat.label}</p>
                            </div>
                        </FadeInUp>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
