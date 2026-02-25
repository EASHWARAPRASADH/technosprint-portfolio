"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import MagneticButton from "@/components/animations/MagneticButton";
import ScrambleText from "@/components/animations/ScrambleText";

const NAV_LINKS = [
    { label: "ABOUT US", href: "#about" },
    { label: "SERVICES", href: "#services" },
    { label: "WORK", href: "#projects" },
    { label: "CONTACT", href: "#contact" },
];

const Navbar: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [showContactInfo, setShowContactInfo] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    
    return (
        <nav
            className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${isScrolled
                ? "bg-white/90 backdrop-blur-md border-b border-accent/10 shadow-[0_4px_20px_rgba(var(--accent-rgb),0.08)]"
                : "bg-transparent"
                } py-5 transform-gpu`}
        >
            <div className="flex items-center justify-between px-[clamp(1rem,5vw,5rem)] max-w-[1440px] mx-auto">
                {/* Logo */}
                <Link href="/" className="font-heading text-lg font-bold text-accent hover:opacity-80 transition-opacity">
                    <ScrambleText text="Technosprint Info Solutions" />
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-10">
                    {NAV_LINKS.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="font-mono text-xs uppercase tracking-[4px] font-bold text-textMuted hover:text-accent transition-colors duration-300" style={{ fontWeight: 700 }}
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* CTA */}
                <div className="hidden md:block relative">
                    <MagneticButton 
                        className="px-6 py-3 bg-accent text-white rounded-btn text-sm font-medium uppercase tracking-[4px] hover:shadow-[0_0_30px_rgba(var(--accent-rgb),0.3)] transition-shadow duration-300"
                        onClick={() => setShowContactInfo(!showContactInfo)}
                    >
                        Let&apos;s Talk
                    </MagneticButton>
                    
                    {/* Contact Info Popup */}
                    {showContactInfo && (
                        <div className="absolute top-full right-0 mt-2 w-80 bg-white border border-accent/20 rounded-lg shadow-xl p-6 z-[120]">
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
                                        <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-xs text-textMuted font-mono uppercase">Email</p>
                                        <p className="text-sm text-textPrimary font-medium">info@technosprint.net</p>
                                    </div>
                                </div>
                                
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
                                        <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-xs text-textMuted font-mono uppercase">Website</p>
                                        <p className="text-sm text-textPrimary font-medium">technosprint.net</p>
                                    </div>
                                </div>
                                
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
                                        <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-xs text-textMuted font-mono uppercase">Phone</p>
                                        <p className="text-sm text-textPrimary font-medium">+91 90433 10908</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                            </div>

                    </nav>
    );
};

export default Navbar;
