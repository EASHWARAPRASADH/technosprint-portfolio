"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface TagProps {
    children: React.ReactNode;
    className?: string;
}

const Tag: React.FC<TagProps> = ({ children, className = "" }) => {
    return (
        <span
            className={cn(
                "inline-block px-4 py-1.5 text-xs font-mono uppercase tracking-widest",
                "border border-[var(--border)] rounded-btn text-textMuted",
                "transition-colors duration-300 hover:border-accent hover:text-accent",
                className
            )}
        >
            {children}
        </span>
    );
};

export default Tag;
