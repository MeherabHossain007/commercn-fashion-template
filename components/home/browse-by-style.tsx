"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

// Style categories data - easily maintainable
const styleCategories = [
    {
        title: "Casual",
        image: "https://images.unsplash.com/photo-1523359346063-d879354c0ea5?w=800&q=80",
        colSpan: "md:col-span-2",
    },
    {
        title: "Formal",
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80",
        colSpan: "md:col-span-3",
    },
    {
        title: "Party",
        image: "https://images.unsplash.com/photo-1518622358385-8ea7d0794bf6?w=800&q=80",
        colSpan: "md:col-span-3",
    },
    {
        title: "Gym",
        image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80",
        colSpan: "md:col-span-2",
    },
];

interface CategoryCardProps {
    title: string;
    image: string;
    colSpan: string;
}

function CategoryCard({ title, image, colSpan }: CategoryCardProps) {
    return (
        <div
            className={`relative rounded-4xl h-[289px] overflow-hidden ${colSpan} cursor-pointer group`}
        >
            {/* Background Image */}
            <img
                src={image}
                alt={title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />

            {/* Title */}
            <div className="absolute inset-0 p-7 flex items-start z-10">
                <h3 className="font-['Syne',sans-serif] font-bold text-4xl md:text-5xl text-white drop-shadow-lg">
                    {title}
                </h3>
            </div>

            {/* Arrow Button - Appears on Hover */}
            <button
                type="button"
                className="absolute left-0 bottom-0 bg-secondary rounded-tr-4xl size-24 flex items-center justify-center z-20 hover:bg-neutral-800 transition-all duration-300 opacity-0 -translate-x-4 translate-y-4 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0"
            >
                <ArrowUpRight className="w-8 h-8 text-white" strokeWidth={2.5} />
            </button>
        </div>
    );
}

export function BrowseByStyle() {
    return (
        <section className="w-full max-w-[1384px] mx-auto px-4 md:px-0 py-16">
            <div className="bg-primary flex flex-col gap-12 md:gap-16 items-center overflow-hidden p-8 md:p-16 rounded-[40px] w-full">
                {/* Section Title */}
                <h2 className="font-extrabold text-3xl md:text-5xl text-black text-center uppercase tracking-tight">
                    Browse by Dress Style
                </h2>

                {/* Category Grid */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-5 w-full">
                    {styleCategories.map((category) => (
                        <CategoryCard
                            key={category.title}
                            title={category.title}
                            image={category.image}
                            colSpan={category.colSpan}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
