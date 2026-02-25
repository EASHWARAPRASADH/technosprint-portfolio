"use client";

import React, { useRef } from "react";
import { gsap } from "@/lib/gsap";
import Tag from "@/components/ui/Tag";
import { useStore } from "@/store/useStore";

interface ProjectCardProps {
    title: string;
    category: string;
    image: string;
    index: number;
    slug: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
    title,
    category,
    image,
    index,
    slug,
}) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);
    const setCursorType = useStore((state) => state.setCursorType);

    const handleMouseEnter = () => {
        setCursorType("drag");
        if (cardRef.current) {
            gsap.to(cardRef.current, { scale: 1.03, duration: 0.5, ease: "power2.out" });
        }
        if (imageRef.current) {
            gsap.to(imageRef.current, { scale: 1.1, duration: 0.6, ease: "power2.out" });
        }
    };

    const handleMouseLeave = () => {
        setCursorType("default");
        if (cardRef.current) {
            gsap.to(cardRef.current, { scale: 1, duration: 0.5, ease: "power2.out" });
        }
        if (imageRef.current) {
            gsap.to(imageRef.current, { scale: 1.15, duration: 0.6, ease: "power2.out" });
        }
    };

    return (
        <a href={`/projects/${slug}`} className="block flex-shrink-0">
            <div
                ref={cardRef}
                className="relative w-[85vw] md:w-[600px] h-[75vh] rounded-card overflow-hidden mr-8 group"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
            >
                {/* Background Image with parallax */}
                <div
                    ref={imageRef}
                    className="absolute inset-0 scale-[1.15]"
                    style={{
                        backgroundImage: `url(${image})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                />

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-8 z-10">
                    <div className="flex items-center gap-3 mb-3">
                        <span className="text-textMuted font-mono text-sm">
                            {String(index + 1).padStart(2, "0")}
                        </span>
                        <Tag>{category}</Tag>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-heading font-bold text-textPrimary group-hover:-translate-y-2 transition-transform duration-500">
                        {title}
                    </h3>
                    <div className="flex items-center gap-2 mt-4 text-accent opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                        <span className="text-sm font-medium uppercase tracking-wider">View Project</span>
                        <svg
                            className="w-4 h-4 group-hover:rotate-45 transition-transform duration-300"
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
                    </div>
                </div>
            </div>
        </a>
    );
};

export default ProjectCard;
