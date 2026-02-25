"use client";

import React from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import FadeInUp from "@/components/animations/FadeInUp";
import Footer from "@/components/layout/Footer";

const PROJECTS_DATA: Record<
    string,
    {
        title: string;
        category: string;
        year: string;
        description: string;
        techStack: string[];
        liveUrl: string;
    }
> = {
    "cloudsync-platform": {
        title: "CloudSync Platform",
        category: "Cloud Architecture",
        year: "2024",
        description:
            "A comprehensive cloud synchronization platform enabling real-time data replication across distributed systems. Built with microservices architecture, ensuring 99.99% uptime and seamless horizontal scaling.",
        techStack: ["AWS", "Kubernetes", "Go", "PostgreSQL", "Redis", "gRPC"],
        liveUrl: "#",
    },
    "fintrack-dashboard": {
        title: "FinTrack Dashboard",
        category: "Web App",
        year: "2024",
        description:
            "An enterprise financial tracking dashboard with real-time analytics, automated reporting, and predictive modeling powered by machine learning algorithms.",
        techStack: ["Next.js", "TypeScript", "Python", "TensorFlow", "D3.js"],
        liveUrl: "#",
    },
    "medicare-portal": {
        title: "MediCare Portal",
        category: "Healthcare IT",
        year: "2023",
        description:
            "A HIPAA-compliant patient management system streamlining appointment scheduling, medical records, and telemedicine consultations for healthcare providers.",
        techStack: ["React", "Node.js", "MongoDB", "WebRTC", "Docker"],
        liveUrl: "#",
    },
    "edulearn-lms": {
        title: "EduLearn LMS",
        category: "EdTech",
        year: "2023",
        description:
            "A next-generation learning management system with interactive courses, AI-powered progress tracking, and gamified engagement mechanics.",
        techStack: ["Next.js", "Django", "PostgreSQL", "OpenAI API", "WebSocket"],
        liveUrl: "#",
    },
    "shopflow-ecommerce": {
        title: "ShopFlow E-Commerce",
        category: "E-Commerce",
        year: "2023",
        description:
            "A high-performance e-commerce platform handling 100K+ daily transactions with personalized recommendations and one-click checkout experience.",
        techStack: ["Next.js", "Stripe", "Algolia", "Sanity", "Vercel"],
        liveUrl: "#",
    },
    "securevault": {
        title: "SecureVault",
        category: "Cybersecurity",
        year: "2024",
        description:
            "An enterprise-grade security platform providing real-time threat detection, automated incident response, and compliance monitoring dashboards.",
        techStack: ["Python", "Rust", "ELK Stack", "Terraform", "AWS"],
        liveUrl: "#",
    },
};

export default function ProjectDetailPage() {
    const params = useParams();
    const slug = params.slug as string;
    const project = PROJECTS_DATA[slug];

    if (!project) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="font-heading text-4xl font-bold text-textPrimary mb-4">
                        Project Not Found
                    </h1>
                    <Link href="/" className="text-accent hover:underline">
                        ← Back to Home
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="min-h-screen pt-32 pb-20 px-[clamp(1rem,5vw,5rem)] max-w-[1440px] mx-auto">
                {/* Back link */}
                <FadeInUp>
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-textMuted hover:text-accent transition-colors duration-300 mb-12 group"
                    >
                        <svg
                            className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M7 7h10M7 7v10" />
                        </svg>
                        Back to Projects
                    </Link>
                </FadeInUp>

                {/* Project header */}
                <FadeInUp delay={0.1}>
                    <div className="flex flex-wrap items-center gap-4 mb-6">
                        <span className="px-4 py-1.5 rounded-btn border border-[var(--border)] text-xs font-mono uppercase tracking-wider text-textMuted">
                            {project.category}
                        </span>
                        <span className="text-textMuted font-mono text-sm">{project.year}</span>
                    </div>
                </FadeInUp>

                <FadeInUp delay={0.2}>
                    <h1 className="font-heading text-hero font-bold text-textPrimary leading-[0.95] mb-8">
                        {project.title}
                    </h1>
                </FadeInUp>

                {/* Hero image placeholder */}
                <FadeInUp delay={0.3}>
                    <div className="w-full aspect-video rounded-card bg-[var(--bg-secondary)] border border-[var(--border)] mb-16 overflow-hidden relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-accent/5 flex items-center justify-center">
                            <span className="font-mono text-textMuted text-sm">Project Preview</span>
                        </div>
                    </div>
                </FadeInUp>

                {/* Content grid */}
                <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-16">
                    <FadeInUp delay={0.4}>
                        <div>
                            <h2 className="font-heading text-2xl font-bold text-textPrimary mb-6">
                                Overview
                            </h2>
                            <p className="text-textMuted leading-[1.8] text-lg">{project.description}</p>
                        </div>
                    </FadeInUp>

                    <FadeInUp delay={0.5}>
                        <div>
                            <h3 className="font-heading text-lg font-bold text-textPrimary mb-4">
                                Tech Stack
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {project.techStack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="px-4 py-2 rounded-btn bg-[var(--bg-secondary)] border border-[var(--border)] text-xs font-mono uppercase tracking-wider text-textMuted"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            {project.liveUrl && (
                                <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-accent text-[#080808] rounded-btn text-sm font-medium uppercase tracking-wider hover:shadow-[0_0_30px_rgba(var(--accent-rgb),0.3)] transition-shadow duration-300"
                                >
                                    Visit Live Site
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                    </svg>
                                </a>
                            )}
                        </div>
                    </FadeInUp>
                </div>
            </div>
            <Footer />
        </>
    );
}
