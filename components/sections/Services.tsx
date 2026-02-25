"use client";

import React, { useState, useRef, useEffect } from "react";
import { gsap } from "@/lib/gsap";
import FadeInUp from "@/components/animations/FadeInUp";

const SERVICES = [
    {
        num: "01",
        title: "Cloud Migration & Azure",
        description: "Seamless cloud migration and management on Microsoft Azure. We help businesses move to the cloud with zero disruption, optimizing infrastructure for performance, scalability, and cost-efficiency.",
        features: ["Azure Migration", "Cloud Architecture", "Performance Monitoring", "Cost Optimization"],
    },
    {
        num: "02",
        title: "IT Consulting & Strategy",
        description: "Data-driven IT consulting that aligns technology with your business goals. We provide expert guidance on digital transformation, tech stack selection, and long-term IT roadmaps.",
        features: ["Digital Strategy", "Tech Assessment", "Roadmap Planning", "Process Optimization"],
    },
    {
        num: "03",
        title: "Managed IT & Cybersecurity",
        description: "Comprehensive managed IT services with enterprise-grade cybersecurity. From 24/7 monitoring to threat detection and compliance — we keep your business safe and running.",
        features: ["24/7 Monitoring", "Threat Detection", "Compliance", "Incident Response"],
    },
    {
        num: "04",
        title: "Web & Software Development",
        description: "Custom web applications and software solutions built with modern frameworks. End-to-end development with API integration to create unified, scalable workflows for your business.",
        features: ["Next.js & React", "Custom Software", "API Integration", "E-Commerce"],
    },
];

const Services: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const rowsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        rowsRef.current.forEach((row) => {
            if (!row) return;
            gsap.fromTo(row, { opacity: 0, x: -40 }, {
                opacity: 1, x: 0, duration: 0.8, ease: "power3.out",
                scrollTrigger: { trigger: row, start: "top 85%" },
            });
        });
    }, []);

    return (
        <section id="services" className="py-20 px-[clamp(1rem,5vw,5rem)] max-w-[1440px] mx-auto">
            <FadeInUp>
                <div className="mb-12">
                    <span className="font-body text-sm text-accent uppercase tracking-[4px]">[ WHAT WE DO ]</span>
                    <h2 className="font-heading text-section font-bold text-textPrimary mt-4">Our Services</h2>
                    <p className="text-textMuted max-w-[600px] mt-4 leading-relaxed">
                        Delivering excellence through innovative IT solutions, dependable support, and a strong commitment to quality.
                    </p>
                </div>
            </FadeInUp>

            <div className="flex flex-col">
                {SERVICES.map((service, index) => (
                    <div
                        key={service.num}
                        ref={(el) => { rowsRef.current[index] = el; }}
                        className={`relative border-b border-[var(--border)] transition-colors duration-300 ${openIndex === index ? "bg-[var(--bg-secondary)]" : ""}`}
                    >
                        <span className="absolute top-1/2 left-4 -translate-y-1/2 font-heading text-[8rem] font-bold text-accent opacity-[0.04] pointer-events-none select-none leading-none">
                            {service.num}
                        </span>
                        <button className="w-full flex items-center justify-between py-8 px-6 cursor-pointer group text-left" onClick={() => setOpenIndex(openIndex === index ? null : index)}>
                            <div className="flex items-center gap-8">
                                <span className="font-mono text-textMuted text-sm">{service.num}</span>
                                <h3 className="font-heading text-xl md:text-2xl font-bold text-textPrimary group-hover:text-accent transition-colors duration-300">{service.title}</h3>
                            </div>
                            <span className={`text-2xl text-textMuted transition-transform duration-300 ${openIndex === index ? "rotate-45" : ""}`}>+</span>
                        </button>
                        <div className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"}`}>
                            <div className="px-6 pb-8 pl-[calc(1.5rem+2rem+2rem)]">
                                <p className="text-textMuted leading-relaxed max-w-[600px] mb-6">{service.description}</p>
                                <div className="flex flex-wrap gap-3">
                                    {service.features.map((feature) => (
                                        <span key={feature} className="px-4 py-2 rounded-btn text-xs font-mono uppercase tracking-wider border border-[var(--border)] text-textMuted hover:border-accent hover:text-accent transition-colors duration-300">
                                            {feature}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Services;
