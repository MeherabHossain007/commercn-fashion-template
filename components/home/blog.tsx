"use client";

import Image from "next/image";
import { Eye, ArrowRight } from "lucide-react";
import Link from "next/link";

// Data
const articles = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
        category: "Design Philosophy",
        title: "Designing for Longevity",
        description: "How we approach sustainability through materials, timeless silhouettes, and ethical production methods.",
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
        category: "Behind The Scenes",
        title: "Inside the Atelier",
        description: "A look behind the scenes at our design process, from initial sketch to final stitch.",
    },
];

function ArticleCard({ image, category, title, description }: typeof articles[0]) {
    return (
        <article className="flex flex-col gap-5 flex-1 min-w-0 cursor-pointer group">
            <div className="bg-neutral-100 relative rounded-2xl md:rounded-3xl overflow-hidden h-72 md:h-[345px]">
                <Image src={image} alt={title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute bottom-0 right-0 bg-secondary size-16 md:size-20 rounded-tl-[20px] md:rounded-tl-[28px] flex items-center justify-center opacity-0 translate-x-4 translate-y-4 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300">
                    <Eye className="size-6 md:size-8 text-white" strokeWidth={1.5} />
                </div>
            </div>
            <div className="flex flex-col gap-2">
                <p className="font-semibold text-[11px] text-text-accent uppercase tracking-widest">{category}</p>
                <h3 className="font-bold text-xl md:text-2xl text-text-primary tracking-tight">{title}</h3>
                <p className="text-sm md:text-base text-text-secondary leading-relaxed">{description}</p>
            </div>
        </article>
    );
}

function ReadAllLink({ className }: { className?: string }) {
    return (
        <Link href="/journal" className={`flex items-center gap-3 bg-secondary hover:bg-neutral-800 transition-colors ${className}`}>
            <span className="font-bold text-base text-white">Read All Articles</span>
            <ArrowRight className="size-5 text-white" />
        </Link>
    );
}

export default function Blog() {
    return (
        <section className="w-full max-w-[1384px] mx-auto px-4 md:px-0 py-16">
            <div className="bg-neutral-100 rounded-2xl md:rounded-4xl p-6 md:p-16 relative overflow-hidden">
                <ReadAllLink className="hidden md:flex absolute top-0 right-0 rounded-bl-4xl px-8 py-7" />

                <div className="flex flex-col gap-3 mb-10 md:mb-12">
                    <p className="font-semibold text-sm text-text-accent uppercase tracking-widest">From The Journal</p>
                    <h2 className="font-bold text-3xl md:text-4xl text-text-primary">Stories & Ideas</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                    {articles.map((a) => <ArticleCard key={a.id} {...a} />)}
                </div>

                <ReadAllLink className="md:hidden justify-center rounded-2xl px-6 py-4 mt-10 w-full" />
            </div>
        </section>
    );
}
