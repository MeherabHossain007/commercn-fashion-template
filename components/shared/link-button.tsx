import { ArrowUpRight } from "lucide-react";

interface LinkButtonProps {
    className?: string;
    label?: string;
}

export function LinkButton({ className, label = "Shop Collection" }: LinkButtonProps) {
    return (
        <div className={`group bg-secondary inline-flex items-center relative rounded-2xl p-1 cursor-pointer overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl active:scale-95 w-fit ${className ?? ""}`}>
            {/* Expanding White Background */}
            <div className="absolute right-1 top-1 bottom-1 w-11 bg-white rounded-xl transition-all duration-500 ease-in-out group-hover:w-[calc(100%-8px)] z-0" />

            {/* Content Container */}
            <div className="relative z-10 flex items-center pl-5 gap-6">
                <span className="font-bold text-sm uppercase text-white transition-colors duration-500 group-hover:text-black select-none">
                    {label}
                </span>
                <div className="size-11 flex items-center justify-center shrink-0">
                    <ArrowUpRight
                        className="text-secondary size-5 transition-transform duration-300 group-hover:rotate-45 group-hover:translate-x-1"
                        strokeWidth={1.5}
                    />
                </div>
            </div>
        </div>
    );
}