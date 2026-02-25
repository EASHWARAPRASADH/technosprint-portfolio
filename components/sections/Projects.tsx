"use client";

import React, { useRef, useEffect } from "react";
import { gsap } from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectCard from "@/components/ui/ProjectCard";
import FadeInUp from "@/components/animations/FadeInUp";

const PROJECTS = [
    {
        title: "CloudSync Platform",
        category: "Cloud Architecture",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=800&fit=crop",
        slug: "cloudsync-platform",
    },
    {
        title: "FinTrack Dashboard",
        category: "Web App",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=800&fit=crop",
        slug: "fintrack-dashboard",
    },
    {
        title: "MediCare Portal",
        category: "Healthcare IT",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=800&fit=crop",
        slug: "medicare-portal",
    },
    {
        title: "EduLearn LMS",
        category: "EdTech",
        image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&h=800&fit=crop",
        slug: "edulearn-lms",
    },
    {
        title: "ShopFlow E-Commerce",
        category: "E-Commerce",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=800&fit=crop",
        slug: "shopflow-ecommerce",
    },
    {
        title: "SecureVault",
        category: "Cybersecurity",
        image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=600&h=800&fit=crop",
        slug: "securevault",
    },
];

const Projects: React.FC = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const innerRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);
    const progressRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!sectionRef.current || !innerRef.current || !cardsRef.current) return;

        const section = sectionRef.current;
        const cards = cardsRef.current;
        const totalWidth = cards.scrollWidth;
        const viewWidth = window.innerWidth;

        const tween = gsap.to(cards, {
            x: () => -(totalWidth - viewWidth + 100),
            ease: "none",
            scrollTrigger: {
                trigger: section,
                start: "top top",
                end: "bottom bottom",
                scrub: 1.2,
                pin: innerRef.current,
                onUpdate: (self) => {
                    if (progressRef.current) {
                        progressRef.current.style.width = `${self.progress * 100}%`;
                    }
                },
            },
        });

        return () => {
            tween.kill();
            ScrollTrigger.getAll().forEach((st) => {
                if (st.vars.trigger === section) st.kill();
            });
        };
    }, []);

    return (
        <section id="projects">
            {/* Section header */}
            <div className="px-[clamp(1rem,5vw,5rem)] max-w-[1440px] mx-auto pt-32 pb-10">
                <FadeInUp>
                    <span className="font-body text-sm text-accent uppercase tracking-[4px]">
                        [ SELECTED WORK ]
                    </span>
                    <h2 className="font-heading text-section font-bold text-textPrimary mt-4">
                        Featured Projects
                    </h2>
                </FadeInUp>
            </div>

            {/* Horizontal scroll wrapper */}
            <div ref={sectionRef} className="relative" style={{ height: "500vh" }}>
                <div
                    ref={innerRef}
                    className="sticky top-0 h-screen overflow-hidden flex items-center"
                >
                    <div
                        ref={cardsRef}
                        className="flex items-center pl-[clamp(1rem,5vw,5rem)]"
                    >
                        {PROJECTS.map((project, index) => (
                            <ProjectCard
                                key={project.slug}
                                title={project.title}
                                category={project.category}
                                image={project.image}
                                index={index}
                                slug={project.slug}
                            />
                        ))}
                    </div>

                    {/* Progress bar */}
                    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[200px] h-[2px] bg-[var(--border)] rounded-full z-20">
                        <div
                            ref={progressRef}
                            className="h-full bg-accent rounded-full transition-none"
                            style={{ width: "0%" }}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Projects;
