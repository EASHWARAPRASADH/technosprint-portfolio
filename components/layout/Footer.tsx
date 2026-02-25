"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "@/lib/gsap";

const FOOTER_LINKS = {
    Services: ["Cloud & Azure", "IT Consulting", "Cybersecurity", "Web Development"],
    Company: ["About Us", "Our Team", "Careers", "Blog"],
    Industries: ["Healthcare", "Education", "Manufacturing", "Retail"],
    Legal: ["Privacy Policy", "Terms of Service"],
};

const SOCIAL_LINKS = [
    { label: "LinkedIn", href: "#" },
    { label: "Twitter / X", href: "#" },
    { label: "Instagram", href: "#" },
];

const Footer: React.FC = () => {
    const [localTime, setLocalTime] = useState("");
    const logoRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date();
            setLocalTime(
                now.toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                    hour12: false,
                })
            );
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const handleLogoHover = () => {
        if (!logoRef.current) return;
        const letters = logoRef.current.querySelectorAll(".footer-letter");
        gsap.to(letters, { letterSpacing: "0.15em", stagger: 0.02, duration: 0.4, ease: "power2.out" });
    };

    const handleLogoLeave = () => {
        if (!logoRef.current) return;
        const letters = logoRef.current.querySelectorAll(".footer-letter");
        gsap.to(letters, { letterSpacing: "0em", stagger: 0.02, duration: 0.4, ease: "power2.out" });
    };

    const companyName = "TECHNOSPRINT";

    return (
        <footer className="relative bg-[var(--bg-secondary)] border-t border-[var(--border)]">
            <div className="px-[clamp(1rem,5vw,5rem)] pt-16 pb-12">
                <div
                    ref={logoRef}
                    className="font-heading text-[clamp(2.5rem,6vw,6rem)] font-bold text-textPrimary leading-none tracking-tight cursor-default"
                    onMouseEnter={handleLogoHover}
                    onMouseLeave={handleLogoLeave}
                >
                    {companyName.split("").map((char, i) => (
                        <span key={i} className="footer-letter inline-block">{char}</span>
                    ))}
                </div>
                <p className="text-textMuted text-sm mt-3 max-w-[400px]">
                    Transforming businesses through innovative IT solutions since 2020.
                </p>
            </div>

            <div className="px-[clamp(1rem,5vw,5rem)] pb-12 grid grid-cols-2 md:grid-cols-4 gap-8">
                {Object.entries(FOOTER_LINKS).map(([title, links]) => (
                    <div key={title}>
                        <h4 className="font-heading text-sm font-bold text-textPrimary uppercase tracking-wider mb-4">{title}</h4>
                        <ul className="flex flex-col gap-2">
                            {links.map((link) => (
                                <li key={link}>
                                    <Link href="#" className="text-textMuted text-sm hover:text-accent transition-colors duration-300">{link}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <div className="px-[clamp(1rem,5vw,5rem)] pb-8 flex flex-wrap gap-6">
                {SOCIAL_LINKS.map((social) => (
                    <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="text-textMuted text-sm hover:text-accent transition-colors duration-300 flex items-center gap-1 group">
                        {social.label}
                        <svg className="w-3 h-3 group-hover:rotate-45 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
                        </svg>
                    </a>
                ))}
            </div>

            <div className="px-[clamp(1rem,5vw,5rem)] py-5 border-t border-[var(--border)] flex flex-col md:flex-row items-center justify-between gap-3 text-textMuted text-xs">
                <span>© 2025 Technosprint Info Solutions. All rights reserved.</span>
                <span className="font-mono">Local time: {localTime}</span>
            </div>
        </footer>
    );
};

export default Footer;
