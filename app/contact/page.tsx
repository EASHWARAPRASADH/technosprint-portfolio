"use client";

import React from "react";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";
import FadeInUp from "@/components/animations/FadeInUp";

export default function ContactPage() {
    return (
        <>
            <div className="pt-32 px-[clamp(1rem,5vw,5rem)] max-w-[1440px] mx-auto mb-10">
                <FadeInUp>
                    <span className="font-mono text-sm text-accent uppercase tracking-[4px]">
                        [ GET IN TOUCH ]
                    </span>
                    <h1 className="font-heading text-hero font-bold text-textPrimary mt-4 leading-[0.95]">
                        Contact Us
                    </h1>
                    <p className="text-textMuted text-large max-w-[600px] mt-6 leading-relaxed">
                        Ready to transform your business with technology? Let&apos;s discuss your project
                        and explore how we can help you achieve your goals.
                    </p>
                </FadeInUp>
            </div>
            <Contact />
            <Footer />
        </>
    );
}
