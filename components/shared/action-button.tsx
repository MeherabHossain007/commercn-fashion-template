"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ActionButtonProps {
    label: string;
    icon?: ReactNode;
    variant?: "primary" | "secondary" | "white";
    size?: "sm" | "md" | "lg";
    className?: string;
    onClick?: () => void;
}

const S = {
    sm: ["text-xs", "size-3.5", "gap-2.5", "px-3 py-1.5", "rounded-lg", "rounded-md", "p-[3px]", "right-[3px] top-[3px] bottom-[3px]", "group-hover/btn:w-[calc(100%-6px)]"],
    md: ["text-sm", "size-5", "gap-4", "px-4 py-2", "rounded-[16px]", "rounded-[13px]", "p-[3.5px]", "right-[3.5px] top-[3.5px] bottom-[3.5px]", "group-hover/btn:w-[calc(100%-7px)]"],
    lg: ["text-base", "size-6", "gap-6", "px-5 py-4", "rounded-2xl", "rounded-xl", "p-1", "right-1 top-1 bottom-1", "group-hover/btn:w-[calc(100%-8px)]"],
};

const V = {
    primary: ["bg-primary", "bg-black", "text-black", "group-hover/btn:text-primary"],
    secondary: ["bg-secondary", "bg-white", "text-white", "group-hover/btn:text-black"],
    white: ["bg-white border border-border", "bg-secondary", "text-text-primary", "group-hover/btn:text-white"],
};

export function ActionButton({ label, icon, variant = "secondary", size = "sm", className, onClick }: ActionButtonProps) {
    const [txt, ico, gap, pad, rnd, iRnd, wrap, inset, hW] = S[size];
    const [bg, hBg, clr, hClr] = V[variant];

    return (
        <button type="button" onClick={onClick} className={cn("group/btn inline-flex items-center justify-center relative cursor-pointer overflow-hidden transition-all duration-300 active:scale-95", wrap, rnd, bg, className)}>
            <div className={cn("absolute w-0 transition-all duration-300 ease-in-out z-0", inset, hW, iRnd, hBg)} />
            <div className={cn("relative z-10 flex items-center", pad, gap)}>
                {icon && <span className={cn("flex items-center justify-center transition-colors duration-300", ico, clr, hClr)}>{icon}</span>}
                <span className={cn("font-bold uppercase tracking-wider select-none whitespace-nowrap transition-colors duration-300", txt, clr, hClr)}>{label}</span>
            </div>
        </button>
    );
}
