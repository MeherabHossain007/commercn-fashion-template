"use client";

import type { ReactNode } from "react";

interface ActionButtonProps {
    label: string;
    icon?: ReactNode;
    variant?: "primary" | "secondary" | "white";
    className?: string;
    onClick?: () => void;
}

export function ActionButton({ label, icon, variant = "secondary", className = "", onClick }: ActionButtonProps) {
    const variantStyles = {
        primary: {
            bg: "bg-primary",
            hoverBg: "bg-black",
            text: "text-black group-hover/btn:text-primary",
        },
        secondary: {
            bg: "bg-secondary",
            hoverBg: "bg-white",
            text: "text-white group-hover/btn:text-black",
        },
        white: {
            bg: "bg-white",
            hoverBg: "bg-secondary",
            text: "text-black group-hover/btn:text-white",
        },
    };

    const styles = variantStyles[variant];

    return (
        <button
            type="button"
            onClick={onClick}
            className={`group/btn inline-flex items-center justify-center relative rounded-lg p-[3px] cursor-pointer overflow-hidden transition-all duration-300 active:scale-95 ${styles.bg} ${className}`}
        >
            <div
                className={`absolute right-[3px] top-[3px] bottom-[3px] w-0 rounded-md transition-all duration-300 ease-in-out group-hover/btn:w-[calc(100%-6px)] z-0 ${styles.hoverBg}`}
            />
            <div className="relative z-10 flex items-center px-3 py-1.5 gap-2.5">
                {icon && (
                    <span className={`size-3.5 transition-colors duration-300 ${styles.text}`}>
                        {icon}
                    </span>
                )}
                <span className={`font-bold text-xs uppercase tracking-wider select-none whitespace-nowrap transition-colors duration-300 ${styles.text}`}>
                    {label}
                </span>
            </div>
        </button>
    );
}
