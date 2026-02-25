"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps {
    children: React.ReactNode;
    variant?: "primary" | "secondary";
    className?: string;
    onClick?: () => void;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
    children,
    variant = "primary",
    className = "",
    onClick,
    type = "button",
    disabled = false,
}) => {
    const baseStyles =
        "relative inline-flex items-center justify-center gap-2 px-8 py-4 font-body text-sm font-medium tracking-wider uppercase transition-all duration-300 overflow-hidden group";

    const variants = {
        primary:
            "bg-accent text-white rounded-btn hover:scale-105 hover:shadow-[0_0_40px_rgba(var(--accent-rgb),0.3)]",
        secondary:
            "bg-transparent text-textPrimary border border-[var(--border)] rounded-btn hover:border-accent hover:text-accent",
    };

    return (
        <button
            type={type}
            className={cn(baseStyles, variants[variant], className)}
            onClick={onClick}
            disabled={disabled}
        >
            <span className="relative z-10">{children}</span>
            {variant === "primary" && (
                <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
            )}
        </button>
    );
};

export default Button;
