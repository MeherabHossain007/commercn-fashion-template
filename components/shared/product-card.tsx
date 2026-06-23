"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus, Check } from "lucide-react";
import { useCart } from "@/contexts/cart-context";
import { useState } from "react";

interface ProductCardProps {
    id?: string;
    image: string;
    category?: string;
    title: string;
    price: string;
    className?: string;
}

export function ProductCard({
    id,
    image,
    category,
    title,
    price,
    className = "",
}: ProductCardProps) {
    const { addToCart } = useCart();
    const [added, setAdded] = useState(false);

    const handleAdd = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (id) {
            addToCart(id, "M", 1);
            setAdded(true);
            setTimeout(() => setAdded(false), 2000);
        }
    };

    const content = (
        <div className="flex flex-col gap-2 sm:gap-3 p-2">
            <div className="bg-neutral-200 aspect-square rounded-xl overflow-hidden relative">
                <Image
                    alt={title}
                    src={image}
                    fill
                    quality={90}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {id && (
                    <button
                        type="button"
                        onClick={handleAdd}
                        className={`absolute bottom-0 right-0 ${added ? "bg-green-600" : "bg-secondary"} size-9 sm:size-10 md:size-12 rounded-tl-xl flex items-center justify-center hover:${added ? "bg-green-700" : "bg-neutral-800"} transition-all duration-300 opacity-0 translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 z-20`}
                    >
                        {added ? (
                            <Check className="size-4 sm:size-5 text-white animate-scale-in" strokeWidth={3} />
                        ) : (
                            <Plus className="size-4 sm:size-5 text-white" strokeWidth={2.3} />
                        )}
                    </button>
                )}
            </div>
            <div className="px-1 flex flex-col gap-0.5">
                {category && <p className="text-[10px] sm:text-xs text-text-accent uppercase tracking-wide">{category}</p>}
                <h3 className="font-bold text-xs sm:text-sm md:text-base text-text-primary line-clamp-1">{title}</h3>
                <p className="font-semibold text-xs sm:text-sm md:text-base text-text-secondary">{price}</p>
            </div>
        </div>
    );

    const wrapperClass = `bg-accent rounded-2xl cursor-pointer group hover:shadow-sm transition-all duration-300 ${className}`;

    return id ? (
        <Link href={`/shop/${id}`} className={wrapperClass}>{content}</Link>
    ) : (
        <div className={wrapperClass}>{content}</div>
    );
}

