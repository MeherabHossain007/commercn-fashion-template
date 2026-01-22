import Image from "next/image";
import { Plus } from "lucide-react";

interface ProductCardProps {
    image: string;
    category?: string;
    title: string;
    price: string;
    className?: string;
}

export function ProductCard({
    image,
    category,
    title,
    price,
    className = "",
}: ProductCardProps) {
    return (
        <div
            className={`bg-accent rounded-2xl cursor-pointer group hover:shadow-sm transition-all duration-300 ${className}`}
        >
            <div className="flex flex-col gap-2 sm:gap-3 p-2">
                {/* Image Container - uses aspect ratio for flexible height */}
                <div className="bg-neutral-200 aspect-square rounded-xl overflow-hidden relative">
                    <Image
                        alt={title}
                        src={image}
                        fill
                        quality={90}
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Quick Add Button */}
                    <button
                        type="button"
                        className="absolute bottom-0 right-0 bg-secondary size-9 sm:size-10 md:size-12 rounded-tl-xl flex items-center justify-center hover:bg-neutral-800 transition-all duration-300 opacity-0 translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0"
                    >
                        <Plus className="size-4 sm:size-5 text-white" strokeWidth={2.3} />
                    </button>
                </div>

                {/* Product Info */}
                <div className="px-1 flex flex-col gap-0.5">
                    {category && (
                        <p className="text-[10px] sm:text-xs text-text-accent uppercase tracking-wide">
                            {category}
                        </p>
                    )}
                    <h3 className="font-bold text-xs sm:text-sm md:text-base text-text-primary line-clamp-1">
                        {title}
                    </h3>
                    <p className="font-semibold text-xs sm:text-sm md:text-base text-text-secondary">
                        {price}
                    </p>
                </div>
            </div>
        </div>
    );
}
