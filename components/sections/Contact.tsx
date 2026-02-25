"use client";

import React, { useRef, useEffect, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useForm } from "react-hook-form";
import ScrambleText from "@/components/animations/ScrambleText";

interface ContactFormData {
    name: string;
    email: string;
    message: string;
    budget?: string;
}

const BUDGET_OPTIONS = [
    "Under $5K",
    "$5K – $15K",
    "$15K – $50K",
    "$50K+",
];

const Contact: React.FC = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const line1Ref = useRef<HTMLDivElement>(null);
    const line2Ref = useRef<HTMLDivElement>(null);
    const line3Ref = useRef<HTMLDivElement>(null);
    const [submitted, setSubmitted] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<ContactFormData>();

    useEffect(() => {
        const lines = [line1Ref.current, line2Ref.current, line3Ref.current];

        lines.forEach((line, i) => {
            if (!line) return;
            gsap.fromTo(
                line,
                {
                    y: 80,
                    opacity: 0,
                    scale: 0.95,
                },
                {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 1,
                    delay: i * 0.15,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 70%",
                    },
                }
            );
        });
    }, []);

    const onSubmit = async (data: ContactFormData) => {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));
        console.log("Form data:", data);
        setSubmitted(true);
        reset();
        setTimeout(() => setSubmitted(false), 4000);
    };

    return (
        <section
            ref={sectionRef}
            id="contact"
            className="relative py-20 px-[clamp(1rem,5vw,5rem)] overflow-hidden"
        >
            {/* Animated gradient background */}
            <div
                className="absolute inset-0 opacity-30"
                style={{
                    background:
                        "radial-gradient(ellipse at 30% 50%, rgba(var(--accent-rgb), 0.08) 0%, transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(var(--accent-rgb), 0.05) 0%, transparent 50%)",
                }}
            />

            {/* Grain overlay */}
            <div className="noise-overlay" />

            <div className="relative z-10 max-w-[1440px] mx-auto">
                {/* Large headline */}
                <div className="text-center mb-20">
                    <div ref={line1Ref} className="overflow-hidden">
                        <h2 className="font-heading text-section font-bold text-textPrimary">
                            Let&apos;s Create
                        </h2>
                    </div>
                    <div ref={line2Ref} className="overflow-hidden">
                        <h2 className="font-heading text-section font-bold text-textPrimary">
                            Something
                        </h2>
                    </div>
                    <div ref={line3Ref} className="overflow-hidden">
                        <h2 className="font-heading text-section font-bold text-accent">
                            Remarkable.
                        </h2>
                    </div>
                </div>

                {/* Two columns */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    {/* Left - Contact info */}
                    <div className="flex flex-col gap-10">
                        <div>
                            <p className="text-textMuted text-sm font-mono uppercase tracking-widest mb-3">
                                Email
                            </p>
                            <div className="font-heading text-xl md:text-2xl text-textPrimary hover:text-accent transition-colors duration-300 cursor-pointer">
                                <ScrambleText
                                    text="hello@technosprint.com"
                                    trigger="hover"
                                />
                            </div>
                        </div>

                        <div>
                            <p className="text-textMuted text-sm font-mono uppercase tracking-widest mb-4">
                                Follow Us
                            </p>
                            <div className="flex flex-col gap-3">
                                {["Twitter / X", "LinkedIn", "GitHub", "Dribbble"].map(
                                    (social) => (
                                        <a
                                            key={social}
                                            href="#"
                                            className="flex items-center gap-2 text-textMuted hover:text-accent transition-colors duration-300 text-lg group"
                                        >
                                            {social}
                                            <svg
                                                className="w-4 h-4 group-hover:rotate-45 group-hover:translate-x-1 transition-all duration-300"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M7 17L17 7M17 7H7M17 7v10"
                                                />
                                            </svg>
                                        </a>
                                    )
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right - Form */}
                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
                        {/* Name */}
                        <div>
                            <input
                                {...register("name")}
                                placeholder="Your Name"
                                className="w-full bg-transparent border-b border-[var(--border)] py-4 text-textPrimary placeholder:text-textMuted/50 focus:border-accent outline-none transition-colors duration-300 font-body"
                            />
                            {errors.name && (
                                <p className="text-red-400 text-xs mt-2">{errors.name.message}</p>
                            )}
                        </div>

                        {/* Email */}
                        <div>
                            <input
                                {...register("email")}
                                type="email"
                                placeholder="Your Email"
                                className="w-full bg-transparent border-b border-[var(--border)] py-4 text-textPrimary placeholder:text-textMuted/50 focus:border-accent outline-none transition-colors duration-300 font-body"
                            />
                            {errors.email && (
                                <p className="text-red-400 text-xs mt-2">{errors.email.message}</p>
                            )}
                        </div>

                        {/* Budget */}
                        <div>
                            <select
                                {...register("budget")}
                                className="w-full bg-transparent border-b border-[var(--border)] py-4 text-textMuted focus:border-accent outline-none transition-colors duration-300 font-body cursor-pointer"
                            >
                                <option value="" className="bg-[var(--bg-primary)]">Project Budget</option>
                                {BUDGET_OPTIONS.map((option) => (
                                    <option key={option} value={option} className="bg-[var(--bg-primary)]">
                                        {option}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Message */}
                        <div>
                            <textarea
                                {...register("message")}
                                placeholder="Tell us about your project"
                                rows={4}
                                className="w-full bg-transparent border-b border-[var(--border)] py-4 text-textPrimary placeholder:text-textMuted/50 focus:border-accent outline-none transition-colors duration-300 font-body resize-none"
                            />
                            {errors.message && (
                                <p className="text-red-400 text-xs mt-2">{errors.message.message}</p>
                            )}
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="mt-4 w-full py-5 bg-accent text-white rounded-btn font-heading text-sm font-bold uppercase tracking-wider hover:shadow-[0_0_40px_rgba(var(--accent-rgb),0.3)] transition-all duration-300 disabled:opacity-50 relative overflow-hidden group"
                        >
                            <span className={`relative z-10 transition-opacity ${isSubmitting ? "opacity-0" : ""}`}>
                                Send Message
                            </span>
                            {isSubmitting && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                </div>
                            )}
                            <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                        </button>

                        {/* Success message */}
                        {submitted && (
                            <div className="flex items-center gap-2 text-accent text-sm mt-2">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                Message sent successfully! We&apos;ll get back to you soon.
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
