"use client";

import React, { useRef, useEffect } from "react";
import { gsap } from "@/lib/gsap";
import { useStore } from "@/store/useStore";
import MagneticButton from "@/components/animations/MagneticButton";
import { useMousePosition } from "@/hooks/useMousePosition";
import dynamic from "next/dynamic";

const Scene = dynamic(() => import("@/components/canvas/Scene"), { ssr: false });
const FloatingGeometry = dynamic(() => import("@/components/canvas/FloatingGeometry"), { ssr: false });

const Hero: React.FC = () => {
    const isLoaded = useStore((state) => state.isLoaded);
    const mousePos = useMousePosition();
    const imageRef = useRef<HTMLDivElement>(null);
    const line1Ref = useRef<HTMLDivElement>(null);
    const line2Ref = useRef<HTMLDivElement>(null);
    const subRef = useRef<HTMLParagraphElement>(null);
    const buttonsRef = useRef<HTMLDivElement>(null);
    const labelRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        if (!imageRef.current) return;
        gsap.to(imageRef.current, {
            x: mousePos.normalizedX * 20,
            y: -mousePos.normalizedY * 15,
            duration: 0.8,
            ease: "power2.out",
        });
    }, [mousePos]);

    useEffect(() => {
        if (!isLoaded) return;
        const tl = gsap.timeline();
        tl.fromTo(labelRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" });
        const line1Words = line1Ref.current?.querySelectorAll(".hero-word");
        const line2Words = line2Ref.current?.querySelectorAll(".hero-word");
        if (line1Words) {
            tl.fromTo(line1Words, { y: 110, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, ease: "power3.out", duration: 1.2 }, "-=0.4");
        }
        if (line2Words) {
            tl.fromTo(line2Words, { y: 110, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, ease: "power3.out", duration: 1.2 }, "-=1.0");
        }
        tl.fromTo(subRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.6");
        tl.fromTo(buttonsRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.4");
    }, [isLoaded]);

    return (
        <section className="relative h-screen overflow-hidden" id="hero">
            <div className="noise-overlay" />
            <Scene className="z-0 opacity-30">
                <FloatingGeometry />
            </Scene>

            <div className="relative z-10 h-full grid grid-cols-1 lg:grid-cols-[55%_45%] items-center px-[clamp(1rem,5vw,5rem)] max-w-[1440px] mx-auto gap-8">

                <div className="flex flex-col justify-center gap-6">
                    <span ref={labelRef} className="font-body text-sm text-accent uppercase tracking-[4px] font-bold">
                        [ SINCE 2020 · IT SOLUTIONS ]
                    </span>

                    <h1 className="leading-[0.95]">
                        <div ref={line1Ref} className="overflow-hidden">
                            <span className="hero-word inline-block font-heading text-section font-bold text-textPrimary">
                                Innovation&nbsp;
                            </span>
                            <span className="hero-word inline-block font-heading text-section font-bold text-accent">
                                Meets
                            </span>
                        </div>
                        <div ref={line2Ref} className="overflow-hidden">
                            <span className="hero-word inline-block font-heading text-section font-bold text-textPrimary italic">
                                Opportunity.
                            </span>
                        </div>
                    </h1>

                    <p ref={subRef} className="text-textMuted text-large max-w-[520px] leading-relaxed">
                        Transforming businesses through speed, agility, and continuous improvement. Your trusted technology partner across India.
                    </p>

                    <div ref={buttonsRef} className="flex gap-4 mt-4">
                        <MagneticButton className="px-8 py-4 bg-accent text-white rounded-btn font-body text-sm font-medium uppercase tracking-wider hover:shadow-[0_0_40px_rgba(var(--accent-rgb),0.3)] transition-shadow duration-300">
                            Explore Services
                        </MagneticButton>
                        <MagneticButton className="px-8 py-4 border border-[var(--border)] text-textPrimary rounded-btn font-body text-sm font-medium uppercase tracking-wider hover:border-accent hover:text-accent transition-all duration-300">
                            Get In Touch
                        </MagneticButton>
                    </div>

                    <div className="flex items-center gap-3 mt-8 text-textMuted">
                        <svg className="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                        <span className="text-xs font-mono uppercase tracking-widest">Scroll to discover</span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="hidden lg:flex justify-center items-center">
                    <div className="relative">
                        <div ref={imageRef} className="relative w-[400px] h-[500px] rounded-[24px] overflow-hidden shadow-xl" style={{ willChange: "transform" }}>
                            <div
                                className="absolute inset-0 bg-cover bg-center"
                                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=1000&fit=crop')" }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/30 to-accent/10" />
                            <div className="absolute bottom-8 left-8 right-8">
                                <p className="text-accent text-sm font-mono mb-3 font-semibold">{"// Technosprint Info Solutions"}</p>
                                <div className="flex gap-2 flex-wrap">
                                    {["Azure Cloud", "IT Consulting", "Cybersecurity", "Web Dev"].map((tag) => (
                                        <span key={tag} className="px-3 py-1 rounded-btn text-xs border border-accent/40 text-accent font-mono bg-white/80 backdrop-blur-sm">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Rotating badge */}
                        <div className="absolute -bottom-4 -right-4 w-[100px] h-[100px] flex items-center justify-center">
                            <div className="absolute inset-0 animate-spin-slow">
                                <svg viewBox="0 0 100 100" className="w-full h-full">
                                    <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
                                    <text className="text-[10px] fill-textPrimary font-mono uppercase">
                                        <textPath href="#circlePath">Since 2020 · Trusted Partner · Technosprint ·</textPath>
                                    </text>
                                </svg>
                            </div>
                            <div className="w-2 h-2 bg-accent rounded-full animate-pulse z-10" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
