"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, type, label, placeholder, ...props }, ref) => {
    const [focused, setFocused] = React.useState(false);
    const [hasVal, setHasVal] = React.useState(false);
    const active = focused || hasVal;

    const handlers = {
        onFocus: (e: React.FocusEvent<HTMLInputElement>) => { setFocused(true); props.onFocus?.(e); },
        onBlur: (e: React.FocusEvent<HTMLInputElement>) => { setFocused(false); props.onBlur?.(e); },
        onChange: (e: React.ChangeEvent<HTMLInputElement>) => { setHasVal(e.target.value.length > 0); props.onChange?.(e); },
    };

    if (label) {
        return (
            <div className="relative w-full">
                <input type={type} ref={ref} {...handlers} className={cn("peer w-full h-14 px-4 rounded-xl text-base font-medium outline-none transition-all", active ? "bg-white border-2 border-secondary" : "bg-accent border-2 border-transparent", className)} placeholder=" " {...props} />
                <label className={cn("absolute left-4 transition-all duration-200 pointer-events-none font-medium", active ? "-top-2.5 text-xs bg-white px-1 text-text-primary" : "top-4 text-base text-text-secondary")}>
                    {label}{props.required && <span className="text-text-primary ml-0.5">*</span>}
                </label>
            </div>
        );
    }

    return <input type={type} placeholder={placeholder} {...handlers} className={cn("flex h-12 w-full rounded-xl px-4 py-2 text-base font-medium transition-all placeholder:text-text-secondary", active ? "bg-white ring-2 ring-secondary outline-none" : "bg-accent", "disabled:cursor-not-allowed disabled:opacity-50", className)} ref={ref} {...props} />;
});

Input.displayName = "Input";
export { Input };
