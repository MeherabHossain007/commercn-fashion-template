"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const styleCategories = [
    {
        title: "Casual",
        image: "/assets/casual.png",
        colSpan: "md:col-span-2",
        imageStyles: {
            container: "w-[75%] h-[100%] right-[-5%] top-[50%]",
            objectPosition: "center",
        },
    },
    {
        title: "Formal",
        image: "/assets/Formal.png",
        colSpan: "md:col-span-3",
        imageStyles: {
            container: "w-[70%] h-[110%] right-5 top-[45%]",
            objectPosition: "center top",
        },
    },
    {
        title: "Party",
        image: "/assets/party.png",
        colSpan: "md:col-span-3",
        imageStyles: {
            container: "w-[80%] h-[120%] right-0 top-[50%]",
            objectPosition: "center",
        },
    },
    {
        title: "Gym",
        image: "/assets/gym.png",
        colSpan: "md:col-span-2",
        imageStyles: {
            container: "w-[115%] h-[110%] right-[-10%] top-[50%]",
            objectPosition: "center",
        },
    },
];

function CategoryCard({ title, image, colSpan, imageStyles }: typeof styleCategories[0]) {
    return (
        <Link
            href={`/shop?style=${title}`}
            className={`relative rounded-4xl h-[289px] overflow-hidden ${colSpan} cursor-pointer group bg-background`}
        >
            <div className="absolute inset-0 p-7 flex items-start">
                <h3 className="font-bold text-4xl md:text-5xl text-text-primary">
                    {title}
                </h3>
            </div>

            {/* Image - custom positioning per card */}
            <div className={`absolute -translate-y-1/2 z-10 ${imageStyles.container}`}>
                <Image
                    src={image}
                    alt={title}
                    fill
                    quality={100}
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    style={{ objectPosition: imageStyles.objectPosition }}
                />
            </div>

            {/* Arrow Icon - Appears on Hover */}
            <div
                className="absolute left-0 bottom-0 bg-secondary rounded-tr-4xl size-24 flex items-center justify-center z-20 hover:bg-neutral-800 transition-all duration-300 opacity-0 -translate-x-4 translate-y-4 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0"
            >
                <ArrowUpRight className="w-8 h-8 text-white" strokeWidth={2.5} />
            </div>
        </Link>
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
                    {styleCategories.map((cat) => <CategoryCard key={cat.title} {...cat} />)}
                </div>
            </div>
        </section>
    );
}
